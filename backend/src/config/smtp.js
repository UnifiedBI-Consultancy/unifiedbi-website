'use strict';

const nodemailer = require('nodemailer');

/**
 * Nodemailer transporter — configured from environment variables.
 * Exported as a singleton; all modules that send email import this instance.
 *
 * Required env vars: SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS
 * See backend/.env.example for setup instructions.
 */
const transporter = nodemailer.createTransport({
    host:   process.env.SMTP_HOST,
    port:   Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

/**
 * Verify SMTP connectivity on startup.
 * Logs a warning (not a fatal error) so the server stays up even if SMTP
 * is misconfigured — form submissions will still be saved to MongoDB.
 */
function verifySMTP() {
    transporter.verify((err) => {
        if (err) {
            console.warn('[SMTP] Connection failed:', err.message);
            console.warn('[SMTP] Email notifications will not be sent until SMTP is configured.');
        } else {
            console.log('[SMTP] Ready to send email.');
        }
    });
}

module.exports = { transporter, verifySMTP };
