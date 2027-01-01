import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = async name => (await readFile(new URL(name, root), 'utf8')).replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
const pad = n => String(n).padStart(2, '0');
const base = 'notes/statistics/';
const sources = (await readdir(new URL(base + '_source/', root))).filter(f => f.endsWith('.md')).sort();
const files = (await readdir(new URL(base, root))).filter(f => /^ch\d+-\d+\.md$/.test(f)).sort();
const pages = new Map(await Promise.all(files.map(async file =>
  [file.replace('.md', '.html'), await read(base + file)])));
const all = [...pages.values()].join('\n');

test('each statistics section is built from the matching lecture source', async () => {
  assert.equal(sources.length, 10);
  const expected = [];
  for (const [i, file] of sources.entries()) {
    const lecture = pad(i + 1);
    const sections = (await read(base + '_source/' + file)).split(/^## /m).slice(1);
    assert.ok(file.startsWith(lecture + '_'));
    for (const [j, section] of sections.entries()) {
      const key = 'ch' + lecture + '-' + pad(j + 1) + '.html';
      expected.push(key);
      const page = pages.get(key);
      assert.ok(page?.includes('permalink: /statistics/' + key + '\n'), key);
      assert.ok(page.includes('order: "' + lecture + '"'), key);
      assert.equal(page.slice(page.indexOf('\n### ') + 5).trim(), section.trim(), key);
    }
  }
  assert.deepEqual([...pages.keys()], expected);
});

test('statistics navigation, cards and exercise references point to existing sections and unique anchors', async () => {
  const anchors = new Set();
  for (const page of pages.values()) {
    for (const [, id] of page.matchAll(/\bid="([^"]+)"/g)) {
      assert.ok(!anchors.has(id), 'duplicate anchor ' + id);
      anchors.add(id);
    }
  }
  const links = all + '\n' + await read('statistics/index.html');
  for (const [, file, id] of links.matchAll(/\/statistics\/(ch\d+-\d+\.html)(?:#([\w-]+))?/g)) {
    assert.ok(pages.has(file), file);
    if (id) assert.ok(pages.get(file).includes('id="' + id + '"'), file + '#' + id);
  }
  const cards = [...anchors].filter(id => /^c\d+$/.test(id));
  assert.equal(cards.length, 172);
  const guides = [...pages].filter(([file]) => file.endsWith('-01.html')).map(([, md]) => md).join('\n');
  for (const id of cards) assert.ok(guides.includes('#' + id + ')'), id);
  assert.equal([...anchors].filter(id => /^hw\d+q\d+$/.test(id)).length, 24);
  assert.equal(all.match(/<details class="answer"/g).length, 24);
  const labs = [...all.matchAll(/data-lab="([^"]+)"/g)].map(m => m[1]);
  assert.equal(labs.length, 21);
  const script = await read('statistics/labs.js');
  for (const id of labs) {
    assert.ok(anchors.has(id) && anchors.has('lab-' + id), id);
    assert.ok(script.includes("case '" + id + "'"), id);
  }
});

test('slide ranges cover every lecture and PDF links use physical pages from the correct handout', async () => {
  const slides = [23, 75, 105, 78, 36, 44, 37, 45, 59, 78];
  const pdfLengths = [0, 43, 53, 49, 34, 42, 35, 34, 37, 44];
  for (const [i, total] of slides.entries()) {
    const lecture = pad(i + 1);
    const text = [...pages].filter(([key]) => key.startsWith('ch' + lecture + '-')).map(([, md]) => md).join('\n');
    const covered = new Set();
    for (const [, start, end] of text.matchAll(/<(?:p|h3) id="L\d+-(?:m)?\d+"[^>]*>[^<]*?P(\d+)(?:–(\d+))?/g)) {
      for (let p = +start; p <= +(end || start); p++) covered.add(p);
    }
    assert.deepEqual(covered, new Set(Array.from({ length: total }, (_, p) => p + 1)), lecture);
    const links = [...text.matchAll(/\/statistics\/pdf\/lecture-(\d+)\.pdf#page=(\d+)/g)];
    assert.equal(links.length > 0, i > 0, lecture);
    if (!links.length) continue;
    const pdf = await readFile(new URL('statistics/pdf/lecture-' + lecture + '.pdf', root));
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    for (const [, file, page] of links) {
      assert.equal(file, lecture);
      assert.ok(+page > 0 && +page <= pdfLengths[i], file + ': ' + page);
    }
  }
});
