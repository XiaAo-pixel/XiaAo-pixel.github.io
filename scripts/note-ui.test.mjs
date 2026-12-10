import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = async (name) => (await fs.readFile(path.join(root, name), 'utf8')).replace(/^\uFEFF/, '');
const [layout, css, script, readme] = await Promise.all([
  read('_layouts/note.html'),
  read('style.css'),
  read('assets/note.js'),
  read('README.md')
]);

test('note layout provides searchable chapter tree, outline and mobile drawers', () => {
  assert.match(layout, /id="note-sidebar"/);
  assert.match(layout, /class="[^"]*book-search/);
  assert.match(layout, /id="book-search"/);
  assert.match(layout, /class="chapter-group"/);
  assert.match(layout, /class="book-section/);
  assert.match(layout, /id="page-outline"/);
  assert.match(layout, /data-drawer-open="toc"/);
  assert.match(layout, /data-drawer-open="outline"/);
  assert.match(layout, /data-drawer-close/);
  assert.match(layout, /data-focus-toggle/);
  assert.match(layout, /src="\/assets\/note.js"/);
  assert.doesNotMatch(layout, /outline\.js/);
  assert.match(layout, /classList\.add\('js'\)/);
});

test('note script is valid JavaScript and ships the expected enhancements', () => {
  assert.doesNotThrow(() => new vm.Script(script, { filename: 'assets/note.js' }));
  for (const feature of [
    'chapter-group', 'book-search', 'outline-link', 'proof-toggle',
    'resume-chip', 'note-focus', 'note-drawer-', 'reading-progress'
  ]) {
    assert.ok(script.includes(feature), feature);
  }
  assert.match(script, /localStorage/);
  assert.match(script, /matchMedia/);
  assert.match(script, /classList\.add\('note-js'\)/);
});

test('note styles cover three columns, drawers, folding, focus and print', () => {
  assert.match(css, /@media \(min-width: 1280px\)/);
  assert.match(css, /--note-outline-w/);
  assert.match(css, /@media \(max-width: 1279px\)/);
  assert.match(css, /@media \(max-width: 900px\)/);
  assert.match(css, /\.note-mobilebar/);
  assert.match(css, /\.proof-hidden/);
  assert.match(css, /\.resume-chip/);
  assert.match(css, /body\.note-focus/);
  assert.match(css, /@media print/);
  assert.match(css, /html:not\(\.js\)/);
  assert.match(css, /html\.js:not\(\.note-js\)/);
});

test('documentation points at the current note script', () => {
  assert.match(readme, /note\.js/);
  assert.doesNotMatch(readme, /outline\.js/);
});
