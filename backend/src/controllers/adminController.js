'use strict';

const { Submission } = require('../models/Submission');

/**
 * GET /api/admin/submissions
 * Returns all contact and booking submissions sorted newest-first.
 * Protected by the requireAdminKey middleware in the route definition.
 */
async function getSubmissions(req, res) {
    try {
        // .lean() returns plain JS objects instead of Mongoose Documents — 2-3x faster for read-only use.
        const submissions = await Submission.find().sort({ timestamp: -1 }).lean();
        res.json(submissions);
    } catch (err) {
        console.error('[admin] Failed to fetch submissions:', err.message);
        res.status(500).json({ error: 'Database error.' });
    }
}

module.exports = { getSubmissions };
