'use strict';

const { requireAdminKey } = require('../src/middleware/auth');

/** Build a minimal mock Express req/res/next triple. */
function makeCtx(key, envKey = 'secret-key-for-testing-ok') {
  const originalKey = process.env.ADMIN_KEY;
  process.env.ADMIN_KEY = envKey;

  const req = { headers: { 'x-admin-key': key } };
  const res = {
    _status: null,
    _body: null,
    status(code) { this._status = code; return this; },
    json(body)   { this._body = body; return this; },
  };
  const next = jest.fn();

  return { req, res, next, restore: () => { process.env.ADMIN_KEY = originalKey; } };
}

describe('requireAdminKey', () => {
  test('calls next() for a correct key', () => {
    const { req, res, next, restore } = makeCtx('secret-key-for-testing-ok');
    requireAdminKey(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
    restore();
  });

  test('returns 401 for wrong key', () => {
    const { req, res, next, restore } = makeCtx('wrong-key');
    requireAdminKey(req, res, next);
    expect(res._status).toBe(401);
    expect(next).not.toHaveBeenCalled();
    restore();
  });

  test('returns 401 when no key header is sent', () => {
    const { req, res, next, restore } = makeCtx(undefined);
    requireAdminKey(req, res, next);
    expect(res._status).toBe(401);
    restore();
  });

  test('returns 503 when ADMIN_KEY env var is not set', () => {
    const { req, res, next, restore } = makeCtx('some-key', '');
    // Override ADMIN_KEY to empty
    process.env.ADMIN_KEY = '';
    requireAdminKey(req, res, next);
    expect(res._status).toBe(503);
    expect(next).not.toHaveBeenCalled();
    restore();
  });

  test('is timing-safe — different key lengths both return 401', () => {
    // Both should fail — not crash with buffer-length mismatch
    const short = makeCtx('x');
    requireAdminKey(short.req, short.res, short.next);
    expect(short.res._status).toBe(401);
    short.restore();

    const long = makeCtx('a'.repeat(200));
    requireAdminKey(long.req, long.res, long.next);
    expect(long.res._status).toBe(401);
    long.restore();
  });
});
