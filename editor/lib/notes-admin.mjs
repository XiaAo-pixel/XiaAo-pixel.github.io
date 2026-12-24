/**
 * 笔记源文件管理：章节 / 小节的增删改。
 *
 * 站点约定：
 *   notes/<课程>/_source/xxx.md  — 唯一需要维护的 Markdown
 *   notes/<课程>/chNN-MM.md      — split-notes.ps1 生成的小节页
 * 在隔离目录里切分源文件的副本，检查成功再写回源文件和生成页。
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { splitFrontmatter } from './html.mjs';
import { invalidateNotesCache, isSectionFile, sectionEntries } from './notes.mjs';
import { assertSafePath, backupFile, writeBinaryFile, writeTextFile } from './store.mjs';
import { setCoverPrefixDate, setPageFooterDate, setSourceFileDate, todayIso } from './dates.mjs';

let sourceCache = null;
let sourceCacheAt = 0;
let sourceCacheRoot = null;
const execFileAsync = promisify(execFile);

function sha1(text) {
  return crypto.createHash('sha1').update(text, 'utf8').digest('hex');
}

function validCourse(course) {
  return /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(String(course || ''));
}

function validateDate(value) {
  const text = String(value || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(Date.parse(text)) ||
      new Date(text).toISOString().slice(0, 10) !== text) {
    throw new Error('日期格式应为 YYYY-MM-DD');
  }
  return text;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

// 与 split-notes.ps1 相同，旧文件名中的「第N章」优先于 order。
function chapterOrder(file, data) {
  return /^第(\d+)章/.exec(file)?.[1] || String(data.order ?? '').trim();
}

function sourceDir(root, course) {
  if (!validCourse(course)) throw new Error('课程代号不合法');
  return path.join(root, 'notes', course, '_source');
}

function chapterPath(root, course, file) {
  const dir = sourceDir(root, course);
  const name = String(file || '');
  if (!name || /[\\/:*?"<>|\u0000-\u001f]/.test(name) || name.startsWith('.') || !/\.md$/i.test(name) ||
      /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])\./i.test(name) || isSectionFile(name)) {
    throw new Error('笔记文件名不合法');
  }
  const abs = path.resolve(dir, name);
  if (!abs.startsWith(path.resolve(dir) + path.sep)) throw new Error('笔记路径越界');
  return abs;
}

function trimText(value, max = 1000) {
  return String(value ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
}

function inlineTitle(value, max = 200) {
  return trimText(value, max).replace(/\s*\n+\s*/g, ' ');
}

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function courseTitle(root, course) {
  try {
    const file = path.join(root, course, 'index.html');
    await assertSafePath(root, file);
    const raw = await fs.readFile(file, 'utf8');
    const { data } = splitFrontmatter(raw);
    return String(data.title || '').trim() || course;
  } catch {
    return course;
  }
}

/**
 * 解析源文件中的 h2 小节。和 split-notes.ps1 一样用行首 `## ` 判断，
 * 不做代码围栏识别，保证管理器和真实切分结果一致。
 */
export function parseSections(raw) {
  const text = String(raw ?? '');
  const { prefix, body } = splitFrontmatter(text);
  const base = prefix.length;
  const lineStarts = [0];
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '\n') lineStarts.push(i + 1);
  }
  const lineAt = (offset) => {
    let lo = 0;
    let hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (lineStarts[mid] <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  const matches = [];
  const re = /^##[ \t]+(.*)$/gm;
  let m;
  while ((m = re.exec(body))) {
    const start = base + m.index;
    matches.push({
      index: matches.length,
      title: m[1].trim(),
      line: lineAt(m.index),
      start,
      end: null,
    });
  }
  for (let i = 0; i < matches.length; i++) {
    matches[i].end = i + 1 < matches.length ? matches[i + 1].start : base + body.length;
  }
  return matches;
}

async function readChapterFile(root, course, file) {
  const abs = chapterPath(root, course, file);
  await assertSafePath(root, abs);
  const raw = await fs.readFile(abs, 'utf8');
  const { prefix, body, data, frontmatter } = splitFrontmatter(raw);
  const sections = parseSections(raw);
  return {
    course,
    file,
    filePath: abs,
    raw,
    prefix,
    body,
    data: {
      title: String(data.title || '').trim(),
      order: chapterOrder(file, data),
      date: String(data.date || '').trim(),
      course: String(data.course || '').trim(),
    },
    hash: sha1(raw),
    sections: sections.map((s) => ({
      index: s.index,
      title: s.title,
      line: s.line,
      start: s.start,
      end: s.end,
    })),
    sectionCount: sections.length,
    hasFrontmatter: Boolean(frontmatter),
  };
}

async function readCourseSources(root, course) {
  const dir = sourceDir(root, course);
  let files = [];
  try {
    files = (await fs.readdir(dir, { withFileTypes: true }))
      .filter((f) => f.isFile() && /\.md$/i.test(f.name) && !f.name.startsWith('.') && !isSectionFile(f.name))
      .map((f) => f.name).sort();
  } catch {
    files = [];
  }
  const chapters = [];
  for (const file of files) {
    try {
      const abs = path.join(dir, file);
      const raw = await fs.readFile(abs, 'utf8');
      const { data } = splitFrontmatter(raw);
      const sections = parseSections(raw);
      const orderText = chapterOrder(file, data);
      const orderNum = Number.parseInt(orderText, 10);
      const nameNum = Number.parseInt((/^(\d+)/.exec(file) || [])[1], 10);
      chapters.push({
        file,
        title: String(data.title || '').trim() || file.replace(/\.md$/i, ''),
        order: Number.isFinite(orderNum) ? orderNum : (Number.isFinite(nameNum) ? nameNum : 999),
        orderText,
        date: String(data.date || '').trim(),
        sectionCount: sections.length,
        sectionTitles: sections.map((s) => s.title),
      });
    } catch {
      // 单个文件坏掉不影响其它章节
    }
  }
  chapters.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file, 'en'));
  return chapters;
}

/** 供状态栏和笔记弹窗使用 */
export async function listSourceCourses(root, { fresh = false } = {}) {
  const now = Date.now();
  if (!fresh && sourceCache && sourceCacheRoot === root && now - sourceCacheAt < 1600) return sourceCache;
  let dirs = [];
  try {
    await assertSafePath(root, path.join(root, 'notes'));
    const entries = await fs.readdir(path.join(root, 'notes'), { withFileTypes: true });
    dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name)
      .filter((name) => validCourse(name) && !name.startsWith('_'))
      .sort();
  } catch {
    dirs = [];
  }
  const courses = [];
  for (const course of dirs) {
    // 删除最后一章后仍保留入口。由独立脚本生成、没有 _source 的课程不在这里编辑。
    const dir = sourceDir(root, course);
    if (!(await fs.lstat(dir).catch(() => null))?.isDirectory()) continue;
    const chapters = await readCourseSources(root, course);
    const title = await courseTitle(root, course);
    const nextOrder = chapters.reduce((max, c) => Math.max(max, Number.isFinite(c.order) ? c.order : 0), 0) + 1;
    courses.push({ course, title, chapters, nextOrder });
  }
  const result = { courses };
  sourceCache = result;
  sourceCacheAt = now;
  sourceCacheRoot = root;
  return result;
}

export async function getCourse(root, course, { fresh = false } = {}) {
  const { courses } = await listSourceCourses(root, { fresh });
  const found = courses.find((c) => c.course === course);
  if (!found) throw new Error('课程不存在或还没有笔记源文件');
  return found;
}

export async function readChapter(root, course, file) {
  return readChapterFile(root, course, file);
}

function conflict() {
  return Object.assign(new Error('笔记文件已被其它程序修改，请重新载入'), { status: 409, conflict: true });
}

// 切分脚本还支持旧项目直接放在课程目录中的源文件。读取失败时必须中止，
// 不能把不可读的源文件当作已删除，进而清理它的生成页。
async function snapshotSources(root, course) {
  const dir = sourceDir(root, course);
  await assertSafePath(root, dir);
  const sources = new Map();
  for (const folder of [dir, path.dirname(dir)]) {
    if (folder === dir && !(await exists(dir))) continue;
    for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      const name = entry.name;
      if (!/\.md$/i.test(name) || isSectionFile(name) || name.startsWith('.')) continue;
      if (!entry.isFile() || sources.has(name)) throw new Error(`笔记源文件不合法或重名：${name}`);
      sources.set(name, await fs.readFile(path.join(folder, name), 'utf8'));
    }
  }
  return sources;
}

async function generate(root, course, sources) {
  const script = path.join(root, 'split-notes.ps1');
  await assertSafePath(root, script);
  if (!(await exists(script))) throw new Error('找不到 split-notes.ps1');
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'homepage-notes-'));
  try {
    // 不将旧清单传给脚本。脚本只读写临时副本，失败或超时不会留下半套生成页。
    const dir = sourceDir(temp, course);
    await fs.mkdir(dir, { recursive: true });
    await fs.copyFile(script, path.join(temp, 'split-notes.ps1'));
    for (const [name, raw] of sources) await fs.writeFile(path.join(dir, name), raw);

    const exe = process.platform === 'win32' ? 'powershell.exe' : 'pwsh';
    const command = `[Console]::OutputEncoding = [Text.Encoding]::UTF8; & ./split-notes.ps1 -Course '${course}'`;
    let stdout;
    try {
      ({ stdout } = await execFileAsync(exe, ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', command],
        { cwd: temp, windowsHide: true, timeout: 120000 }));
    } catch (error) {
      const reason = error.killed ? '超过 120 秒' : (error.stderr || error.message).trim().slice(-1500);
      throw new Error(`切分失败，源文件未修改。${reason}`);
    }

    const outputDir = path.dirname(dir);
    const manifest = sectionEntries(await fs.readFile(path.join(outputDir, '.sections.json'), 'utf8'));
    const files = new Map();
    const counts = new Map();
    for (const entry of manifest) {
      if (!isSectionFile(entry?.file) || !sources.has(entry.src)) throw new Error('切分脚本生成的小节清单不正确');
      if (files.has(entry.file)) throw new Error(`小节编号重复（${entry.file}），请检查标题中的编号`);
      if (!counts.has(entry.src)) {
        const declared = chapterOrder(entry.src, splitFrontmatter(sources.get(entry.src)).data);
        if (declared && Number(declared) !== Number(entry.order)) {
          throw new Error(`${entry.src} 生成的章号不一致，请检查 order 的格式或是否重号`);
        }
      }
      const file = path.join(outputDir, entry.file);
      await assertSafePath(temp, file);
      files.set(entry.file, await fs.readFile(file));
      counts.set(entry.src, (counts.get(entry.src) || 0) + 1);
    }
    for (const [name, raw] of sources) {
      const expected = Math.max(1, parseSections(raw).length);
      if (counts.get(name) !== expected) throw new Error(`${name} 生成页数与源文件不符，未保存本次修改`);
    }
    // 统一为数组，避免单页课程被索引遗漏。
    files.set('.sections.json', Buffer.from(JSON.stringify(manifest, null, 2) + '\n'));
    return { files, output: stdout.trim().slice(-30000) };
  } finally {
    await fs.rm(temp, { recursive: true, force: true, maxRetries: 3 });
  }
}

// 每个文件独立原子替换；批次中途失败时按逆序恢复已经改动的文件。
async function commitNotes(root, changes, source) {
  const pending = [];
  for (const [file, next] of changes) {
    await assertSafePath(root, file);
    let previous;
    try {
      previous = await fs.readFile(file);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      previous = null;
    }
    if (file === source?.file && previous?.toString('utf8') !== source.previous) throw conflict();
    if (previous === next || (previous && next && previous.equals(next))) continue;
    if (file === source?.file && previous !== null) await backupFile(root, file);
    pending.push({ file, previous, next });
  }
  const applied = [];
  try {
    for (const change of pending) {
      const { file, previous, next } = change;
      // 切分和写回大量生成页期间，用户仍可能在其它应用中修改源文件。
      if (file === source?.file && previous !== null && !(await fs.readFile(file)).equals(previous)) throw conflict();
      if (next === null) await fs.unlink(file);
      else await writeBinaryFile(root, file, next, { exclusive: previous === null });
      applied.push(change);
    }
  } catch (error) {
    const failed = [];
    for (const { file, previous } of applied.reverse()) {
      try {
        if (previous === null) await fs.rm(file, { force: true });
        else await writeBinaryFile(root, file, previous);
      } catch {
        failed.push(path.basename(file));
      }
    }
    if (failed.length) throw new Error(`${error.message}。以下文件未能恢复，请检查备份：${failed.join('、')}`);
    throw error;
  } finally {
    sourceCache = null;
    invalidateNotesCache();
  }
}

async function regenerate(root, course, { change, cleanupOrder } = {}) {
  const started = Date.now();
  const dir = path.dirname(sourceDir(root, course));
  const before = await snapshotSources(root, course);
  const sources = new Map(before);
  if (change) {
    const { file, raw, previous } = change;
    if (sources.get(file) !== previous) throw conflict();
    if (raw === null) sources.delete(file);
    else {
      const order = Number(chapterOrder(file, splitFrontmatter(raw).data));
      for (const [name, source] of sources) {
        if (name !== file && Number(chapterOrder(name, splitFrontmatter(source).data)) === order) {
          throw new Error(`第 ${order} 章已存在，请使用其它章号`);
        }
      }
      sources.set(file, raw);
    }
  }
  if (!sources.size && !change) throw new Error('课程没有可切分的源文件');
  const { files, output } = sources.size ? await generate(root, course, sources) : {
    files: new Map([['.sections.json', null]]), output: '已删除最后一章并清理生成页。',
  };

  // 清单不提交到 Git。只清理本次重建的章节和原章号，绝不按旧清单中的路径删除。
  const changes = new Map();
  const managed = new Set([...files.keys()].filter(isSectionFile).map(name => name.split('-')[0]));
  if (/^\d+$/.test(String(cleanupOrder))) managed.add(`ch${pad2(Number(cleanupOrder))}`);
  for (const name of await fs.readdir(dir)) {
    if (isSectionFile(name) && managed.has(name.split('-')[0]) && !files.has(name)) {
      changes.set(path.join(dir, name), null);
    }
  }
  for (const [name, content] of files) changes.set(path.join(dir, name), content);
  const current = await snapshotSources(root, course);
  if (before.size !== current.size || [...before].some(([name, raw]) => current.get(name) !== raw)) {
    throw conflict();
  }
  let source;
  if (change) {
    source = { file: chapterPath(root, course, change.file), previous: change.previous };
    changes.set(source.file, change.raw === null ? null : Buffer.from(change.raw));
  }
  await commitNotes(root, changes, source);
  return { ok: true, code: 0, duration: Date.now() - started, output };
}

export async function runSplitNotes(root, course, { cleanupOrder } = {}) {
  try {
    return await regenerate(root, course, { cleanupOrder });
  } catch (error) {
    return { ok: false, code: -1, output: error.message };
  }
}

function sourceFileTemplate({ course, order, title, date, sectionTitle, sectionContent }) {
  const escapedTitle = String(title).replace(/"/g, '\\"');
  const section = inlineTitle(sectionTitle, 200) || `${order}.1 新小节`;
  const content = String(sectionContent ?? '').trim() || '待补充。';
  return `---
layout: note
kind: note
title: "${escapedTitle}"
course: ${course}
order: ${order}
date: ${date}
---

# ${title}

## ${section}

${content}
`;
}

async function touchRelatedDates(root, course) {
  const date = todayIso();
  const warnings = [];
  const coverPath = path.join(root, course, 'index.html');
  try {
    await assertSafePath(root, coverPath);
    const raw = await fs.readFile(coverPath, 'utf8');
    const { prefix, body, data } = splitFrontmatter(raw);
    const current = String(data.date || '').slice(0, 10);
    if (prefix && current !== date) {
      await writeTextFile(root, coverPath, setCoverPrefixDate(prefix, date) + body);
    }
  } catch (error) {
    warnings.push(`封面日期未更新：${error.message}`);
  }
  const indexPath = path.join(root, 'index.html');
  try {
    await assertSafePath(root, indexPath);
    const raw = await fs.readFile(indexPath, 'utf8');
    const { prefix, body } = splitFrontmatter(raw);
    const next = prefix + setPageFooterDate(body, date);
    if (next !== raw) await writeTextFile(root, indexPath, next);
  } catch (error) {
    warnings.push(`首页日期未更新：${error.message}`);
  }
  invalidateNotesCache();
  return warnings;
}

function mergeDateWarnings(split, warnings) {
  if (!warnings?.length) return split;
  const text = `\n自动更新相关日期时出现提示：\n${warnings.join('\n')}`;
  return { ...split, output: `${split.output || ''}${text}`.slice(-30000) };
}

async function chapterForEdit(root, input) {
  const chapter = await readChapterFile(root, String(input.course || '').trim(), String(input.file || ''));
  if (input.baseHash && input.baseHash !== chapter.hash) throw conflict();
  return chapter;
}

async function changeChapter(root, chapter, raw) {
  const { course, file, raw: previous } = chapter;
  if (raw !== null) {
    if (!raw.trim()) throw new Error('笔记内容不能为空');
    if (Buffer.byteLength(raw, 'utf8') > 2 * 1024 * 1024) throw new Error('笔记超过 2MB');
    const { frontmatter, data } = splitFrontmatter(raw);
    if (!frontmatter) throw new Error('源文件需要保留开头的 frontmatter');
    if (data.course && String(data.course).trim() !== course) throw new Error('frontmatter 里的 course 与当前课程不一致');
    if (!/^\d{1,2}$/.test(chapterOrder(file, data))) throw new Error('请为章节保留 0–99 的 order 章号');
    if (previous !== undefined) raw = setSourceFileDate(raw, todayIso());
  }
  const split = await regenerate(root, course, {
    change: { file, raw, previous },
    cleanupOrder: chapter.data?.order,
  });
  return {
    split: mergeDateWarnings(split, await touchRelatedDates(root, course)),
    course: await getCourse(root, course, { fresh: true }),
    ...(raw !== null && { chapter: await readChapterFile(root, course, file) }),
  };
}

export async function createChapter(root, input) {
  const course = String(input.course || '').trim();
  const dir = sourceDir(root, course);
  await assertSafePath(root, dir);
  if (!(await exists(path.dirname(dir)))) throw new Error('课程目录不存在');
  if (!(await exists(dir)) && (await fs.readdir(path.dirname(dir))).some(isSectionFile)) {
    throw new Error('课程已有生成页但没有 _source 目录，不能直接新建章节');
  }
  const title = inlineTitle(input.title, 200);
  if (!title) throw new Error('章标题不能为空');
  const order = Number(input.order);
  if (!/^\d{1,2}$/.test(input.order) || order < 1) throw new Error('章号应为 1–99');
  const date = validateDate(input.date || todayIso());
  let file = String(input.fileName || '').trim() || `${pad2(order)}_New_Chapter.md`;
  if (!/\.md$/i.test(file)) file += '.md';
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(file)) {
    throw new Error('文件名只能用英文字母、数字、点、下划线和短横线，并以 .md 结尾');
  }
  const abs = chapterPath(root, course, file);
  if (await exists(abs)) throw new Error('同名笔记文件已经存在');

  return changeChapter(root, { course, file }, sourceFileTemplate({
    course,
    order,
    title,
    date,
    sectionTitle: input.firstSectionTitle,
    sectionContent: input.firstSectionContent,
  }));
}

export async function saveChapter(root, input) {
  return changeChapter(root, await chapterForEdit(root, input), String(input.source ?? ''));
}

export async function deleteChapter(root, input) {
  return changeChapter(root, await chapterForEdit(root, input), null);
}

export async function addSection(root, input) {
  const title = inlineTitle(input.title, 200);
  if (!title) throw new Error('小节标题不能为空');
  const chapter = await chapterForEdit(root, input);
  const nl = chapter.raw.includes('\r\n') ? '\r\n' : '\n';
  const content = String(input.content ?? '').trim();
  const body = chapter.raw.trimEnd();
  return changeChapter(root, chapter, `${body}${nl}${nl}## ${title}${nl}${nl}${content || '待补充。'}${nl}`);
}

export async function deleteSection(root, input) {
  const chapter = await chapterForEdit(root, input);
  const index = Number(input.index);
  if (!/^\d+$/.test(input.index) || !chapter.sections[index]) {
    throw new Error('小节不存在，可能已被其它修改刷新，请重新载入');
  }
  const target = chapter.sections[index];
  let next = chapter.raw.slice(0, target.start) + chapter.raw.slice(target.end);
  if (!next.endsWith('\n')) next += chapter.raw.includes('\r\n') ? '\r\n' : '\n';
  return changeChapter(root, chapter, next);
}

export { sha1 };
