'use strict';

const { sanitize, isValidEmail } = require('../utils/sanitize');

/**
 * validateContact
 * Sanitizes and validates the contact form request body.
 *
 * Required fields: name, email, challenge
 * Optional fields: company, phone, budget, timeline
 *
 * @param {Object} body - req.body from POST /api/contact
 * @returns {{ valid: boolean, error?: string, data?: Object }}
 */
function validateContact(body) {
    const name      = sanitize(body.name,      100);
    const email     = sanitize(body.email,     254);
    const challenge = sanitize(body.challenge, 1000);
    const company   = sanitize(body.company,   200);
    const phone     = sanitize(body.phone,     30);
    const budget    = sanitize(body.budget,    100);
    const timeline  = sanitize(body.timeline,  100);

    if (!name)      return { valid: false, error: 'Name is required.' };
    if (!email)     return { valid: false, error: 'Email is required.' };
    if (!challenge) return { valid: false, error: 'Data challenge is required.' };
    if (!isValidEmail(email)) return { valid: false, error: 'Invalid email address.' };

    return {
        valid: true,
        data: { name, email, challenge, company, phone, budget, timeline },
    };
}

module.exports = { validateContact };
