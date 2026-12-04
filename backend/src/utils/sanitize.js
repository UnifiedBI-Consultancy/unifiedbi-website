'use strict';

/**
 * Escape HTML special characters to prevent XSS in email templates.
 * Applied to all user-supplied strings before they are rendered as HTML.
 */
function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/&/g,  '&amp;')
        .replace(/</g,  '&lt;')
        .replace(/>/g,  '&gt;')
        .replace(/"/g,  '&quot;')
        .replace(/'/g,  '&#x27;');
}

/**
 * Basic email format check.
 * Not exhaustive — just catches obvious malformed inputs.
 */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Trim, strip control characters, and truncate a string to a maximum length.
 * Returns an empty string if the value is not a string.
 *
 * Control characters (\n, \r, \t, etc.) are replaced with a space to prevent
 * log injection attacks where crafted input adds fake log lines.
 *
 * @param {*}      val    - The value to sanitize.
 * @param {number} maxLen - Maximum character length (default: 500).
 */
function sanitize(val, maxLen = 500) {
    if (typeof val !== 'string') return '';
    // Replace all control characters (U+0000–U+001F and U+007F) with a space,
    // then collapse multiple spaces and trim.
    return val
        .replace(/[\x00-\x1F\x7F]/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .slice(0, maxLen);
}

module.exports = { escapeHtml, isValidEmail, sanitize };
