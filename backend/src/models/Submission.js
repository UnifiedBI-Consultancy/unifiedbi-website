'use strict';

const mongoose = require('mongoose');

/**
 * Unified schema for both contact form submissions and discovery-call bookings.
 * The `type` field distinguishes between the two: 'contact' | 'booking'.
 *
 * Contact-specific fields: challenge, budget, timeline, phone
 * Booking-specific fields: date, time
 * Shared fields: type, name, email, company, timestamp
 */
const submissionSchema = new mongoose.Schema({
    type:      { type: String, required: true, enum: ['contact', 'booking'] },
    name:      { type: String, required: true },
    email:     { type: String, required: true },
    company:   { type: String, default: '' },
    phone:     { type: String, default: '' },
    // contact
    challenge: { type: String, default: '' },
    budget:    { type: String, default: '' },
    timeline:  { type: String, default: '' },
    // booking
    date:      { type: String, default: '' },
    time:      { type: String, default: '' },
    // meta
    timestamp: { type: Date, default: Date.now },
});

// Indexes for the admin query: sort by timestamp desc, filter by type.
// Converts O(n) collection scan → O(log n) B-tree traversal.
submissionSchema.index({ timestamp: -1 });
submissionSchema.index({ type: 1, timestamp: -1 });

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = { Submission };
