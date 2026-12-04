'use strict';

jest.mock('../src/config/smtp', () => ({
    transporter: { sendMail: jest.fn().mockResolvedValue({ messageId: 'smtp-id' }) },
    verifySMTP: jest.fn(),
}));

const originalEnv = { ...process.env };
const originalFetch = global.fetch;
const notification = {
    replyTo: 'visitor@example.com', subject: 'New inquiry', html: '<p>Hello</p>',
};

beforeEach(() => {
    jest.resetModules();
    process.env = {
        ...originalEnv,
        SMTP_USER: 'smtp@example.com',
        SMTP_PASS: 'test-password',
        RECEIVER_EMAIL: 'inbox@example.com',
    };
    delete process.env.EMAIL_PROVIDER;
    delete process.env.EMAIL_FROM;
    global.fetch = jest.fn();
});

afterEach(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
});

function useResend() {
    process.env.EMAIL_PROVIDER = 'resend';
    process.env.EMAIL_FROM = 'notifications@notify.example.com';
    process.env.RESEND_API_KEY = 'test-key';
    return require('../src/config/email');
}

test('default SMTP preserves sender, recipient and reply-to', async () => {
    const email = require('../src/config/email');
    await email.sendNotification(notification);
    expect(require('../src/config/smtp').transporter.sendMail).toHaveBeenCalledWith({
        ...notification,
        from: '"UnifiedBI Consultancy" <smtp@example.com>',
        to: 'inbox@example.com',
    });
    expect(global.fetch).not.toHaveBeenCalled();
    expect(email.requiredEmailEnv).toEqual(['SMTP_USER', 'SMTP_PASS']);
});

test('HTTPS delivery maps reply-to and does not require SMTP credentials', async () => {
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    const email = useResend();
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 'https-id' }) });
    await expect(email.sendNotification(notification)).resolves.toEqual({ id: 'https-id' });
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(options.method).toBe('POST');
    expect(options.headers.Authorization).toBe('Bearer test-key');
    expect(options.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.parse(options.body)).toEqual({
        from: '"UnifiedBI Consultancy" <notifications@notify.example.com>',
        to: ['inbox@example.com'], reply_to: 'visitor@example.com',
        subject: notification.subject, html: notification.html,
    });
    expect(email.requiredEmailEnv).toEqual(['RESEND_API_KEY', 'EMAIL_FROM', 'RECEIVER_EMAIL']);
});

test('provider rejection reports status without exposing response content', async () => {
    const email = useResend();
    const json = jest.fn();
    global.fetch.mockResolvedValue({ ok: false, status: 429, json });
    await expect(email.sendNotification(notification)).rejects.toThrow('HTTP 429');
    expect(json).not.toHaveBeenCalled();
});

test('network failures reject so controllers can retain saved submissions', async () => {
    const email = useResend();
    global.fetch.mockRejectedValue(new Error('Network unavailable'));
    await expect(email.sendNotification(notification)).rejects.toThrow('Network unavailable');
});

test('invalid provider fails instead of silently falling back to blocked SMTP', () => {
    process.env.EMAIL_PROVIDER = 'typo';
    expect(() => require('../src/config/email')).toThrow('EMAIL_PROVIDER must be smtp or resend.');
});
