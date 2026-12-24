/**
 * 从原始课堂 Markdown 汇编教材小节。分节和要点归属见 stochastic-sections.mjs。
 * 原稿只读，输出 notes/stochastic/chNN-NN.md 及本地 .sections.json。
 * 用法：node scripts/build-stochastic-notes.mjs [--src <dir>] [--board remove|text] [--check]
 */
import { assembleSections, supplementIds } from './stochastic-sections.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
function argVal(name, def) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
}
const SRC = argVal('--src', 'G:/2.数学/概率/2.应用随机过程/markdown笔记');
const BOARD = argVal('--board', 'remove'); // remove | text
const CHECK = args.includes('--check');
const OUT = path.join(ROOT, 'notes', 'stochastic');
const UPLOAD_DATE = '2026-11-23';
const SUPPLEMENT_DATE = '2026-12-24';

function listSources() {
  return fs.readdirSync(SRC).filter((f) => f.toLowerCase().endsWith('.md'));
}
function keyOf(file) {
  if (/^期中复习/.test(file)) return 'review';
  const m = file.match(/^(\d{2})_/);
  return m ? m[1] : null;
}

// ---- 文本处理工具 ----

// 保护围栏代码块（```mermaid 等），返回占位文本与还原表
function protectFences(text) {
  const fences = [];
  const out = text.replace(/```[\s\S]*?```/g, (block) => {
    fences.push(block);
    return `\u0000FENCE${fences.length - 1}\u0000`;
  });
  return { out, fences };
}
function restoreFences(text, fences) {
  return text.replace(/\u0000FENCE(\d+)\u0000/g, (_m, i) => fences[Number(i)]);
}

// 行内 $...$ → $$...$$；已有 $$...$$（行间/行内）原样保留。
// 做法：按 $$ 切分，偶数段是数学之外文本，只在这些段里配对单 $。
function convertInlineMath(text) {
  const parts = text.split('$$');
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i].replace(/\$([^$\n]+?)\$/g, (_m, inner) => `$$${inner}$$`);
  }
  return parts.join('$$');
}

// kramdown 先识别表格，再解析行内数学；裸竖线会把整句拆成多列。
// 只改公式里的竖线，保留表格列分隔符、Mermaid 等。A|_D 仍是单竖线，\| 是范数。
function protectMathBars(text) {
  return text.replace(/\$\$[\s\S]*?\$\$/g, (formula) =>
    formula.replace(/\\?\|/g, (bar, i) => {
      const name = bar === '\\|' ? '\\Vert' : '\\vert';
      return name + (/[a-zA-Z]/.test(formula.charAt(i + bar.length)) ? ' ' : '');
    }));
}

// 独占一行的 $$ 仍须与相邻段落隔开，引用里的空行沿用 >，列表缩进保持不动。
function separateDisplayMath(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  let inDisplay = false;
  const nonBlank = (line) => line && !/^\s*>?\s*$/.test(line);
  for (const [i, line] of lines.entries()) {
    if (!/^\s*(?:>\s*)?\$\$\s*$/.test(line)) {
      out.push(line);
      continue;
    }
    const gap = line.includes('>') ? '>' : '';
    if (!inDisplay && nonBlank(out.at(-1))) out.push(gap);
    out.push(line);
    if (inDisplay && nonBlank(lines[i + 1])) out.push(gap);
    inDisplay = !inDisplay;
  }
  if (inDisplay) throw new Error('检测到未配对的独立 $$，请检查源文件');
  return out.join(text.includes('\r\n') ? '\r\n' : '\n');
}

// 标题整体下移一级（## → ### …），h1 已先行移除。围栏已被占位，不会误伤。
function demoteHeaders(text) {
  return text.replace(/^(#{2,5})(\s)/gm, (_m, hashes, sp) => `#${hashes}${sp}`);
}

// 移除源 h1（第一行 # ...）
function stripH1(text) {
  return text.replace(/^#\s+.*\r?\n/, '');
}

// 折叠块处理：板书块按 BOARD 移除或转纯文本；其它块保留并加 markdown="1"
function handleDetails(text) {
  return text.replace(/<details>([\s\S]*?)<\/details>/g, (block, inner) => {
    const isBoard = /本讲板书/.test(inner);
    if (isBoard) {
      if (BOARD === 'text') {
        const plain = inner.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
        return `<details markdown="1">${plain}</details>`;
      }
      return '\u0000REMOVE\u0000'; // 标记删除，稍后连同前置 --- 一起清掉
    }
    return `<details markdown="1">${inner}</details>`;
  });
}
function cleanRemoved(text) {
  // 删除被标记的板书块，以及紧挨其前的分隔线 --- 与多余空行
  let out = text.replace(/(?:\n-{3,}[ \t]*)?\n*\u0000REMOVE\u0000\n*/g, '\n');
  return out;
}

function convertPage(body) {
  const { out, fences } = protectFences(body);
  const markdown = demoteHeaders(convertInlineMath(out));
  const text = separateDisplayMath(protectMathBars(markdown));
  const delimiters = text.split('$$');
  if (delimiters.length % 2 === 0 || delimiters.some((part, i) => i % 2 === 0 && part.includes('$'))) {
    throw new Error('存在未配对的数学定界符');
  }
  if (/\]\([^)\n]+\.md\)/.test(text)) throw new Error('存在未迁移的讲义链接');
  return restoreFences(text, fences).trimEnd() + '\n';
}
function yamlQuote(s) {
  return `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function build() {
  const files = new Map();
  const sources = new Map();
  for (const file of listSources().sort()) {
    const key = keyOf(file);
    if (!key) continue;
    if (files.has(key)) throw new Error('重复的原稿编号：' + key);
    const raw = fs.readFileSync(path.join(SRC, file), 'utf8')
      .replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    files.set(key, file);
    sources.set(key, cleanRemoved(handleDetails(stripH1(raw))));
  }
  if (!files.has('00') || !files.has('review') || files.size < 15) {
    throw new Error('原稿不完整，请检查 --src 目录。未写入任何页面。');
  }

  // 手稿的校订稿留在仓库中，重新汇编时无需访问扫描件或再次运行 OCR。
  const supplements = new Map();
  for (const id of supplementIds) {
    const file = '_supplement/ch' + id + '.md';
    const body = fs.readFileSync(path.join(OUT, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    files.set('ch' + id, file);
    supplements.set(id, body);
  }

  // 全部通过校验后才写入，防止缺失原稿导致旧页被部分覆盖。
  const pages = assembleSections(sources, supplements).map(page => {
    const { id, order, seq, label, chapter, permalink } = page;
    const body = convertPage(page.text);
    const title = chapter + ' · ' + label;
    const src = page.sources.map(key => files.get(key));
    const meta = {
      file: 'ch' + id + '.md', src: src[0], sources: src, order,
      section: Number(seq), title, permalink,
    };
    const content = [
      '---', 'layout: note', 'kind: note',
      'title: ' + yamlQuote(title),
      'course: stochastic', 'order: ' + yamlQuote(order),
      'chapter: ' + yamlQuote(chapter), 'date: ' + (supplements.has(id) ? SUPPLEMENT_DATE : UPLOAD_DATE),
      'permalink: ' + permalink,
      ...(body.includes('```mermaid') ? ['mermaid: true'] : []),
      '---', '', body,
    ].join('\n');
    return { meta, content };
  });

  for (const { meta } of pages) console.log(meta.file + '  ' + meta.title);
  if (!CHECK) {
    fs.mkdirSync(OUT, { recursive: true });
    for (const { meta, content } of pages) {
      fs.writeFileSync(path.join(OUT, meta.file), content, 'utf8');
    }
    const manifest = pages.map(page => page.meta);
    fs.writeFileSync(path.join(OUT, '.sections.json'), JSON.stringify(manifest, null, 4) + '\n', 'utf8');
  }
  console.log('共 ' + pages.length + ' 页。' + (CHECK ? '（检查模式）' : ''));
}

build();
