/** 读取 notes/ 下的生成清单，供首页「最近更新」和书封面目录预览使用。 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { splitFrontmatter } from './html.mjs';
import { assertSafePath } from './store.mjs';

let cache = null;
let cacheAt = 0;
let cacheRoot = null;

// ConvertTo-Json 在只有一项时可能输出单个对象，旧版也会套一层 value。
export function sectionEntries(raw) {
  const data = JSON.parse(raw.replace(/^\ufeff/, ''));
  const items = data?.value ?? data;
  return Array.isArray(items) ? items : [items];
}

export function isSectionFile(file) {
  return typeof file === 'string' && /^ch\d{2,}-\d{2,}\.md$/i.test(file);
}

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

async function readCoverMeta(root, course) {
  const file = path.join(root, course, 'index.html');
  try {
    await assertSafePath(root, file);
    const raw = await fs.readFile(file, 'utf8');
    const { data } = splitFrontmatter(raw);
    return {
      title: String(data.title || '').trim() || course,
      date: String(data.date || '').trim().slice(0, 10),
    };
  } catch {
    return { title: course, date: '' };
  }
}

async function readSections(root, course) {
  const dir = path.join(root, 'notes', course);
  let entries;
  try {
    entries = (await fs.readdir(dir, { withFileTypes: true })).filter(entry => entry.isFile());
  } catch {
    return [];
  }

  // .sections.json 不提交到 Git，可能缺失或滞后。只索引磁盘上的生成页，
  // 清单仅用于补充源文件名等信息，不能决定要读的路径。
  const byFile = new Map();
  if (entries.some(entry => entry.name === '.sections.json')) {
    try {
      const raw = await fs.readFile(path.join(dir, '.sections.json'), 'utf8');
      for (const item of sectionEntries(raw)) {
        if (isSectionFile(item?.file)) byFile.set(item.file, item);
      }
    } catch { /* 损坏时从生成页恢复索引 */ }
  }

  const sections = [];
  await Promise.all(entries.filter(entry => isSectionFile(entry.name)).map(async ({ name: file }) => {
    try {
      const raw = await fs.readFile(path.join(dir, file), 'utf8');
      const { data } = splitFrontmatter(raw);
      const item = byFile.get(file);
      const title = data.title || item?.title;
      if (!title) return;
      sections.push({
        file,
        src: String(item?.src || ''),
        order: String(data.order ?? item?.order ?? '').trim(),
        title: String(title),
        permalink: String(data.permalink || item?.permalink || ''),
        date: String(data.date || '').trim().slice(0, 10),
      });
    } catch { /* 刚被移除或读取失败的页面不显示在列表里 */ }
  }));

  return sections.sort((a, b) => {
    const oa = Number.parseInt(a.order, 10);
    const ob = Number.parseInt(b.order, 10);
    if (Number.isFinite(oa) && Number.isFinite(ob) && oa !== ob) return oa - ob;
    return a.file.localeCompare(b.file, 'en');
  });
}

function chapterTitle(section) {
  const title = String(section.title || '').trim();
  const head = title.split('·')[0].trim();
  return head || title;
}

function sectionLabel(section) {
  const title = String(section.title || '').trim();
  const parts = title.split('·');
  return (parts.length > 1 ? parts[parts.length - 1] : title).trim();
}

function groupChapters(sections) {
  const map = new Map();
  for (const section of sections) {
    if (!map.has(section.order)) {
      map.set(section.order, {
        order: section.order,
        title: chapterTitle(section),
        sections: [],
      });
    }
    map.get(section.order).sections.push(section);
  }
  return [...map.values()];
}

/**
 * @returns {{courses: Array, byCourse: Map, totalSections: number}}
 */
export function invalidateNotesCache() {
  cache = null;
  cacheAt = 0;
}

export async function getNotesIndex(root, { fresh = false } = {}) {
  const now = Date.now();
  if (!fresh && cache && cacheRoot === root && now - cacheAt < 2000) return cache;

  let dirs = [];
  try {
    await assertSafePath(root, path.join(root, 'notes'));
    const entries = await fs.readdir(path.join(root, 'notes'), { withFileTypes: true });
    dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name)
      .filter((name) => !name.startsWith('.') && name !== '_source');
  } catch {
    dirs = [];
  }

  const courses = [];
  for (const course of dirs) {
    const [cover, sections] = await Promise.all([
      readCoverMeta(root, course),
      readSections(root, course),
    ]);
    if (!sections.length) {
      // 还没有拆分小节时，不用它生成任何目录项，首页与线上保持一致。
      continue;
    }
    courses.push({
      course,
      title: cover.title,
      date: cover.date,
      sections,
      chapters: groupChapters(sections),
      count: sections.length,
    });
  }

  courses.sort((a, b) => a.course.localeCompare(b.course, 'en'));
  const byCourse = new Map(courses.map((c) => [c.course, c]));
  const totalSections = courses.reduce((sum, c) => sum + c.count, 0);
  cache = { courses, byCourse, totalSections, loadedAt: Date.now() };
  cacheAt = now;
  cacheRoot = root;
  return cache;
}

// 和 GitHub Pages 生成的 assets/note-index.json 使用同一格式。
export function noteIndexRows(notes) {
  return notes.courses.flatMap(({ course, title: courseTitle, sections }) =>
    sections.map(({ permalink, file, title, date }) => ({
      course, courseTitle, href: permalink || `/${course}/${file.replace(/\.md$/i, '.html')}`, title, date,
    })));
}

export function sectionDisplayTitle(section) {
  return sectionLabel(section);
}

export function chapterDisplayTitle(chapter) {
  return chapter.title;
}

export async function noteSources(root) {
  const { courses } = await getNotesIndex(root);
  const result = [];
  for (const c of courses) {
    const dir = path.join(root, 'notes', c.course, '_source');
    let files = [];
    try {
      files = (await fs.readdir(dir)).filter((f) => f.toLowerCase().endsWith('.md')).sort();
    } catch {
      files = [];
    }
    for (const file of files) {
      result.push({
        course: c.course,
        courseTitle: c.title,
        file,
        path: `notes/${c.course}/_source/${file}`,
      });
    }
  }
  return result;
}

export async function hasNotes(root) {
  const { courses } = await getNotesIndex(root);
  return courses.length > 0;
}

export async function coverExists(root, course) {
  return exists(path.join(root, course, 'index.html'));
}
