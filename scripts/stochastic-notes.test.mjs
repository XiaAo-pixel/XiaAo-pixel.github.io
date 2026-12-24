import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { sectionURL } from './stochastic-sections.mjs';

const site = new URL('../', import.meta.url);
const read = name => readFile(new URL(name, site), 'utf8');
const files = (await readdir(new URL('notes/stochastic/', site))).filter(n => /^ch\d\d-\d\d\.md$/.test(n)).sort();
const pages = new Map(await Promise.all(files.map(async name =>
  [name.slice(2, -3), await read('notes/stochastic/' + name)])));

test('stochastic notes follow the textbook, with separate introductory and reference pages', () => {
  const chapterEnd = [5, 12, 2];
  for (const [chapter, end] of chapterEnd.entries()) {
    for (let section = 1; section <= end; section++) {
      const id = '0' + chapter + '-' + String(section).padStart(2, '0');
      assert.ok(pages.get(id)?.includes(' · ' + chapter + '.' + section + ' '), id);
    }
  }
  for (const [id, text] of pages) {
    assert.ok(text.includes('permalink: ' + sectionURL(id)), id);
    assert.ok(text.includes('order: "' + id.slice(0, 2) + '"'), id);
    assert.doesNotMatch(text, /第\s*\d+\s*讲|本讲要点速览|\.md\)/, id);
    if (id !== '00-00') assert.doesNotMatch(text, /🎞 来源|📅 2026-/, id);
  }
  assert.match(pages.get('00-00'), /课程记录与作业/);
  assert.match(pages.get('01-13'), /记号总表/);
  assert.match(pages.get('01-14'), /题型与解题模板/);
  assert.match(pages.get('02-00'), /定义 2\.0\.1/);
});

test('material spanning lectures stays together and the exercise class returns to chapter one', () => {
  const order = (id, ...terms) => {
    let index = -1;
    for (const term of terms) {
      index = pages.get(id).indexOf(term, index + 1);
      assert.notEqual(index, -1, id + ' missing or out of order: ' + term);
    }
  };
  order('01-01', '定义 1.1.3', '有限维联合分布', 'C-K 方程');
  order('01-04', '首达时与首入时', '强马氏性的严格表述与证明');
  order('01-07', 'Pólya', '命题 1.7.4', '有限区域中的格林函数', 'Wald 等式');
  order('01-10', '全变差距离', '命题 1.10.1', '命题 1.10.2', 'Cutoff');
  order('01-12', 'P49 第 13 题', 'P78 第 1 题', 'P130 第 9 题');
  order('02-01', '指数分布的构造', '独立增量', '条件均匀性', '复合泊松过程');
  order('02-02', '独立指数闹钟', '嵌入链与等待时间', '引理 2.2.2', 'Yule 过程');
  assert.doesNotMatch(pages.get('02-02'), /P130 第 9 题/);
});

test('old bookmarks and cross-references point to actual topics and exercise anchors', async () => {
  const old = (await readdir(new URL('stochastic/', site))).filter(n => /^ch\d\d-\d\d\.html$/.test(n));
  assert.equal(old.length, 15);
  for (const name of old) {
    const text = await read('stochastic/' + name);
    assert.doesNotMatch(text, /^(kind|order|course):/m);
    const targets = JSON.parse(text.match(/^sections: (.+)$/m)[1]);
    assert.ok(targets.length);
    for (const id of targets) assert.ok(pages.has(id), name + ' -> ' + id);
  }
  for (const text of pages.values()) {
    for (const [, id, hash] of text.matchAll(/\]\(\/stochastic\/sections\/ch(\d\d-\d\d)\.html(?:#([-\w]+))?\)/g)) {
      assert.ok(pages.has(id), id);
      if (hash) assert.ok(pages.get(id).includes('{: #' + hash + '}'), hash);
    }
  }
});
