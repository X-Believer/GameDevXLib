const settingsKey = 'GameDevXLib:rhine-settings:v1';
const readingKey = 'GameDevXLib:reading-list:v1';
const practicePrefix = 'GameDevXLib:interview:v1:';
const notePrefix = 'gdx:annotations:1:';
const musicKey = 'gdx-music-favorites';
const playbackKey = 'gdx-preset-playback';
const languageKey = 'gdx-language';
const slug = '[a-z0-9]+(?:-[a-z0-9]+)*';
const noteId = '[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}';
const entryPattern = new RegExp('^(reading|practice)/(' + slug + ')$');
const notePattern = new RegExp('^annotation/(zh|en)/(' + slug + ')/(' + noteId + ')$');
const trackPattern = /^music\/(local:[a-z0-9][a-z0-9-]*|sp:[a-zA-Z0-9]{22})$/;
const motionKeys = [
  'boot', 'selectionWave', 'idleWave', 'pointerParallax', 'dragMomentum', 'selectionTransition',
  'detailTransition', 'modelDecryption', 'documentReveal', 'rollingText', 'rollingNumbers',
  'surfaceTransitions', 'viewerNavigation', 'viewerModelTransition',
];
const maxBytes = 12 * 1024 * 1024;
const maxItems = 16000;
const format = 'GameDevXLib backup';
export const portableChangeEvent = 'gdx:portable-change';

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const allowed = (value, options) => options.includes(value) ? value : undefined;
const shortString = (value, max) => typeof value === 'string' && value.length <= max;

export function normalizeItem(key, value) {
  if (typeof key !== 'string' || key.length > 250) return;
  if (key === 'setting/theme') return allowed(value, ['light', 'dark']);
  if (key === 'setting/language') return allowed(value, ['zh', 'en']);
  if (key === 'setting/repeat') return allowed(value, ['all', 'one', 'sequence', 'favorites']);
  if (key === 'setting/motion') {
    if (!object(value)) return;
    const normalized = {};
    if (allowed(value.preset, ['full', 'reduced', 'custom'])) normalized.preset = value.preset;
    for (const field of motionKeys) if (typeof value[field] === 'boolean') normalized[field] = value[field];
    return Object.keys(normalized).length ? normalized : undefined;
  }
  const entry = key.match(entryPattern);
  if (entry?.[1] === 'practice') return allowed(value, ['review', 'ready']);
  if (entry || trackPattern.test(key)) return value === true ? true : undefined;
  const note = key.match(notePattern);
  if (!note || !object(value) || Array.isArray(value.anchor) || !object(value.anchor)) return;
  const { anchor: { region, start, quote, before, after }, text, updated } = value;
  if (value.id !== note[3] || !shortString(text, 2000) || !text.trim() ||
      !allowed(region, ['title', 'summary', 'body']) || !Number.isSafeInteger(start) || start < 0 ||
      !shortString(quote, 1200) || !quote || !shortString(before, 40) || !shortString(after, 40) ||
      !Number.isSafeInteger(updated) || updated < 0 || updated > 8.64e15) return;
  return { id: note[3], anchor: { region, start, quote, before, after }, text, updated };
}

export function isPortableStorageKey(key) {
  return [settingsKey, languageKey, playbackKey, readingKey, musicKey].includes(key) ||
    key?.startsWith(practicePrefix) || key?.startsWith(notePrefix);
}

function json(storage, key) {
  const raw = storage.getItem(key);
  try { return JSON.parse(raw ?? 'null'); } catch { return null; }
}

export function readPortableData(storage = localStorage) {
  const records = new Map();
  const store = (key, value) => {
    const item = normalizeItem(key, value);
    if (item !== undefined) records.set(key, item);
  };
  const settings = json(storage, settingsKey);
  store('setting/theme', settings?.colorTheme);
  store('setting/motion', settings?.motion ?? (typeof settings?.reduced === 'boolean'
    ? { preset: settings.reduced ? 'reduced' : 'full' } : undefined));
  store('setting/language', storage.getItem(languageKey));
  store('setting/repeat', json(storage, playbackKey)?.repeat);
  const readings = json(storage, readingKey);
  const music = json(storage, musicKey);
  if (Array.isArray(readings)) for (const id of readings) if (typeof id === 'string') store('reading/' + id, true);
  if (Array.isArray(music)) for (const id of music) if (typeof id === 'string') store('music/' + id, true);
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(practicePrefix)) store('practice/' + key.slice(practicePrefix.length), storage.getItem(key));
    if (key?.startsWith(notePrefix)) {
      const notes = json(storage, key);
      const path = key.slice(notePrefix.length).replace(':', '/');
      if (Array.isArray(notes)) for (const note of notes) store(`annotation/${path}/${note?.id}`, note);
    }
  }
  return records;
}

export function notifyPortableChange() {
  window.dispatchEvent(new Event(portableChangeEvent));
}

export function equalItem(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

export function changedItems(before, after) {
  const changes = new Map();
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    if (!equalItem(before.get(key), after.get(key))) changes.set(key, after.get(key) ?? null);
  }
  return changes;
}

export function applyChanges(records, changes) {
  const result = new Map(records);
  for (const [key, value] of changes) {
    if (value === null) result.delete(key);
    else result.set(key, value);
  }
  return result;
}

export function replacePortableData(next, storage = localStorage, notify = change => window.dispatchEvent(new StorageEvent('storage', change))) {
  const current = readPortableData(storage);
  const delta = changedItems(current, next);
  const desired = new Map();
  const setField = (key, field, value) => {
    const stored = { ...(desired.get(key) ?? json(storage, key)) };
    if (value === null) delete stored[field];
    else stored[field] = value;
    desired.set(key, stored);
  };
  for (const [key, value] of delta) {
    const [kind, first, second] = key.split('/');
    if (kind === 'setting') {
      if (first === 'theme') setField(settingsKey, 'colorTheme', value);
      if (first === 'motion') {
        setField(settingsKey, 'motion', value);
        setField(settingsKey, 'reduced', null);
      }
      if (first === 'language') desired.set(languageKey, value);
      if (first === 'repeat') setField(playbackKey, 'repeat', value);
    }
    if (kind === 'practice') desired.set(practicePrefix + first, value);
    if (kind === 'annotation') desired.set(`${notePrefix}${first}:${second}`, []);
    if (kind === 'reading') desired.set(readingKey, []);
    if (kind === 'music') desired.set(musicKey, []);
  }
  // Append existing records in their local order and include new cloud/import items.
  const ordered = new Map([...current, ...next]);
  for (const [key] of ordered) {
    if (!next.has(key)) continue;
    const [kind, first, second] = key.split('/');
    if (kind === 'annotation') desired.get(`${notePrefix}${first}:${second}`)?.push(next.get(key));
    if (kind === 'reading') desired.get(readingKey)?.push(first);
    if (kind === 'music') desired.get(musicKey)?.push(first);
  }
  const applied = [];
  try {
    for (const [key, value] of desired) {
      const oldValue = storage.getItem(key);
      const newValue = value === null || (Array.isArray(value) && !value.length) ||
        (object(value) && !Object.keys(value).length) ? null :
        (typeof value === 'string' ? value : JSON.stringify(value));
      if (oldValue === newValue) continue;
      if (newValue === null) storage.removeItem(key);
      else storage.setItem(key, newValue);
      applied.push({ key, oldValue, newValue });
    }
  } catch (error) {
    for (const { key, oldValue } of applied.reverse()) {
      if (oldValue === null) storage.removeItem(key);
      else storage.setItem(key, oldValue);
    }
    throw error;
  }
  for (const change of applied) notify(change);
}

export function backupText(records) {
  return JSON.stringify({ format, version: 1, savedAt: new Date().toISOString(), items: [...records] }, null, 2);
}

export async function readBackup(file) {
  if (!file || file.size > maxBytes) throw new Error('Invalid backup size');
  const record = JSON.parse(await file.text());
  if (record?.format !== format || record.version !== 1 || !Array.isArray(record.items) || record.items.length > maxItems) {
    throw new Error('Invalid backup format');
  }
  const records = new Map();
  for (const item of record.items) {
    if (!Array.isArray(item) || item.length !== 2) throw new Error('Invalid backup entry');
    const [key, raw] = item;
    const value = normalizeItem(key, raw);
    if (value === undefined || records.has(key)) throw new Error('Invalid backup entry');
    records.set(key, value);
  }
  return records;
}

export function mergeBackup(current, incoming) {
  const result = new Map(current);
  for (const [key, value] of incoming) {
    if (!current.has(key) || key.startsWith('setting/') ||
        (key.startsWith('annotation/') && value.updated > current.get(key).updated)) result.set(key, value);
  }
  return result;
}
