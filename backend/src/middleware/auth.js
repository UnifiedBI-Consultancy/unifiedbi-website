'use strict';

const { timingSafeEqual, createHash } = require('crypto');

function hasValidAdminKey(key) {
    const secret = process.env.ADMIN_KEY;
    if (!secret || typeof key !== 'string' || !key) return false;
    const hash = value => createHash('sha256').update(value).digest();
    return timingSafeEqual(hash(key), hash(secret));
}

/**
 * requireAdminKey
 * Express middleware that checks the X-Admin-Key request header against
 * the ADMIN_KEY environment variable using a constant-time comparison to
 * prevent timing attacks.
 *
 * Returns 401 if the key is missing or incorrect.
 * Calls next() if the key is valid.
 *
 * Security notes:
 *   - Uses crypto.timingSafeEqual() — NOT a plain string comparison — so the
 *     response time does not vary based on how many characters match.
 *   - Both values are SHA-256 hashed before comparison so they are the same
 *     byte length regardless of input length (required by timingSafeEqual).
 */
function requireAdminKey(req, res, next) {
    const key    = req.headers['x-admin-key'];
    const secret = process.env.ADMIN_KEY;

    // Reject immediately if server has no key configured
    if (!secret) {
        console.error('[auth] ADMIN_KEY is not set. Blocking all admin access.');
        return res.status(503).json({ error: 'Service unavailable.' });
    }

    // Reject if client sent no key (avoids passing empty buffer to timingSafeEqual)
    if (!key) {
        return res.status(401).json({ error: 'Unauthorized.' });
    }

    if (!hasValidAdminKey(key)) {
        return res.status(401).json({ error: 'Unauthorized.' });
    }

    next();
}

module.exports = { requireAdminKey, hasValidAdminKey };
