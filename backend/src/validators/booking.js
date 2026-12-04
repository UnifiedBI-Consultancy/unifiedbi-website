'use strict';

const { sanitize, isValidEmail } = require('../utils/sanitize');

const ALLOWED_TIMES = new Set([
    '9:00 AM',  '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '2:00 PM',  '2:30 PM',
    '3:00 PM',  '3:30 PM', '4:00 PM',  '4:30 PM',
]);

const DATE_PATTERN = /^[A-Za-z0-9, ]{5,60}$/;

function validateBooking(body) {
    const name      = sanitize(body.name,      100);
    const email     = sanitize(body.email,     254);
    const date      = sanitize(body.date,      60);
    const time      = sanitize(body.time,      20);
    const company   = sanitize(body.company,   200);
    const phone     = sanitize(body.phone,     30);
    const challenge = sanitize(body.challenge, 1000);

    if (!name)  return { valid: false, error: 'Name is required.' };
    if (!email) return { valid: false, error: 'Email is required.' };
    if (!date)  return { valid: false, error: 'Preferred date is required.' };
    if (!time)  return { valid: false, error: 'Preferred time is required.' };

    if (!isValidEmail(email))      return { valid: false, error: 'Invalid email address.' };
    if (!DATE_PATTERN.test(date))  return { valid: false, error: 'Invalid date format.' };
    if (!ALLOWED_TIMES.has(time))  return { valid: false, error: 'Invalid time slot.' };

    return {
        valid: true,
        data: { name, email, date, time, company, phone, challenge },
    };
}

module.exports = { validateBooking };
