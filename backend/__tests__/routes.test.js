'use strict';

/**
 * Controller integration tests.
 * Tests the contact, booking, and admin controllers directly using mock
 * req/res objects — no HTTP server or supertest needed.
 */

// Set env vars BEFORE any module is required
process.env.ADMIN_KEY   = 'test-admin-key-sixteen-chars!!';
process.env.SMTP_USER   = 'test@example.com';
process.env.SMTP_PASS   = 'testpassword';
process.env.MONGODB_URI = 'mongodb://localhost/unifiedbi-test';
process.env.NODE_ENV    = 'test';

// Mock external modules
jest.mock('../src/config/db',   () => ({ connectDB: jest.fn() }));
jest.mock('../src/config/smtp', () => ({
  transporter: { sendMail: jest.fn().mockResolvedValue({ messageId: 'mock-id' }) },
  verifySMTP:  jest.fn(),
}));
jest.mock('../src/config/email', () => ({
  sendNotification: jest.fn().mockResolvedValue({ id: 'mock-id' }),
}));

const mockSave = jest.fn().mockResolvedValue({});
jest.mock('../src/models/Submission', () => ({
  Submission: class MockSubmission {
    constructor(data) { Object.assign(this, data); }
    save() { return mockSave(); }
  },
}));

const { submitContact } = require('../src/controllers/contactController');
const { submitBooking }  = require('../src/controllers/bookingController');
const { getSubmissions } = require('../src/controllers/adminController');

/** Create a mock Express req/res pair */
function makeReqRes(body = {}, headers = {}) {
  const res = {
    _status: 200, _body: null,
    status(code) { this._status = code; return this; },
    json(body)   { this._body = body;   return this; },
  };
  return { req: { body, headers }, res };
}

// ── submitContact ────────────────────────────────────────────────────────────

describe('submitContact', () => {
  beforeEach(() => mockSave.mockClear().mockResolvedValue({}));

  test('200 — saves submission and returns success', async () => {
    const { req, res } = makeReqRes({
      name: 'Jane Doe', email: 'jane@example.com', challenge: 'Need a warehouse.',
    });
    await submitContact(req, res);
    expect(res._status).toBe(200);
    expect(res._body.success).toBe(true);
    expect(mockSave).toHaveBeenCalledTimes(1);
    expect(require('../src/config/email').sendNotification).toHaveBeenLastCalledWith(
      expect.objectContaining({ replyTo: 'jane@example.com', subject: 'New Contact Form: Jane Doe' })
    );
  });

  test('400 — missing name', async () => {
    const { req, res } = makeReqRes({ email: 'jane@example.com', challenge: 'x' });
    await submitContact(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/name/i);
  });

  test('400 — missing email', async () => {
    const { req, res } = makeReqRes({ name: 'Jane', challenge: 'x' });
    await submitContact(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/email/i);
  });

  test('400 — missing challenge', async () => {
    const { req, res } = makeReqRes({ name: 'Jane', email: 'a@b.com' });
    await submitContact(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/challenge/i);
  });

  test('400 — invalid email format', async () => {
    const { req, res } = makeReqRes({ name: 'Jane', email: 'not-valid', challenge: 'x' });
    await submitContact(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/invalid email/i);
  });

  test('500 — returns error when DB save fails', async () => {
    mockSave.mockRejectedValueOnce(new Error('DB down'));
    const { req, res } = makeReqRes({
      name: 'Jane', email: 'jane@example.com', challenge: 'x',
    });
    await submitContact(req, res);
    expect(res._status).toBe(500);
  });

  test('200 — saved contact survives email provider failure', async () => {
    require('../src/config/email').sendNotification.mockRejectedValueOnce(new Error('Provider unavailable'));
    const { req, res } = makeReqRes({
      name: 'Jane', email: 'jane@example.com', challenge: 'Need a warehouse.',
    });
    await submitContact(req, res);
    expect(res._status).toBe(200);
    expect(mockSave).toHaveBeenCalledTimes(1);
  });
});

// ── submitBooking ────────────────────────────────────────────────────────────

describe('submitBooking', () => {
  const VALID = {
    name: 'John', email: 'john@example.com',
    date: 'Monday, June 2, 2025', time: '10:00 AM',
  };
  beforeEach(() => mockSave.mockClear().mockResolvedValue({}));

  test('200 — saves booking and returns success', async () => {
    const { req, res } = makeReqRes(VALID);
    await submitBooking(req, res);
    expect(res._status).toBe(200);
    expect(res._body.success).toBe(true);
    expect(require('../src/config/email').sendNotification).toHaveBeenLastCalledWith(
      expect.objectContaining({ replyTo: 'john@example.com', subject: 'New Booking: John' })
    );
  });

  test('400 — missing date', async () => {
    const { req, res } = makeReqRes({ ...VALID, date: undefined });
    await submitBooking(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/date/i);
  });

  test('400 — invalid time slot', async () => {
    const { req, res } = makeReqRes({ ...VALID, time: 'MIDNIGHT' });
    await submitBooking(req, res);
    expect(res._status).toBe(400);
    expect(res._body.error).toMatch(/invalid time/i);
  });

  test('400 — injection in time slot', async () => {
    const { req, res } = makeReqRes({ ...VALID, time: "'; DROP TABLE--" });
    await submitBooking(req, res);
    expect(res._status).toBe(400);
  });

  test('500 — returns error when DB save fails', async () => {
    mockSave.mockRejectedValueOnce(new Error('DB down'));
    const { req, res } = makeReqRes(VALID);
    await submitBooking(req, res);
    expect(res._status).toBe(500);
  });

  test('200 — saved booking survives email provider failure', async () => {
    require('../src/config/email').sendNotification.mockRejectedValueOnce(new Error('Provider unavailable'));
    const { req, res } = makeReqRes(VALID);
    await submitBooking(req, res);
    expect(res._status).toBe(200);
    expect(mockSave).toHaveBeenCalledTimes(1);
  });
});

// ── getSubmissions ────────────────────────────────────────────────────────────

test.each([
  [submitContact, { name: 'Jane', email: 'jane@example.com', challenge: 'Reporting help' }],
  [submitBooking, { name: 'John', email: 'john@example.com', date: 'Monday, June 2, 2025', time: '10:00 AM' }],
])('does not finish a serverless response before notification delivery settles', async (submit, body) => {
  let delivered;
  require('../src/config/email').sendNotification.mockImplementationOnce(
    () => new Promise(resolve => { delivered = resolve; }),
  );
  const { req, res } = makeReqRes(body);
  const pending = submit(req, res);
  await Promise.resolve();
  expect(res._body).toBeNull();
  delivered();
  await pending;
  expect(res._body.success).toBe(true);
});

describe('getSubmissions', () => {
  test('returns JSON array of submissions', async () => {
    const { Submission } = require('../src/models/Submission');
    Submission.find = jest.fn().mockReturnValue({
      sort: function() { return this; },
      lean: function() { return Promise.resolve([{ type: 'contact', name: 'Jane' }]); },
    });
    const { req, res } = makeReqRes();
    res.json = jest.fn();
    await getSubmissions(req, res);
    expect(res.json).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ name: 'Jane' }),
    ]));
  });

  test('500 — returns error on DB failure', async () => {
    const { Submission } = require('../src/models/Submission');
    Submission.find = jest.fn().mockReturnValue({
      sort: function() { return this; },
      lean: function() { return Promise.reject(new Error('DB down')); },
    });
    const { req, res } = makeReqRes();
    await getSubmissions(req, res);
    expect(res._status).toBe(500);
  });
});
