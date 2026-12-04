'use strict';

const { Router } = require('express');
const { formLimiter } = require('../middleware/rateLimiter');
const { submitBooking } = require('../controllers/bookingController');

const router = Router();

// POST /api/booking
router.post('/', formLimiter, submitBooking);

module.exports = router;
