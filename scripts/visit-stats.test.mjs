import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const script = await readFile(new URL('../assets/visit-stats.js', import.meta.url), 'utf8');
const site = 'https://xiaao-pixel.github.io';
const now = Date.parse('2026-12-24T08:00:00Z');
const snapshot = (age, total) => {
  const ts = new Date(now - age * 86400000).toISOString();
  return { ts, date: ts.slice(0, 10), total };
};

// 不连接外部计数器。固定时钟以覆盖快照过期、区间缺失、真实的 0 次访问。
async function simulate(days, { origin = site, preview = false, live } = {}) {
  const requests = [];
  const note = {};
  const cells = {};
  const stats = {
    querySelector(selector) {
      const key = selector.split('"')[1];
      return cells[key] ||= { classList: { toggle() {} }, parentElement: {} };
    },
    setAttribute() {}
  };
  const context = {
    location: new URL(origin),
    Date: class extends Date { static now() { return now; } },
    document: {
      documentElement: { classList: { contains: () => preview } },
      getElementById: id => id === 'visit-stats' ? stats : note
    },
    async fetch(url) {
      requests.push(url);
      if (url === '/assets/data/visits.json') return { ok: true, json: () => ({ days }) };
      if (live == null) throw Error('offline');
      return { ok: true, json: () => ({ value: live }) };
    }
  };
  context.window = context.top = context;
  vm.runInNewContext(script, context);
  await new Promise(resolve => setImmediate(resolve));
  const value = key => cells[key].parentElement.hidden ? null : cells[key].textContent;
  return { requests, note: note.textContent, counts: ['total', '7d', '30d'].map(value) };
}

test('local development and previews never touch the real counter', async () => {
  for (const options of [{ origin: 'http://localhost:4000' }, { origin: 'https://preview.example' },
    { preview: true }]) {
    const result = await simulate([snapshot(14, 1172)], options);
    assert.deepEqual(result.requests, ['/assets/data/visits.json']);
    assert.deepEqual(result.counts, ['1,172', null, null]);
    assert.match(result.note, /2026-12-10/);
  }
});

test('after a failed hit, only a read is retried. Stale history hides both intervals', async () => {
  const { requests, counts, note } = await simulate([snapshot(30, 570), snapshot(14, 1172)]);
  assert.equal(requests.filter(url => url.includes('/hit/')).length, 1);
  assert.equal(requests.filter(url => url.includes('/get/')).length, 1);
  assert.deepEqual(counts, ['1,172', null, null]);
  assert.match(note, /2026-12-10/);
});

test('a fresh offline snapshot anchors both intervals to its own timestamp', async () => {
  const { counts } = await simulate([snapshot(1, 70), snapshot(8, 70), snapshot(31, 50)]);
  assert.deepEqual(counts, ['70', '0', '20']);
});

test('a missing baseline or counter reset cannot masquerade as zero', async () => {
  const history = [snapshot(30, 25), snapshot(2, 65), snapshot(0, 80)];
  assert.deepEqual((await simulate(history, { live: 87 })).counts, ['87', null, '62']);
  assert.deepEqual((await simulate(history, { live: 1 })).counts, ['1', null, null]);
});
