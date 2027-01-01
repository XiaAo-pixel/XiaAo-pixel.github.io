import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const site = new URL('../', import.meta.url);
const sections = [];
for (const course of ['complexanalysis', 'ode', 'optimization', 'realanalysis', 'statistics', 'stochastic']) {
  const dir = new URL('notes/' + course + '/', site);
  const names = (await readdir(dir)).filter(name => /^ch\d+-\d+\.md$/.test(name));
  assert.ok(names.length, course);
  for (const name of names) {
    const raw = (await readFile(new URL(name, dir), 'utf8')).replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
    const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    // Mathematica 与 Mermaid 内容不参与 MathJax 排版。
    const text = body.replace(/```[\s\S]*?```|`[^`\n]+`/g, '');
    sections.push({ course, page: course + '/' + name, front, text });
  }
}

test('section math stays inside intact delimiters before kramdown runs', () => {
  for (const { page, front, text } of sections) {
    assert.doesNotMatch(front, /^title:.*\$/m, page);
    const prose = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => {
      if (!tex.includes('\n')) assert.doesNotMatch(tex, /(?<!\\)\|/, page + ' inline pipe splits a table');
      assert.doesNotMatch(tex, /\\text\{[^{}]*\\text(?:bf|it)?\{/, page + ' nested text command');
      assert.doesNotMatch(tex, /(?<!\\)\\[ \t]*$/m, page + ' dangling backslash');
      const stack = [];
      for (const [, kind, env] of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
        if (kind === 'begin') stack.push(env);
        else assert.equal(stack.pop(), env, page);
      }
      assert.deepEqual(stack, [], page);
      return 'M';
    });
    assert.doesNotMatch(prose, /[$\\]/, page + ' unprotected math');
  }
});

test('standalone math is separated from Markdown lists, quotes and paragraphs', () => {
  for (const { page, text } of sections) {
    const lines = text.split('\n');
    let display = false;
    lines.forEach((line, i) => {
      if (!/^[ \t>]*\$\$\s*$/.test(line)) return;
      const neighbor = lines[display ? i + 1 : i - 1] || '';
      assert.match(neighbor, /^[ \t>]*$/, page + ' near ' + line + ' and ' + neighbor.slice(0, 40));
      display = !display;
    });
    assert.equal(display, false, page);
  }
});

test('note tables keep their columns and local illustrations resolve at the published URL', async () => {
  const figures = new Set();
  for (const { course, page, text } of sections) {
    const prose = text.replace(/\$\$[\s\S]*?\$\$/g, 'M');
    let columns;
    for (const line of prose.split('\n')) {
      if (!/^[ \t>]*\|/.test(line)) {
        columns = undefined;
        continue;
      }
      const separators = line.match(/(?<!\\)\|/g).length;
      columns ??= separators;
      assert.equal(separators, columns, page + ' ' + line.slice(0, 50));
    }
    for (const [, alt, src] of prose.matchAll(/!\[([^\]\n]*)\]\((fig\/[^)]+)\)/g)) {
      assert.ok(alt.trim(), page + ' ' + src);
      const path = course + '/' + src;
      const data = await readFile(new URL(path, site));
      assert.ok(data.length, path);
      figures.add(path);
    }
  }
  const statistics = [...figures].filter(path => path.startsWith('statistics/fig/'));
  assert.equal(statistics.length, 40);
  assert.ok(statistics.includes('statistics/fig/lecture-09-05.png'));
});

test('the page outline is built before MathJax scans the document', async () => {
  const layout = await readFile(new URL('_layouts/note.html', site), 'utf8');
  assert.match(layout, /<script defer src="\/assets\/note\.js"><\/script>[\s\S]*?<script defer src="[^"]+tex-mml-chtml\.js"/);
});
