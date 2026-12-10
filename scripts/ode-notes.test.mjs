import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeOdeMath } from './normalize-ode-math.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = async (name) => (await fs.readFile(path.join(root, name), 'utf8')).replace(/^\uFEFF/, '');
const sourceDir = 'notes/ode/_source';
const sourceNames = (await fs.readdir(path.join(root, sourceDir))).filter(n => n.endsWith('.md')).sort();
const sources = await Promise.all(sourceNames.map(n => read(`${sourceDir}/${n}`)));
const manifest = JSON.parse(await read('notes/ode/.sections.json'));
const pairs = (s) => [...s.matchAll(/\$\$([\s\S]*?)\$\$/g)];

test('protect inline TeX, pipes, derivatives and matrices from Markdown', () => {
  const input = String.raw`值 $|y'|+\|z\|$，集合 $\{a_1\}$，矩阵 $\begin{pmatrix}1&0\\0&1\end{pmatrix}$。`;
  const out = normalizeOdeMath(input);
  assert.ok(out.includes(String.raw`$$\vert y'\vert +\Vert z\Vert $$`));
  assert.ok(out.includes(String.raw`$$\{a_1\}$$`));
  assert.ok(out.includes(String.raw`1&0\\0&1`));
  assert.equal(normalizeOdeMath(out), out);
  assert.equal(normalizeOdeMath('$$\n|x|\n$$'), '$$\n\\vert x\\vert\n$$');
});

test('display math gains quote-preserving blank lines, prose stays untouched', () => {
  const input = '> 证明\n> $$\n> x=1\n> $$\n> 所以成立。\n\nA | B';
  assert.equal(normalizeOdeMath(input), '> 证明\n>\n> $$\n> x=1\n> $$\n>\n> 所以成立。\n\nA | B');
});

test('all five canonical chapters keep numbered sections and Chinese terminology', () => {
  assert.equal(sources.length, 5);
  assert.deepEqual(sources.map(s => (s.match(/^## /gm) || []).length), [2, 6, 4, 2, 4]);
  for (const s of sources) {
    assert.match(s, /^title: "第[1-5]章/m);
    const prose = s.replace(/\$\$[\s\S]*?\$\$/g, '');
    assert.doesNotMatch(prose, /^\s*>?\s*\*\*(?:Def\.|Thm\.|Pf\.|Proof|Remark|Ex\.)/m);
    assert.match(prose, /[\u4e00-\u9fff]（[A-Za-z]/);
  }
  assert.match(sources[0], /通解（general solution）/);
});

test('canonical and generated math stays kramdown-safe and balanced', async () => {
  const pages = await Promise.all(manifest.map(p => read(`notes/ode/${p.file}`)));
  for (const s of [...sources, ...pages]) {
    assert.equal(normalizeOdeMath(s), s.replace(/\r\n/g, '\n'));
    const math = pairs(s);
    assert.ok(math.length > 0);
    assert.doesNotMatch(s.replace(/\$\$[\s\S]*?\$\$/g, ''), /(?<!\\)\$/);
    for (const [, tex] of math) {
      assert.doesNotMatch(tex, /\|/);
      const stack = [];
      for (const m of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
        if (m[1] === 'begin') stack.push(m[2]);
        else assert.equal(stack.pop(), m[2], `unbalanced ${m[0]}`);
      }
      assert.deepEqual(stack, []);
    }
  }
});

test('18 original public section URLs and all 19 illustrations remain valid', async () => {
  const expected = [2, 6, 4, 2, 4].flatMap((n, i) => Array.from({length:n}, (_, j) =>
    `/ode/ch${String(i + 1).padStart(2, '0')}-${String(j + 1).padStart(2, '0')}.html`));
  assert.deepEqual(manifest.map(p => p.permalink), expected);
  let images = 0;
  for (const p of manifest) {
    const text = await read(`notes/ode/${p.file}`);
    assert.ok(text.includes(p.permalink));
    assert.match(p.title, /[\u4e00-\u9fff]/);
    for (const m of text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      images += 1;
      assert.doesNotMatch(m[1], /\$/);
      const relative = path.posix.join(path.posix.dirname(p.permalink), m[2]).replace(/^\//, '');
      assert.ok((await fs.stat(path.join(root, relative))).isFile(), relative);
    }
  }
  assert.equal(images, 19);
});

test('cover clearly distinguishes Chinese web notes from the original English PDF', async () => {
  const cover = await read('ode/index.html');
  assert.match(cover, /网页中文整理版/);
  assert.match(cover, /英文 PDF/);
  assert.match(cover, /尚未同步网页的中文译文与校订/);
});
