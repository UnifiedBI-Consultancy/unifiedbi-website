// Retain existing lead annotations and sessions when an installation is rebranded.
export function readBrandStorage(storage, key, legacyKey) {
  const current = storage.getItem(key);
  if (current !== null) return current;
  const legacy = storage.getItem(legacyKey);
  if (legacy !== null) {
    storage.setItem(key, legacy);
    storage.removeItem(legacyKey);
  }
  return legacy;
}
