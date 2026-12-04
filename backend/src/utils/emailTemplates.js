'use strict';

const { escapeHtml } = require('./sanitize');

/**
 * Build a branded HTML email body.
 *
 * @param {string} title  - The heading shown at the top of the email.
 * @param {Object} data   - Key/value pairs to display as labelled rows.
 *                          Falsy values are skipped.
 * @returns {string}      - HTML string safe to pass to nodemailer's `html` field.
 *
 * Example:
 *   createEmailHTML('New Contact Form Submission', {
 *     Name: 'Alice',
 *     Email: 'alice@example.com',
 *     'Data Challenge': 'We need a data warehouse.'
 *   })
 */
function createEmailHTML(title, data) {
    const rows = Object.entries(data)
        .filter(([, value]) => value)
        .map(([key, value]) =>
            `<p><strong>${escapeHtml(key)}:</strong> ${escapeHtml(String(value))}</p>`
        )
        .join('\n');

    return `
<div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FAFCFE; border: 1px solid #DCE3EA; border-radius: 8px;">
  <p style="color: #22314C; font-size: 20px; font-weight: bold; margin: 0;">Unified<span style="color: #B7382A;">BI</span> Consultancy</p>
  <p style="color: #22314C; font-style: italic; margin-top: 6px;">From data to direction.</p>
  <h2 style="color: #22314C; border-bottom: 2px solid #EE5543; padding-bottom: 12px;">${escapeHtml(title)}</h2>
  <div style="color: #182438; line-height: 1.6; font-size: 15px;">
    ${rows}
  </div>
  <p style="color: #526174; font-size: 12px; border-top: 1px solid #DCE3EA; padding-top: 16px;">UnifiedBI Consultancy | Nairobi, Kenya<br /><a href="https://unifiedbiconsultancy.com" style="color: #22314C;">unifiedbiconsultancy.com</a></p>
</div>`.trim();
}

module.exports = { createEmailHTML };
