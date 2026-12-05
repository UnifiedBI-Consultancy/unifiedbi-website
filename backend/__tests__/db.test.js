'use strict';

jest.mock('mongoose', () => ({
    connection: { readyState: 0 },
    connect: jest.fn(),
}));

const originalEnv = { ...process.env };

beforeEach(() => {
    jest.resetModules();
    process.env.MONGODB_URI = 'mongodb://localhost/test';
    delete process.env.VERCEL;
    delete process.env.MONGODB_DB_NAME;
});

afterEach(() => {
    process.env = { ...originalEnv };
});

test('concurrent cold requests share a connection attempt', async () => {
    const mongoose = require('mongoose');
    let connected;
    mongoose.connect.mockReturnValue(new Promise(resolve => { connected = resolve; }));
    const { connectDB } = require('../src/config/db');
    const requests = [connectDB(), connectDB(), connectDB()];
    expect(mongoose.connect).toHaveBeenCalledTimes(1);
    connected(mongoose);
    await expect(Promise.all(requests)).resolves.toEqual([mongoose, mongoose, mongoose]);
});

test('warm requests reuse the established connection', async () => {
    const mongoose = require('mongoose');
    mongoose.connection.readyState = 1;
    const { connectDB } = require('../src/config/db');
    await expect(connectDB()).resolves.toBe(mongoose);
    expect(mongoose.connect).not.toHaveBeenCalled();
});

test('a failed connection does not poison later invocations', async () => {
    const mongoose = require('mongoose');
    mongoose.connect.mockRejectedValueOnce(new Error('Unavailable')).mockResolvedValueOnce(mongoose);
    const { connectDB } = require('../src/config/db');
    await expect(connectDB()).rejects.toThrow('Unavailable');
    await expect(connectDB()).resolves.toBe(mongoose);
    expect(mongoose.connect).toHaveBeenCalledTimes(2);
});

test('a disconnected warm instance can reconnect', async () => {
    const mongoose = require('mongoose');
    mongoose.connect.mockResolvedValue(mongoose);
    const { connectDB } = require('../src/config/db');
    await connectDB();
    mongoose.connection.readyState = 0;
    await connectDB();
    expect(mongoose.connect).toHaveBeenCalledTimes(2);
});

test('Vercel selects the application database when the driver URI omits a database', async () => {
    process.env.VERCEL = '1';
    process.env.MONGODB_URI = 'mongodb+srv://example.mongodb.net/';
    const mongoose = require('mongoose');
    mongoose.connect.mockResolvedValue(mongoose);
    const { connectDB } = require('../src/config/db');
    await connectDB();
    expect(mongoose.connect.mock.calls[0][1].dbName).toBe('unifiedbi_db');
});

test('standalone connections preserve the database specified by their URI', async () => {
    const mongoose = require('mongoose');
    mongoose.connect.mockResolvedValue(mongoose);
    const { connectDB } = require('../src/config/db');
    await connectDB();
    expect(mongoose.connect.mock.calls[0][1]).not.toHaveProperty('dbName');
});

test('an explicit database override supports isolated preview data', async () => {
    process.env.VERCEL = '1';
    process.env.MONGODB_DB_NAME = 'unifiedbi_preview';
    const mongoose = require('mongoose');
    mongoose.connect.mockResolvedValue(mongoose);
    const { connectDB } = require('../src/config/db');
    await connectDB();
    expect(mongoose.connect.mock.calls[0][1].dbName).toBe('unifiedbi_preview');
});
