import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS, readPreferences } from '../src/preferences.js';
test('corrupt, absent and non-object storage safely restores defaults', () => {
  for (const raw of [null, '', '{bad', 'null', '[]', 'false', '42']) assert.deepEqual(readPreferences(raw), DEFAULT_SETTINGS);
});
test('saved zero values and false switches survive reloading', () => {
  const saved = { cloud: 0, wind: 0, beam: 10, roof: 'slate', labels: false, mode: 'night', lightOn: false };
  assert.deepEqual(readPreferences(JSON.stringify(saved)), saved);
});
test('out-of-range and unknown preference values cannot break rendering', () => {
  assert.deepEqual(readPreferences(JSON.stringify({ cloud: -2, wind: 999, beam: null, roof: 'invalid', mode: 'sunrise', labels: 'false', lightOn: 0 })), { ...DEFAULT_SETTINGS, cloud: 0, wind: 100 });
});
test('partial settings from an earlier version inherit defaults', () => {
  assert.deepEqual(readPreferences('{"roof":"sage","beam":85}'), { ...DEFAULT_SETTINGS, roof: 'sage', beam: 85 });
});
