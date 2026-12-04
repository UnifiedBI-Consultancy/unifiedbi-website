'use strict';

const provider = process.env.EMAIL_PROVIDER || 'smtp';
if (!['smtp', 'resend'].includes(provider)) {
    throw new Error('EMAIL_PROVIDER must be smtp or resend.');
}

const requiredEmailEnv = provider === 'resend'
    ? ['RESEND_API_KEY', 'EMAIL_FROM', 'RECEIVER_EMAIL']
    : ['SMTP_USER', 'SMTP_PASS'];

async function sendNotification({ replyTo, subject, html }) {
    const message = {
        from: `"UnifiedBI Consultancy" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
        to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
        replyTo,
        subject,
        html,
    };

    if (provider === 'smtp') {
        return require('./smtp').transporter.sendMail(message);
    }

    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from: message.from,
            to: [message.to],
            reply_to: message.replyTo,
            subject,
            html,
        }),
        signal: AbortSignal.timeout(15000),
    });
    // Do not log provider response bodies: they can contain recipient data.
    if (!response.ok) {
        throw new Error(`Email provider rejected notification (HTTP ${response.status}).`);
    }
    return response.json();
}

function verifyEmail() {
    if (provider === 'smtp') {
        require('./smtp').verifySMTP();
    } else {
        console.log('[email] HTTPS delivery selected; verify the sending domain in Resend.');
    }
}

module.exports = { requiredEmailEnv, sendNotification, verifyEmail };
