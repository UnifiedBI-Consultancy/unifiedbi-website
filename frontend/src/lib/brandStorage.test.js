import test from 'node:test';
import assert from 'node:assert/strict';
import { readBrandStorage } from './brandStorage.js';

function createStorage(values) {
  const entries = new Map(Object.entries(values));
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
    removeItem: (key) => entries.delete(key),
  };
}

test('migrates existing lead annotations without losing them', () => {
  const statuses = JSON.stringify({ 'lead-1': 'contacted' });
  const storage = createStorage({ nexus_lead_statuses: statuses });
  assert.equal(readBrandStorage(storage, 'unifiedbi_lead_statuses', 'nexus_lead_statuses'), statuses);
  assert.equal(storage.getItem('unifiedbi_lead_statuses'), statuses);
  assert.equal(storage.getItem('nexus_lead_statuses'), null);
});

test('does not overwrite current annotations with old values', () => {
  const storage = createStorage({ unifiedbi_lead_statuses: 'current', nexus_lead_statuses: 'old' });
  assert.equal(readBrandStorage(storage, 'unifiedbi_lead_statuses', 'nexus_lead_statuses'), 'current');
});

test('leaves a new installation without an admin session', () => {
  const storage = createStorage({});
  assert.equal(readBrandStorage(storage, 'unifiedbi_admin_key', 'nexus_admin_key'), null);
  assert.equal(storage.getItem('unifiedbi_admin_key'), null);
});
