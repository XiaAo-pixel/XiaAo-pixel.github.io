import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  addSection, createChapter, deleteChapter, deleteSection, getCourse, readChapter, saveChapter,
} from '../lib/notes-admin.mjs';
import { getNotesIndex } from '../lib/notes.mjs';

const course = 'demo';
const file = '01_Demo.md';
const meta = { course, file };
const body = '---\ntitle: 示例\ncourse: demo\norder: 1\ndate: 2020-01-01\n---\n\n## 1.1 第一节\n\n原内容\n';
const powershell = process.platform === 'win32' ? 'powershell.exe' : 'pwsh';
const needsShell = { skip: spawnSync(powershell, ['-NoProfile', '-Command', 'exit 0']).error && '需要 PowerShell' };

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'homepage-notes-test-'));
  t.after(() => fs.rm(root, { recursive: true, force: true, maxRetries: 3 }));
  const dir = path.join(root, 'notes', course);
  const src = path.join(dir, '_source', file);
  const page = path.join(dir, 'ch01-01.md');
  const manifest = path.join(dir, '.sections.json');
  await fs.mkdir(path.dirname(src), { recursive: true });
  await fs.mkdir(path.join(root, course));
  await fs.writeFile(path.join(root, course, 'index.html'), '---\ntitle: 示例\ndate: 2020-01-01\n---\n');
  await fs.writeFile(path.join(root, 'index.html'), '<footer>最后更新：2020-01-01</footer>');
  await fs.copyFile(new URL('../../split-notes.ps1', import.meta.url), path.join(root, 'split-notes.ps1'));
  return { root, dir, src, page, manifest };
}

test('新建、增加小节、删除和再建均更新索引并保留删除前的备份', needsShell, async (t) => {
  const { root, dir, src, page, manifest } = await fixture(t);
  const initial = { course, fileName: file, title: '新章', order: 1 };
  const created = await createChapter(root, initial);
  assert.equal(created.split.ok, true);
  assert.equal((await getNotesIndex(root)).totalSections, 1);
  await assert.rejects(createChapter(root, { ...initial, fileName: 'other.md' }), /已存在/);
  const added = await addSection(root, { ...meta, title: '1.2 第二节', baseHash: created.chapter.hash });
  assert.equal((await getNotesIndex(root)).totalSections, 2);
  await assert.rejects(deleteChapter(root, { ...meta, baseHash: created.chapter.hash }), { status: 409 });
  await fs.unlink(manifest); // 新克隆的项目没有本地生成清单。
  const reduced = await deleteSection(root, { ...meta, index: 0, baseHash: added.chapter.hash });
  assert.equal(reduced.chapter.sectionCount, 1);
  assert.equal(reduced.chapter.sections[0].title, '1.2 第二节');
  await assert.rejects(fs.access(page), { code: 'ENOENT' });
  await assert.rejects(deleteSection(root, { ...meta, index: '0x' }), /小节不存在/);
  const removed = await deleteChapter(root, { ...meta, baseHash: reduced.chapter.hash });
  assert.deepEqual(removed.course.chapters, []);
  assert.deepEqual((await getCourse(root, course)).chapters, []);
  assert.equal((await getNotesIndex(root)).totalSections, 0);
  for (const name of [src, manifest, path.join(dir, 'ch01-02.md')]) {
    await assert.rejects(fs.access(name), { code: 'ENOENT' });
  }
  const backups = path.join(root, 'editor', '.backups');
  const saved = await Promise.all((await fs.readdir(backups)).map(name => fs.readFile(path.join(backups, name), 'utf8')));
  assert.ok(saved.includes(reduced.chapter.raw));
  assert.ok(saved.includes(added.chapter.raw));
  await createChapter(root, initial);
  await fs.access(page);
});

test('脚本报错或小节编号冲突时，保留源文件、旧清单、生成页和首页日期', needsShell, async (t) => {
  const { root, src, page, manifest } = await fixture(t);
  await fs.writeFile(src, body);
  await fs.writeFile(page, '旧生成页');
  await fs.writeFile(manifest, '[]');
  for (const [addition, error] of [['\n$$\n', /切分失败/], ['\n## 1.1 重号\n', /小节编号重复/]]) {
    await assert.rejects(saveChapter(root, { ...meta, source: body + addition }), error);
    assert.equal(await fs.readFile(src, 'utf8'), body);
    assert.equal(await fs.readFile(page, 'utf8'), '旧生成页');
    assert.equal(await fs.readFile(manifest, 'utf8'), '[]');
    assert.match(await fs.readFile(path.join(root, 'index.html'), 'utf8'), /2020-01-01/);
  }
});

test('修改章号时清理旧章和新章的过期页，保留其它章节', needsShell, async (t) => {
  const { root, src, page, dir } = await fixture(t);
  await fs.writeFile(src, body);
  await fs.writeFile(page, '第一章');
  await fs.writeFile(path.join(dir, 'ch02-03.md'), '第二章旧页');
  await fs.writeFile(path.join(dir, 'ch03-01.md'), '第三章');
  const changed = await saveChapter(root, { ...meta, source: body.replace('order: 1', 'order: 2') });
  assert.equal(changed.chapter.data.order, '2');
  await fs.access(path.join(dir, 'ch02-01.md'));
  await fs.access(path.join(dir, 'ch03-01.md'));
  await assert.rejects(fs.access(page), { code: 'ENOENT' });
  await assert.rejects(fs.access(path.join(dir, 'ch02-03.md')), { code: 'ENOENT' });
});

test('删除最后一章时只清理当前章生成页，忽略清单中的任意路径', async (t) => {
  const { root, src, page, manifest, dir } = await fixture(t);
  await fs.writeFile(src, body);
  await fs.writeFile(page, '旧生成页');
  await fs.writeFile(path.join(dir, 'ch02-01.md'), '其它页');
  await fs.writeFile(manifest, JSON.stringify([{ file: '../../index.html' }, { file: 'ch02-01.md' }]));
  await deleteChapter(root, meta);
  await fs.access(path.join(root, 'index.html'));
  await fs.access(path.join(dir, 'ch02-01.md'));
  await assert.rejects(fs.access(page), { code: 'ENOENT' });
});

test('备份失败不会只删除生成页或清单', async (t) => {
  const { root, src, page, manifest } = await fixture(t);
  await fs.writeFile(src, body);
  await fs.writeFile(page, '旧生成页');
  await fs.writeFile(manifest, '[]');
  await fs.writeFile(path.join(root, 'editor'), '阻止创建备份目录');
  await assert.rejects(deleteChapter(root, meta));
  assert.equal(await fs.readFile(src, 'utf8'), body);
  assert.equal(await fs.readFile(page, 'utf8'), '旧生成页');
  assert.equal(await fs.readFile(manifest, 'utf8'), '[]');
});

test('写回途中外部修改源文件时，保留新修改并恢复已删除的生成页和清单', async (t) => {
  const { root, src, page, manifest } = await fixture(t);
  await fs.writeFile(src, body);
  await fs.writeFile(page, '旧生成页');
  await fs.writeFile(manifest, '[]');
  const unlink = fs.unlink;
  t.mock.method(fs, 'unlink', async file => {
    await unlink(file);
    if (file === page) await fs.writeFile(src, '外部修改');
  });
  await assert.rejects(deleteChapter(root, meta), { status: 409 });
  assert.equal(await fs.readFile(src, 'utf8'), '外部修改');
  assert.equal(await fs.readFile(page, 'utf8'), '旧生成页');
  assert.equal(await fs.readFile(manifest, 'utf8'), '[]');
});

test('缺少切分脚本时不能创建孤立的章节源文件', async (t) => {
  const { root, src } = await fixture(t);
  await fs.unlink(path.join(root, 'split-notes.ps1'));
  await assert.rejects(createChapter(root, { course, fileName: file, title: '新章', order: 1 }), /找不到 split-notes/);
  await assert.rejects(fs.access(src), { code: 'ENOENT' });
});

test('拒绝非法文件名、未知课程、生成文件和超限笔记', async (t) => {
  const { root, src } = await fixture(t);
  await fs.writeFile(src, body);
  for (const name of ['../01_Demo.md', '..\\01_Demo.md', 'con.md', 'aaa:b.md', 'ch01-01.md']) {
    await assert.rejects(readChapter(root, course, name), /不合法/);
  }
  await assert.rejects(createChapter(root, { course: 'unlisted', title: '新章', order: 1 }), /不存在/);
  await assert.rejects(createChapter(root, { course, title: '新章', order: '2oops' }), /章号/);
  await assert.rejects(addSection(root, { ...meta, title: '大节', content: 'x'.repeat(2 ** 21) }), /2MB/);
  assert.equal(await fs.readFile(src, 'utf8'), body);
});

test('索引兼容单页课程和 PowerShell 包装清单', async (t) => {
  const { root, page, manifest } = await fixture(t);
  await fs.writeFile(page, body);
  const entry = { file: 'ch01-01.md', title: '示例', src: file, order: 1 };
  for (const data of [entry, { value: [entry] }, { value: entry }]) {
    await fs.writeFile(manifest, '\ufeff' + JSON.stringify(data));
    const index = await getNotesIndex(root, { fresh: true });
    assert.equal(index.totalSections, 1);
    assert.equal(index.byCourse.get(course).sections[0].src, file);
  }
  await fs.unlink(page);
  assert.equal((await getNotesIndex(root, { fresh: true })).totalSections, 0);
});
