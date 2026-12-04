'use strict';

const { sendNotification } = require('../config/email');
const { Submission }  = require('../models/Submission');
const { validateContact } = require('../validators/contact');
const { createEmailHTML } = require('../utils/emailTemplates');

/**
 * POST /api/contact
 * Validates the contact form, persists the submission to MongoDB, then fires
 * an email notification. Delivery is awaited so serverless shutdown cannot
 * discard it, but failure never changes the success of a saved submission.
 */
async function submitContact(req, res) {
    const result = validateContact(req.body);
    if (!result.valid) {
        return res.status(400).json({ error: result.error });
    }

    const { name, email, company, phone, challenge, budget, timeline } = result.data;

    try {
        // Avoid logging PII — log a truncated domain only
        const domain = email.split('@')[1] || 'unknown';
        console.log(`[contact] Processing submission from *@${domain}`);

        // 1. Persist first — submission is never lost even if email fails.
        await new Submission({
            type: 'contact', name, email, company, phone, challenge, budget, timeline,
        }).save();

        // 2. Complete notification work before a serverless response ends.
        await sendNotification({
            replyTo: email,
            subject: `New Contact Form: ${name}`,
            html:    createEmailHTML('New Contact Form Submission', {
                'Name': name, 'Email': email, 'Company': company,
                'Phone': phone, 'Budget': budget, 'Timeline': timeline,
                'Data Challenge': challenge,
            }),
        }).catch(err => console.error('[contact] Email notification failed (submission still saved):', err.message));

        console.log('[contact] Submission saved.');
        res.status(200).json({ success: true, message: 'Message received. We will be in touch shortly.' });
    } catch (err) {
        console.error('[contact] Error:', err.message);
        res.status(500).json({ error: 'Failed to save your submission. Please try again or email us directly.' });
    }
}

module.exports = { submitContact };
