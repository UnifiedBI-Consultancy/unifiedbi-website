'use strict';

const { createHash } = require('crypto');
const { connectDB } = require('../config/db');

class MongoRateLimitStore {
    constructor(prefix) {
        this.prefix = prefix;
        this.localKeys = false;
        this.collectionPromise = undefined;
    }

    init(options) {
        this.windowMs = options.windowMs;
    }

    key(value) {
        return this.prefix + createHash('sha256').update(value).digest('hex');
    }

    async collection() {
        const mongoose = await connectDB();
        const db = mongoose.connection.db;
        if (this.db !== db) {
            this.db = db;
            this.collectionPromise = undefined;
        }
        if (!this.collectionPromise) {
            const collection = db.collection('rate_limits');
            this.collectionPromise = collection.createIndex(
                { resetTime: 1 }, { expireAfterSeconds: 0 },
            ).then(() => collection).catch(error => {
                this.collectionPromise = undefined;
                throw error;
            });
        }
        return this.collectionPromise;
    }

    async increment(key) {
        const collection = await this.collection();
        const now = new Date();
        const active = { $gt: ['$resetTime', now] };
        const update = [{
            $set: {
                totalHits: { $cond: [active, { $add: [{ $ifNull: ['$totalHits', 0] }, 1] }, 1] },
                resetTime: { $cond: [active, '$resetTime', new Date(now.getTime() + this.windowMs)] },
            },
        }];
        const options = { upsert: true, returnDocument: 'after', includeResultMetadata: false };
        const filter = { _id: this.key(key) };
        let result;
        try {
            result = await collection.findOneAndUpdate(filter, update, options);
        } catch (error) {
            if (error.code !== 11000) throw error;
            // Another cold instance may have inserted this key concurrently.
            result = await collection.findOneAndUpdate(filter, update, options);
        }
        return { totalHits: result.totalHits, resetTime: result.resetTime };
    }

    async decrement(key) {
        const collection = await this.collection();
        await collection.updateOne(
            { _id: this.key(key), totalHits: { $gt: 0 } },
            { $inc: { totalHits: -1 } },
        );
    }

    async resetKey(key) {
        const collection = await this.collection();
        await collection.deleteOne({ _id: this.key(key) });
    }
}

module.exports = { MongoRateLimitStore };
