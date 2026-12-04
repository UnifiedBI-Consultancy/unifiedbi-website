'use strict';

const rateLimit = require('express-rate-limit');
const { MongoRateLimitStore } = require('./mongoRateLimitStore');
const { hasValidAdminKey } = require('./auth');

const sharedStore = prefix => process.env.VERCEL === '1'
    ? { store: new MongoRateLimitStore(`${process.env.VERCEL_ENV || 'development'}:${prefix}`) }
    : {};

/**
 * Global limiter — applied to all /api/* routes.
 * Allows up to 100 requests per IP per 10-minute window.
 */
const globalLimiter = rateLimit({
    ...sharedStore('global:'),
    windowMs:        10 * 60 * 1000, // 10 minutes
    max:             100,
    standardHeaders: true,
    legacyHeaders:   false,
    message: { error: 'Too many requests from this IP. Please try again later.' },
});

/**
 * Form limiter — applied only to POST /api/contact and POST /api/booking.
 * Tighter limit: 5 submissions per IP per 15-minute window.
 * Prevents form-spam without affecting normal browsing.
 */
const formLimiter = rateLimit({
    ...sharedStore('form:'),
    windowMs:        15 * 60 * 1000, // 15 minutes
    max:             5,
    standardHeaders: true,
    legacyHeaders:   false,
    message: { error: 'Too many submissions. Please try again in 15 minutes.' },
});

/**
 * Admin limiter — applied to the /api/admin/* routes.
 * Much tighter: 10 requests per 15-minute window per IP.
 * Prevents brute-force attacks against the ADMIN_KEY.
 */
const adminLimiter = rateLimit({
    ...sharedStore('admin:'),
    windowMs:        15 * 60 * 1000, // 15 minutes
    max:             10,
    standardHeaders: true,
    legacyHeaders:   false,
    message: { error: 'Too many admin requests. Please try again later.' },
    // Skip authenticated callers before responding; no post-response DB work.
    skip: req => hasValidAdminKey(req.headers['x-admin-key']),
});

module.exports = { globalLimiter, formLimiter, adminLimiter };
