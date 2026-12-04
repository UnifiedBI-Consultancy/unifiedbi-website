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
        connectionPromise = mongoose.connect(uri.trim(), {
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
