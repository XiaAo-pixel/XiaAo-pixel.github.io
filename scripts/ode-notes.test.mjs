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

test('eponyms retain original names in both source and generated notes', async () => {
  const pages = await Promise.all(manifest.map(p => read(`notes/ode/${p.file}`)));
  const corpus = [...sources, ...pages].join('\n');
  const transliteratedNames = /格朗沃尔|阿尔泽拉|阿斯科利|皮卡|林德勒夫|佩亚诺|奥斯古德|柯西|利普希茨|巴拿赫|佐恩|刘维尔|斯图姆|弗洛凯|弗罗贝尼乌斯|伯努利|里卡蒂|克莱罗|米勒|欧拉|朗斯基|达朗贝尔|约当|克拉默|傅里叶|泰勒|埃尔米特|勒让德|贝塞尔|诺伊曼|阿贝尔|罗尔|狄利克雷|罗宾|希尔伯特|普吕弗|庞加莱|布劳威尔|雅可比/;
  assert.equal(corpus.match(transliteratedNames)?.[0], undefined, 'unexpected transliterated name');
  for (const label of ['Gronwall 不等式', 'Arzelà–Ascoli 引理', 'Picard–Lindelöf 定理',
    'Peano 定理', 'Cauchy 解析解定理', 'Frobenius 定理', 'Sturm 比较定理', 'Cauchy–Schwarz 不等式']) {
    assert.ok(sources.some(s => s.includes(label)), label);
    assert.ok(pages.some(s => s.includes(label)), label);
  }
  assert.doesNotMatch(corpus, /([A-Za-zÀ-ž]+(?:–[A-Za-zÀ-ž]+)*)（\1）/);
  // Gamma is a Greek letter rather than a person's name.
  assert.ok(corpus.includes('伽马函数（Gamma function）'));
  assert.match(await read('ode/index.html'), /人名保留原文/);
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
