'use strict';

const { sendNotification } = require('../config/email');
const { Submission }  = require('../models/Submission');
const { validateBooking } = require('../validators/booking');
const { createEmailHTML } = require('../utils/emailTemplates');

async function submitBooking(req, res) {
    const result = validateBooking(req.body);
    if (!result.valid) {
        return res.status(400).json({ error: result.error });
    }

    const { name, email, company, phone, challenge, date, time } = result.data;

    try {
        const domain = email.split('@')[1] || 'unknown';
        console.log('[booking] Processing request from *@' + domain);

        await new Submission({
            type: 'booking', name, email, company, phone, challenge, date, time,
        }).save();

        await sendNotification({
            replyTo: email,
            subject: 'New Booking: ' + name,
            html:    createEmailHTML('Discovery Call Requested', {
                'Name': name, 'Email': email, 'Company': company,
                'Phone': phone, 'Date': date, 'Time': time,
                'Data Challenge': challenge,
            }),
        }).catch(err => console.error('[booking] Email failed (booking saved):', err.message));

        console.log('[booking] Booking saved.');
        res.status(200).json({ success: true, message: 'Booking confirmed.' });
    } catch (err) {
        console.error('[booking] Error:', err.message);
        res.status(500).json({ error: 'Failed to save your booking. Please try again or contact us directly.' });
    }
}

module.exports = { submitBooking };
