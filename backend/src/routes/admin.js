'use strict';

const { Router } = require('express');
const { requireAdminKey } = require('../middleware/auth');
const { adminLimiter }    = require('../middleware/rateLimiter');
const { getSubmissions }  = require('../controllers/adminController');

const router = Router();

// GET /api/admin/submissions
// adminLimiter is applied first to throttle brute-force key attempts,
// then requireAdminKey validates the key before exposing any data.
router.get('/submissions', adminLimiter, requireAdminKey, getSubmissions);

module.exports = router;
