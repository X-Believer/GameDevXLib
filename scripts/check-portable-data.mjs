import assert from 'node:assert/strict';
import {
  backupText, changedItems, mergeBackup, readBackup, readPortableData, replacePortableData,
} from '../src/lib/portable-data.js';

class Storage {
  items = new Map();
  get length() { return this.items.size; }
  key(index) { return [...this.items.keys()][index] ?? null; }
  getItem(key) { return this.items.get(key) ?? null; }
  setItem(key, value) { this.items.set(key, value); }
  removeItem(key) { this.items.delete(key); }
}

const source = new Storage();
const settings = 'GameDevXLib:rhine-settings:v1';
const reading = 'GameDevXLib:reading-list:v1';
const practice = 'GameDevXLib:interview:v1:gas-character';
const notes = 'gdx:annotations:1:zh:gdc-2008-portal';
const playback = 'gdx-preset-playback';
const id = '12345678-1234-4123-a123-123456789abc';
const note = { id, anchor: { region: 'body', start: 1, quote: '选中文字', before: '前', after: '后' }, text: '记一个细节', updated: 4 };
source.setItem(settings, JSON.stringify({ colorTheme: 'light', musicVolume: .25, reduced: true, rendering: {scale: .7} }));
source.setItem('gdx-language', 'en');
source.setItem(reading, '["gdc-2008-portal"]');
source.setItem(practice, 'review');
source.setItem(notes, JSON.stringify([note]));
source.setItem('gdx-music-favorites', '["local:tsmn-somber-piano","sp:0123456789012345678901"]');
source.setItem(playback, '{"repeat":"favorites","volume":19}');
source.setItem('gdx-music-choice', 'sp:0123456789012345678901');
source.setItem('gdx-sync-session-v1:test', 'private');
const original = readPortableData(source);
assert.equal(original.size, 9);
assert.deepEqual(original.get('setting/motion'), { preset: 'reduced' });
const blob = new Blob([backupText(original)]);
assert(!await blob.text().then(text => /musicVolume|rendering|private/.test(text)));
assert.deepEqual(await readBackup(blob), original);

const device = new Storage();
device.setItem(settings, '{"musicVolume":0.8,"rendering":{"scale":0.6},"colorTheme":"dark"}');
device.setItem(reading, '["another-article"]');
device.setItem(playback, '{"repeat":"all","volume":57}');
device.setItem(practice, 'ready');
device.setItem(notes, JSON.stringify([{ ...note, text: 'Newer', updated: 5 }]));
const before = readPortableData(device);
const merges = mergeBackup(before, original);
const events = [];
replacePortableData(merges, device, change => events.push(change.key));
assert.deepEqual(readPortableData(device), merges);
assert.deepEqual(JSON.parse(device.getItem(settings)), {
  musicVolume: .8, rendering: { scale: .6 }, colorTheme: 'light', motion: { preset: 'reduced' },
});
assert.deepEqual(JSON.parse(device.getItem(playback)), { repeat: 'favorites', volume: 57 });
assert.equal(device.getItem(practice), 'ready');
assert.equal(JSON.parse(device.getItem(notes))[0].text, 'Newer');
assert.deepEqual(JSON.parse(device.getItem(reading)), ['another-article', 'gdc-2008-portal']);
assert(events.includes(settings) && events.includes(reading));

const previous = readPortableData(device);
replacePortableData(new Map(), device, () => {});
assert.equal(readPortableData(device).size, 0);
assert.equal(changedItems(previous, readPortableData(device)).get('reading/another-article'), null);
assert.equal(JSON.parse(device.getItem(settings)).musicVolume, .8);
assert.equal(JSON.parse(device.getItem(playback)).volume, 57);

const invalid = items => new Blob([JSON.stringify({ format: 'GameDevXLib backup', version: 1, items })]);
await assert.rejects(readBackup(invalid([['setting/theme', 'blue']])));
await assert.rejects(readBackup(invalid([['__proto__', true]])));
await assert.rejects(readBackup(invalid([['reading/a', true], ['reading/a', true]])));
await assert.rejects(readBackup(invalid([[`annotation/zh/gdc-2008-portal/${id}`, { ...note, updated: 'not a date' }]])));
console.log('Verified backup round trip, merge order, schema validation, removal, and device-specific preferences.');
