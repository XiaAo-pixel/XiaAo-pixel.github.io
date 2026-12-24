import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { getNotesIndex, noteIndexRows } from '../lib/notes.mjs';
import { setPageFooterDate } from '../lib/dates.mjs';
import { applyOperation } from '../lib/operations.mjs';
import { readTheme, updateTheme, transformDarkMedia } from '../lib/theme.mjs';
import { readPage } from '../lib/site.mjs';
import { buildPreviewHtml } from '../lib/preview.mjs';
const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (file) => fs.readFile(new URL('../../' + file, import.meta.url), 'utf8');

test('homepage has four complete entries, accessible contact and footer statistics', async () => {
  const html = await read('index.html');
  assert.equal((html.match(/class="entry"/g) || []).length, 4);
  assert.doesNotMatch(html, /class="d">\s*<\/div>/);
  assert.match(html, /href="mailto:djwang@stu.pku.edu.cn"/);
  assert.match(html, /<footer>[\s\S]*id="visit-stats"[\s\S]*id="visit-stats-note"[\s\S]*<\/footer>/);
  assert.match(html, /class="featured-work"/);
  assert.doesNotMatch(html, /target="_blank"/);
});

test('all live card pages use the interactive works name without changing URLs', async () => {
  for (const file of (await fs.readdir(root)).filter(f => f.endsWith('.html'))) {
    const html = await read(file);
    assert.doesNotMatch(html, /杂记/, file);
    if (html.includes('href="misc.html"')) assert.match(html, /互动作品/, file);
  }
  assert.doesNotMatch(await read('courses.html'), /target="_blank"|新标签页/);
});

// Run the site script against a small DOM so sorting, dates and counts use the production code.
async function renderFeed(notes) {
  const element = tag => ({
    tag, children: [], append(...items) { this.children.push(...items); },
    appendChild(item) { this.children.push(item); },
    replaceChildren(fragment) { this.children = fragment.children; },
  });
  const list = element('ul');
  const date = element('time');
  const total = element('span');
  const document = {
    createElement: element,
    createDocumentFragment: () => element('fragment'),
    querySelector: () => null,
    querySelectorAll: selector => selector === '[data-total-notes]' ? [total] : [],
    getElementById: id => id === 'recent-updates' ? list : date,
  };
  const window = { xiaaoNoteTitle: value => value, xiaaoNoteHref: value => value, xiaaoNoteIndex: Promise.resolve(notes) };
  vm.runInNewContext(await read('assets/home.js'), { window, document });
  await window.xiaaoNoteIndex;
  return {
    hrefs: list.children.map(item => item.children.at(-1).href),
    titles: list.children.map(item => item.children.at(-1).children[1].textContent),
    dates: [date.dateTime, ...list.children.flatMap(item => item.children.filter(el => el.tag === 'time').map(el => el.dateTime))],
    count: Number(total.textContent),
  };
}

test('day groups alternate courses before earlier dates, with one date per day', async () => {
  const sample = [
    ['b', '02', '2026-12-20'], ['b', '03', '2026-12-20'], ['a', '04', '2026-12-20'],
    ['c', '01', '2026-12-19'], ['c', '02', '2026-12-19'], ['d', '01', ''], ['e', '01', '2026-01-01'],
  ].map(([course, slug, date]) => ({ course, date, href: '/' + course + '/' + slug, title: '章节 · <标题>' }));
  const feed = await renderFeed(sample);
  assert.deepEqual(feed.hrefs, ['/b/03', '/a/04', '/b/02', '/c/02', '/c/01']);
  assert.deepEqual(feed.dates, ['2026-12-20', '2026-12-19']);
  assert.equal(feed.count, sample.length);
  assert.equal(feed.titles[0], '<标题>');
  assert.deepEqual((await renderFeed(sample.reverse())).hrefs, feed.hrefs);
});

test('static fallback, local preview and dynamic feed have the same five links', async () => {
  const notes = await getNotesIndex(root, { fresh: true });
  const rows = noteIndexRows(notes);
  assert.ok(rows.every(row => /^\d{4}-\d{2}-\d{2}$/.test(row.date)));
  const feed = await renderFeed(rows);
  const page = await readPage(root, 'index.html');
  const preview = await buildPreviewHtml(root, page);
  for (const html of [page.body, preview]) {
    const list = html.match(/<ul[^>]*id="recent-updates"[^>]*>([\s\S]*?)<\/ul>/)[1];
    assert.deepEqual([...list.matchAll(/href="([^"]+)"/g)].map(m => m[1]), feed.hrefs);
    assert.equal((list.match(/update-title/g) || []).length, 5);
    assert.equal((list.match(/update-course/g) || []).length, 5);
    assert.ok(html.includes('datetime="' + feed.dates[0] + '"'));
    assert.match(html, /assets\/note-finder.js[\s\S]*assets\/home.js/);
    assert.doesNotMatch(list, /target="_blank"/);
  }
  const snapshot = {};
  vm.runInNewContext(await read('assets/_note-index-preview.js'), { window: snapshot });
  assert.equal(JSON.stringify(snapshot.xiaaoPreviewNotes), JSON.stringify(rows));
  const template = await read('assets/note-index.json');
  assert.match(template, /"kind", "note"/);
  assert.match(template, /note\.title \| jsonify/);
  assert.match(template, /note\.date \| date:/);
  assert.doesNotMatch(template, /cover\.date/);
});

test('changing the homepage date preserves counters, markup and other dates', async () => {
  const page = await readPage(root, 'index.html');
  const date = '2027-02-14';
  const expected = page.body.replace(/最后更新：\d{4}-\d{2}-\d{2}/, '最后更新：' + date);
  assert.equal(setPageFooterDate(page.body, date), expected);
  assert.equal(applyOperation(page, { type: 'setFooterDate', date }).body, expected);
});

test('light and dark theme variables stay independent in editor preview', async () => {
  const css = await read('style.css');
  const accent = { light: '#334455', dark: '#aabbcc' };
  assert.deepEqual(readTheme(updateTheme(css, { accent })).accent, accent);
  assert.match(transformDarkMedia(css), /html\.editor-dark\s*\{\s*color-scheme: dark;\s*--card-alpha/);
});
