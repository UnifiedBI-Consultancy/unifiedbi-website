'use strict';

const request = require('supertest');

jest.mock('dotenv', () => ({ config: jest.fn() }));
jest.mock('../src/config/db', () => ({ connectDB: jest.fn() }));
jest.mock('../src/middleware/mongoRateLimitStore', () => ({
    MongoRateLimitStore: jest.fn().mockImplementation(prefix => ({
        prefix,
        localKeys: false,
        init() {},
        increment: jest.fn().mockResolvedValue({
            totalHits: 1, resetTime: new Date(Date.now() + 900000),
        }),
        decrement: jest.fn(),
        resetKey: jest.fn(),
    })),
}));

const originalEnv = { ...process.env };

afterEach(() => {
    jest.restoreAllMocks();
    process.env = originalEnv;
});

function loadServer(serverless = false) {
    jest.resetModules();
    process.env = {
        ...originalEnv,
        NODE_ENV: 'test',
        MONGODB_URI: 'mongodb://localhost/test',
        ADMIN_KEY: 'test-admin-key-at-least-thirty-two-characters',
        EMAIL_PROVIDER: 'resend',
        RESEND_API_KEY: 'test-key',
        EMAIL_FROM: 'notify@example.com',
        RECEIVER_EMAIL: 'inbox@example.com',
        TRUST_PROXY: '1',
    };
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SENTRY_DSN;
    delete process.env.VERCEL;
    if (serverless) {
        process.env.VERCEL = '1';
        process.env.VERCEL_ENV = 'production';
    }

    const express = require('express');
    const listen = jest.spyOn(express.application, 'listen');
    const exit = jest.spyOn(process, 'exit').mockImplementation(() => {
        throw new Error('Unexpected startup failure');
    });
    const app = require('../server');
    expect(exit).not.toHaveBeenCalled();
    expect(listen).not.toHaveBeenCalled();
    return app;
}

test('Resend starts without SMTP and proxy rate limits cannot be bypassed with a forged prefix', async () => {
    const app = loadServer();

    for (let i = 0; i < 10; i++) {
        const response = await request(app).get('/api/admin/submissions')
            .set('X-Forwarded-For', `192.0.2.${i + 1}, 198.51.100.10`);
        expect(response.status).toBe(401);
    }
    const blocked = await request(app).get('/api/admin/submissions')
        .set('X-Forwarded-For', '192.0.2.99, 198.51.100.10');
    expect(blocked.status).toBe(429);

    const otherVisitor = await request(app).get('/api/admin/submissions')
        .set('X-Forwarded-For', '192.0.2.99, 198.51.100.11');
    expect(otherVisitor.status).toBe(401);
});

test('serverless requests wait for database readiness and fail safely on outage', async () => {
    const app = loadServer(true);
    const { connectDB } = require('../src/config/db');
    let connected;
    connectDB.mockImplementationOnce(() => new Promise(resolve => { connected = resolve; }));
    const store = require('../src/middleware/mongoRateLimitStore').MongoRateLimitStore.mock.results[0].value;
    const pending = request(app).get('/api/admin/submissions')
        .set('X-Forwarded-For', '198.51.100.10').then(response => response);
    while (!connected) await new Promise(resolve => setImmediate(resolve));
    expect(store.increment).not.toHaveBeenCalled();
    connected();
    expect((await pending).status).toBe(401);
    expect(store.increment).toHaveBeenCalled();
    connectDB.mockRejectedValueOnce(new Error('Private connection details'));
    const failed = await request(app).get('/api/admin/submissions');
    expect(failed.status).toBe(503);
    expect(failed.text).not.toContain('Private connection details');
});

test('serverless rate-store errors fail closed and CORS still rejects unknown origins', async () => {
    const app = loadServer(true);
    const stores = require('../src/middleware/mongoRateLimitStore').MongoRateLimitStore.mock.results;
    expect(stores).toHaveLength(3);
    stores[0].value.increment.mockRejectedValueOnce(new Error('Shared counter unavailable'));
    const failed = await request(app).get('/api/admin/submissions').set('X-Forwarded-For', '198.51.100.10');
    expect(failed.status).toBe(500);
    const cors = await request(app).get('/api/admin/submissions').set('Origin', 'https://unknown.example');
    expect(cors.status).toBe(403);
});
