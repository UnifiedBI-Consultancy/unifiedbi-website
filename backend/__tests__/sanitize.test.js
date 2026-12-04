'use strict';

const { escapeHtml, isValidEmail, sanitize } = require('../src/utils/sanitize');
const { createEmailHTML } = require('../src/utils/emailTemplates');

describe('branded email content', () => {
  test('escapes submitted content inside the branded template and omits empty fields', () => {
    const html = createEmailHTML('<New inquiry>', { Name: '<img src=x>', Company: '', Message: 'A & B' });
    expect(html).toContain('&lt;New inquiry&gt;');
    expect(html).toContain('&lt;img src=x&gt;');
    expect(html).toContain('A &amp; B');
    expect(html).not.toContain('<img src=x>');
    expect(html).not.toContain('Company:');
  });
});

describe('escapeHtml', () => {
  test('escapes ampersand', () => {
    expect(escapeHtml('a & b')).toBe('a &amp; b');
  });
  test('escapes angle brackets', () => {
    expect(escapeHtml('<script>')).toBe('&lt;script&gt;');
  });
  test('escapes double quotes', () => {
    expect(escapeHtml('"hello"')).toBe('&quot;hello&quot;');
  });
  test('escapes single quotes', () => {
    expect(escapeHtml("it's")).toBe("it&#x27;s");
  });
  test('returns empty string for non-string input', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(123)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
  });
  test('leaves safe strings untouched', () => {
    expect(escapeHtml('hello world')).toBe('hello world');
  });
});

describe('isValidEmail', () => {
  test('accepts standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });
  test('accepts subdomain email', () => {
    expect(isValidEmail('user@mail.example.co.ke')).toBe(true);
  });
  test('rejects missing @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });
  test('rejects missing domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });
  test('rejects missing TLD', () => {
    expect(isValidEmail('user@example')).toBe(false);
  });
  test('rejects email with spaces', () => {
    expect(isValidEmail('user @example.com')).toBe(false);
  });
  test('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });
});

describe('sanitize', () => {
  test('trims whitespace', () => {
    expect(sanitize('  hello  ')).toBe('hello');
  });
  test('strips newlines (log injection prevention)', () => {
    const result = sanitize('hello\nworld');
    expect(result).not.toContain('\n');
  });
  test('strips carriage returns', () => {
    const result = sanitize('hello\rworld');
    expect(result).not.toContain('\r');
  });
  test('strips null bytes', () => {
    const result = sanitize('hello\x00world');
    expect(result).not.toContain('\x00');
  });
  test('truncates to maxLen', () => {
    const long = 'a'.repeat(200);
    expect(sanitize(long, 50)).toHaveLength(50);
  });
  test('returns empty string for non-string input', () => {
    expect(sanitize(null)).toBe('');
    expect(sanitize(undefined)).toBe('');
    expect(sanitize(42)).toBe('');
    expect(sanitize({})).toBe('');
  });
  test('collapses multiple spaces', () => {
    expect(sanitize('hello   world')).toBe('hello world');
  });
});
