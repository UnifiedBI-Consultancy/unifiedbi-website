'use strict';

const mongoose = require('mongoose');

let connectionPromise;

function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        return Promise.reject(new Error('MONGODB_URI is required.'));
    }
    if (mongoose.connection.readyState === 1) {
        return Promise.resolve(mongoose);
    }
    // Concurrent cold-start requests share one bounded connection attempt.
    if (!connectionPromise) {
        const databaseName = process.env.MONGODB_DB_NAME?.trim()
            || (process.env.VERCEL === '1' ? 'unifiedbi_db' : undefined);
        connectionPromise = mongoose.connect(uri.trim(), {
            ...(databaseName ? { dbName: databaseName } : {}),
            maxPoolSize: 5,
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS: 5000,
            socketTimeoutMS: 10000,
        }).finally(() => {
            connectionPromise = undefined;
        });
    }
    return connectionPromise;
}

module.exports = { connectDB };
