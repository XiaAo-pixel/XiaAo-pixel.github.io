import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { getNotesIndex } from '../lib/notes.mjs';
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

test('editor feed and local fallback use five actual note dates in descending order', async () => {
  const notes = await getNotesIndex(root, { fresh: true });
  const expected = notes.courses.flatMap(c => c.sections.map(s => ({ ...s, href: s.permalink || `/${c.course}/${s.file.replace(/\.md$/, '.html')}` })))
    .filter(s => /^\d{4}-\d{2}-\d{2}$/.test(s.date))
    .sort((a,b) => b.date.localeCompare(a.date) || b.href.localeCompare(a.href, 'en')).slice(0,5);
  assert.equal(expected.length, 5);
  // Dates are read from note front matter even when the manifest omits them.
  const stochastic = notes.byCourse.get('stochastic');
  assert.ok(stochastic.sections.every(s => /^\d{4}-\d{2}-\d{2}$/.test(s.date)));
  const page = await readPage(root, 'index.html');
  const preview = await buildPreviewHtml(root, page);
  for (const html of [await read('index.html'), preview]) {
    const list = html.match(/<ul[^>]*id="recent-updates"[^>]*>([\s\S]*?)<\/ul>/)[1];
    assert.deepEqual([...list.matchAll(/href="([^"]+)"/g)].map(m=>m[1]), expected.map(s=>s.href));
    assert.deepEqual([...list.matchAll(/datetime="([^"]+)"/g)].map(m=>m[1]), expected.map(s=>s.date));
    assert.equal((list.match(/update-title/g)||[]).length, 5);
    assert.equal((list.match(/update-course/g)||[]).length, 5);
    assert.doesNotMatch(list, /target="_blank"/);
  }
  assert.doesNotMatch(preview, /<template id="recent-updates-liquid">/);
});

test('Liquid feed uses note dates, escapes titles, and has a stable URL tiebreaker', async () => {
  const html = await read('index.html');
  assert.match(html, /group_by_exp: "note", "note.date \| date: '%Y-%m-%d'" \| sort: "name" \| reverse/);
  assert.match(html, /day.items \| sort: "url" \| reverse/);
  assert.match(html, /if update_count >= 5/);
  assert.match(html, /note.title[^\n]*escape/);
  assert.doesNotMatch(html, /cover.date/);
});
