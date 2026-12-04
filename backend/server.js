/**
 * server.js - Entry point for the UnifiedBI Consultancy API.
 *
 * Responsibilities:
 *   1. Validate required environment variables
 *   2. Load external service connections (MongoDB, SMTP)
 *   3. Register global middleware (security, body parsing, logging)
 *   4. Mount API routers
 *   5. Register global error handler
 *   6. Start the HTTP server
 *
 * All business logic lives in src/. Do not add route handlers here.
 */

'use strict';

require('dotenv').config();

// ── Sentry — must be initialised before any other require ─────────────────────
// Initialises only when SENTRY_DSN is set, so the server runs without Sentry in
// local dev environments that haven't configured a DSN.
const Sentry = require('@sentry/node');
if (process.env.SENTRY_DSN) {
    Sentry.init({
        dsn:              process.env.SENTRY_DSN,
        environment:      process.env.NODE_ENV || 'development',
        // Sample 10% of transactions in production to control quota; 100% in dev.
        tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    });
    console.log('[sentry] Initialised (env: ' + (process.env.NODE_ENV || 'development') + ')');
} else {
    console.warn('[sentry] SENTRY_DSN not set — error monitoring disabled.');
}

// ── 1. Startup environment validation ─────────────────────────────────────────
// Fail fast so a misconfigured deploy is immediately visible in logs rather
// than silently accepting requests that will fail later.
const { requiredEmailEnv, verifyEmail } = require('./src/config/email');
const REQUIRED_ENV_VARS = ['MONGODB_URI', 'ADMIN_KEY', ...requiredEmailEnv];
const missingVars = REQUIRED_ENV_VARS.filter(v => !process.env[v]);
if (missingVars.length > 0) {
    console.error('[startup] FATAL: Missing required environment variables:', missingVars.join(', '));
    console.error('[startup] Set them in your .env file (local) or Vercel project settings.');
    process.exit(1);
}

// Warn if ADMIN_KEY is suspiciously short (minimum 16 characters recommended)
if (process.env.ADMIN_KEY.length < 16) {
    console.warn('[startup] WARNING: ADMIN_KEY is shorter than 16 characters. Use a longer, randomly generated key.');
}

const express       = require('express');
const cors          = require('cors');
const helmet        = require('helmet');
const hpp           = require('hpp');
const mongoSanitize = require('express-mongo-sanitize');

const { connectDB }     = require('./src/config/db');
const { globalLimiter } = require('./src/middleware/rateLimiter');

const contactRouter = require('./src/routes/contact');
const bookingRouter = require('./src/routes/booking');
const adminRouter   = require('./src/routes/admin');

// ── 3. App setup ──────────────────────────────────────────────────────────────
const app  = express();
const IS_VERCEL = process.env.VERCEL === '1';
if (IS_VERCEL) {
    // Vercel overwrites X-Forwarded-For with the connecting client's address.
    app.set('trust proxy', 1);
} else if (process.env.TRUST_PROXY) {
    const proxy = process.env.TRUST_PROXY;
    app.set('trust proxy', /^\d+$/.test(proxy) ? Number(proxy) : proxy);
}
const PORT = process.env.PORT || 3001;
const IS_PROD = process.env.NODE_ENV === 'production';

// ── CORS ──────────────────────────────────────────────────────────────────────
// Strict whitelist regardless of NODE_ENV — never fall open.
const allowedOrigins = new Set([
    'http://localhost:5173',
    'https://unifiedbiconsultancy.vercel.app',
    'https://unifiedbiconsultancy.com',
    'https://www.unifiedbiconsultancy.com',
]);

if (process.env.ALLOWED_ORIGINS) {
    process.env.ALLOWED_ORIGINS.split(',').forEach(o => {
        const trimmed = o.trim();
        if (trimmed) allowedOrigins.add(trimmed);
    });
}

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (same-origin, curl, Postman in non-browser contexts)
        if (!origin) return callback(null, true);
        if (allowedOrigins.has(origin)) return callback(null, true);
        callback(new Error('Not allowed by CORS'));
    },
    methods:              ['GET', 'POST', 'OPTIONS'],
    allowedHeaders:       ['Content-Type', 'X-Admin-Key'],
    credentials:          true,
    optionsSuccessStatus: 204,
}));

// ── Security headers ──────────────────────────────────────────────────────────
app.use(helmet({
    // API server — no HTML served, so these are straightforward
    contentSecurityPolicy:  false, // not serving HTML
    crossOriginEmbedderPolicy: false,
}));
app.use(hpp()); // HTTP Parameter Pollution prevention

// ── Body parsing ──────────────────────────────────────────────────────────────
// 16kb limit prevents large-payload DoS. Must come before route handlers.
app.use(express.json({ limit: '16kb' }));

// ── Content-Type enforcement for mutation routes ──────────────────────────────
// Reject POST/PUT/PATCH requests that don't send application/json.
// This prevents empty-body attacks where wrong Content-Type causes validators
// to receive undefined fields rather than a proper rejection.
app.use((req, res, next) => {
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        const ct = req.headers['content-type'] || '';
        if (!ct.includes('application/json')) {
            return res.status(415).json({ error: 'Content-Type must be application/json.' });
        }
    }
    next();
});

// ── NoSQL injection prevention ────────────────────────────────────────────────
// Strips keys starting with '$' or containing '.' from body, params, AND query.
// express-mongo-sanitize v2 is incompatible with Express 5's read-only req.query
// getter, so we sanitize in-place on copies rather than reassigning.
app.use((req, _res, next) => {
    if (req.body)   mongoSanitize.sanitize(req.body,   { allowDots: false });
    if (req.params) mongoSanitize.sanitize(req.params, { allowDots: false });
    // For query strings we only read — build a sanitized copy and override the getter
    // by storing it on req directly (safe in Express 5 because req is a plain object).
    if (req.query && typeof req.query === 'object') {
        const sanitizedQuery = JSON.parse(
            JSON.stringify(req.query, (k, v) => {
                if (typeof k === 'string' && (k.startsWith('$') || k.includes('.'))) return undefined;
                return v;
            })
        );
        Object.defineProperty(req, 'query', { value: sanitizedQuery, writable: true, configurable: true });
    }
    next();
});

// ── Request logging ───────────────────────────────────────────────────────────
// Log method + path only — never log headers or body (may contain keys/credentials).
app.use((req, _res, next) => {
    console.log('[' + new Date().toISOString() + '] ' + req.method + ' ' + req.path);
    next();
});

// ── Global rate limiter ───────────────────────────────────────────────────────
app.use('/api/', async (_req, res, next) => {
    try {
        await connectDB();
        next();
    } catch {
        console.error('[DB] Connection unavailable.');
        res.status(503).json({ error: 'Service temporarily unavailable. Please try again.' });
    }
});
app.use('/api/', globalLimiter);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/', (_req, res) => res.status(200).send('OK'));

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/contact', contactRouter);
app.use('/api/booking', bookingRouter);
app.use('/api/admin',   adminRouter);

// ── 404 fallback ──────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Not found.' }));

// ── Sentry error handler ──────────────────────────────────────────────────────
// Must be registered after all routes and before the custom error handler.
// Captures unhandled errors and sends them to Sentry before we format the response.
if (process.env.SENTRY_DSN) {
    Sentry.setupExpressErrorHandler(app);
}

// ── Global error handler ──────────────────────────────────────────────────────
// Must have 4 parameters for Express to recognise it as an error handler.
// Catches any error thrown (or passed to next(err)) by route handlers.
// In production, never expose internal error details to the client.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
    console.error('[error] Unhandled error:', err.message);
    if (err.message === 'Not allowed by CORS') {
        return res.status(403).json({ error: 'CORS policy violation.' });
    }
    const status = err.status || err.statusCode || 500;
    const message = IS_PROD
        ? 'An unexpected error occurred. Please try again.'
        : err.message;
    res.status(status).json({ error: message });
});

// ── Start ─────────────────────────────────────────────────────────────────────
module.exports = app;

if (require.main === module && !IS_VERCEL) {
    connectDB().catch(() => console.error('[DB] Connection failed. Check database configuration.'));
    verifyEmail();
    app.listen(PORT, () => console.log('[server] Listening on port ' + PORT));
}
