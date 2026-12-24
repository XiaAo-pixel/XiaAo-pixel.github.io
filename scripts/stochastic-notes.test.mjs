import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { sectionURL, supplementIds } from './stochastic-sections.mjs';

const site = new URL('../', import.meta.url);
const read = async name => (await readFile(new URL(name, site), 'utf8')).replaceAll('\r\n', '\n');
const files = (await readdir(new URL('notes/stochastic/', site))).filter(n => /^ch\d\d-\d\d\.md$/.test(n)).sort();
const pages = new Map(await Promise.all(files.map(async name =>
  [name.slice(2, -3), await read('notes/stochastic/' + name)])));

test('stochastic notes follow the textbook, with separate introductory and reference pages', () => {
  const chapterEnd = [5, 12, 5, 7];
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
  order('02-02', '独立指数闹钟', '嵌入链与等待时间', '引理 2.2.2', 'Yule 过程',
    '单窗口与多窗口排队', '接触过程', '非爆炸判据小结', '转移概率与转移速率', 'Kolmogorov 方程', '要点回顾');
  assert.doesNotMatch(pages.get('02-02'), /P130 第 9 题|尚未收录|只提了一下|供预习/);
  order('02-03', '嵌入链的访问时刻', '常返性与非爆炸', '格林函数与总停留时间');
  order('02-04', '回返周期', '由一个周期构造不变测度', '平衡方程与嵌入链', '回到单窗口排队');
  order('02-05', '逆过程的速率矩阵', '把一条轨道倒过来', '可逆分布与细致平衡');
  order('03-02', '逐次二分与线性插值', '折线的一致收敛');
  order('03-04', '首达时', '最大值', '处处不可微', '零点集没有孤立点');
  order('03-07', 'Itô 积分', '等距性', '随机微分与 Itô 公式', '几何布朗运动');
});

test('the handwritten continuation keeps each heading and includes its local diagrams', async () => {
  const sources = (await readdir(new URL('notes/stochastic/_supplement/', site))).filter(n => n.endsWith('.md'));
  assert.deepEqual(sources.sort(), supplementIds.map(id => 'ch' + id + '.md'));
  for (const id of supplementIds) {
    const raw = await read('notes/stochastic/_supplement/ch' + id + '.md');
    const page = pages.get(id);
    const headings = [...raw.matchAll(/^## (.+)$/gm)];
    assert.ok(headings.length, id);
    for (const [, title] of headings) {
      assert.equal(page.split('\n### ' + title.trim() + '\n').length, 2, id + ' ' + title);
    }
    for (const [, alt, src] of raw.matchAll(/!\[([^\]]*)\]\((\/stochastic\/fig\/[^)]+)\)/g)) {
      assert.ok(alt.trim() && page.includes(src), id);
      assert.match(await read(src.slice(1)), /<svg\b/);
    }
  }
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
