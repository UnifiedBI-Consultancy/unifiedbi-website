'use strict';

const { Router } = require('express');
const { formLimiter } = require('../middleware/rateLimiter');
const { submitContact } = require('../controllers/contactController');

const router = Router();

// POST /api/contact
router.post('/', formLimiter, submitContact);

module.exports = router;
