import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { deletePdf, listPdfs, MAX_PDF_BYTES, savePdf, savePdfThumb, updatePdfMeta } from '../lib/pdfs.mjs';

const data = Buffer.from('%PDF-1.7\n1 0 obj\n<< /Type /Catalog >>\nendobj\nstartxref\n0\n%%EOF\n');
const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

async function project(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'homepage-pdfs-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const pdf = file => path.join(root, 'pdf', file);
  const readManifest = async () => JSON.parse(await fs.readFile(pdf('manifest.json'), 'utf8'));
  return { root, pdf, readManifest };
}

test('upload keeps the title, generates reader-compatible paths and never overwrites duplicates', async t => {
  const { root, pdf, readManifest } = await project(t);
  const first = await savePdf(root, { data, name: '笔记 + 例题.PDF', category: ' 数学 ' });
  const second = await savePdf(root, { data, name: '笔记 + 例题.pdf' });
  assert.equal(first.file, 'files/笔记 _ 例题.pdf');
  assert.equal(first.title, '笔记 + 例题');
  assert.equal(first.category, '数学');
  assert.equal(second.file, 'files/笔记 _ 例题 (2).pdf');
  assert.deepEqual(await fs.readFile(pdf(first.file)), data);
  assert.equal(first.mtimeMs, (await fs.stat(pdf(first.file))).mtimeMs);

  await updatePdfMeta(root, { ...first, title: ' 自定义 ' });
  const manifest = await readManifest();
  assert.equal(manifest.pdfs.length, 2);
  assert.equal(manifest.pdfs.find(item => item.file === first.file).title, '自定义');
  assert.ok(manifest.pdfs.every(item => !('mtimeMs' in item)));
  assert.equal((await listPdfs(root)).pdfs.length, 2);
});

test('rejects invalid names, extensions, oversized or incomplete PDFs before creating files', async t => {
  const { root } = await project(t);
  for (const name of ['a.exe', 'x/y.pdf', '..\\a.pdf', 'CON.pdf', 'a:b.pdf', '.pdf', 'a'.repeat(147) + '.pdf']) {
    await assert.rejects(savePdf(root, { name, data }), /文件名/);
  }
  for (const payload of [Buffer.alloc(0), Buffer.from('abc%PDF-1.4\n%%EOF'), Buffer.from('%PDF-1.4\n')]) {
    await assert.rejects(savePdf(root, { name: 'x.pdf', data: payload }), /文件/);
  }
  await assert.rejects(savePdf(root, { name: 'x.pdf', data: Buffer.alloc(MAX_PDF_BYTES + 1) }), { status: 413 });
  assert.deepEqual(await fs.readdir(root), []);
});

test('updates only exact filenames, including manually copied files with repeated spaces', async t => {
  const { root, pdf, readManifest } = await project(t);
  await fs.mkdir(pdf('files'), { recursive: true });
  await fs.writeFile(pdf('files/A  B.pdf'), data);
  await fs.writeFile(pdf('files/A B.pdf'), data);
  for (const file of ['files/../A B.pdf', 'files/a/A B.pdf', 'files/A B', 'files\\A B.pdf', 'files/a b.pdf']) {
    await assert.rejects(deletePdf(root, { file }));
    await assert.rejects(updatePdfMeta(root, { file, title: '错误' }));
    await assert.rejects(savePdfThumb(root, { file, dataUrl }));
  }
  await updatePdfMeta(root, { file: 'files/A  B.pdf', title: '讲义', category: '数分' });
  const { pdfs } = await readManifest();
  assert.equal(pdfs[0].file, 'files/A  B.pdf');
  assert.equal(pdfs[0].title, '讲义');
  assert.equal((await listPdfs(root)).pdfs.length, 2);
});

test('deleting a PDF also moves PNG and WebP covers and leaves independent recoverable backups', async t => {
  const { root, pdf, readManifest } = await project(t);
  const item = await savePdf(root, { name: '分析.pdf', data });
  assert.equal((await listPdfs(root)).pdfs[0].thumb, false);
  await assert.rejects(savePdfThumb(root, { ...item, dataUrl: dataUrl.replace('png', 'jpeg') }));
  await assert.rejects(savePdfThumb(root, { ...item, dataUrl: 'data:image/png;base64,' + data.toString('base64') }));
  await savePdfThumb(root, { ...item, dataUrl });
  assert.equal((await listPdfs(root)).pdfs[0].thumbPath, 'thumbs/分析.png');
  await fs.writeFile(pdf('thumbs/分析.webp'), 'webp');
  assert.equal((await listPdfs(root)).pdfs[0].thumbPath, 'thumbs/分析.webp');
  const first = await deletePdf(root, item);
  await assert.rejects(savePdfThumb(root, { ...item, dataUrl }), /不存在/);
  assert.deepEqual(await fs.readdir(pdf('thumbs')), []);
  assert.deepEqual((await readManifest()).pdfs, []);
  const second = await deletePdf(root, await savePdf(root, { name: '分析.pdf', data }));
  assert.notEqual(first.backup, second.backup);
  const dir = path.join(root, 'editor', '.backups', 'pdf-deleted');
  assert.deepEqual(await fs.readFile(path.join(dir, first.backup)), data);
  assert.equal((await fs.readdir(dir)).length, 4);
});

test('stale thumbnail, metadata and delete requests cannot affect a replaced PDF', async t => {
  const { root, pdf, readManifest } = await project(t);
  const item = await savePdf(root, { name: 'A.pdf', data });
  await fs.utimes(pdf(item.file), 1, 1);
  await assert.rejects(savePdfThumb(root, { ...item, dataUrl }), { status: 409 });
  await assert.rejects(updatePdfMeta(root, { ...item, title: 'B' }), { status: 409 });
  await assert.rejects(deletePdf(root, item), { status: 409 });
  assert.equal((await readManifest()).pdfs[0].title, 'A');
  assert.equal((await listPdfs(root)).pdfs[0].thumb, false);
});

test('malformed or ambiguous manifests stop mutations without hiding lost metadata', async t => {
  const { root, pdf } = await project(t);
  const item = await savePdf(root, { name: 'A.pdf', data });
  for (const raw of ['{', '{"pdfs":{}}', JSON.stringify({ pdfs: [item, item] })]) {
    await fs.writeFile(pdf('manifest.json'), raw);
    await assert.rejects(deletePdf(root, item), /manifest\.json/);
    await assert.rejects(savePdf(root, { name: 'B.pdf', data }), /manifest\.json/);
    await assert.rejects(updatePdfMeta(root, item), /manifest\.json/);
    assert.equal(await fs.readFile(pdf('manifest.json'), 'utf8'), raw);
    assert.deepEqual(await fs.readdir(pdf('files')), ['A.pdf']);
  }
});

test('failed manifest writes roll back both upload and deletion, including covers', async t => {
  const { root, pdf, readManifest } = await project(t);
  const item = await savePdf(root, { name: 'A.pdf', data });
  await savePdfThumb(root, { ...item, dataUrl });
  const original = await readManifest();
  const rename = fs.rename;
  t.mock.method(fs, 'rename', (src, target) => {
    if (target === pdf('manifest.json')) throw new Error('manifest locked');
    return rename(src, target);
  });
  await assert.rejects(savePdf(root, { name: 'B.pdf', data }), /manifest locked/);
  await assert.rejects(deletePdf(root, item), /manifest locked/);
  assert.deepEqual(await readManifest(), original);
  assert.deepEqual(await fs.readdir(pdf('files')), ['A.pdf']);
  assert.deepEqual(await fs.readFile(pdf(item.file)), data);
  assert.deepEqual(await fs.readdir(pdf('thumbs')), ['A.png']);
});

test('rollback keeps both the backup and a new file that appeared during deletion', async t => {
  const { root, pdf } = await project(t);
  const item = await savePdf(root, { name: 'A.pdf', data });
  const rename = fs.rename;
  t.mock.method(fs, 'rename', async (src, target) => {
    if (target === pdf('manifest.json')) {
      await fs.writeFile(pdf(item.file), 'external edit');
      throw new Error('manifest locked');
    }
    return rename(src, target);
  });
  await assert.rejects(deletePdf(root, item), /pdf-deleted/);
  assert.equal(await fs.readFile(pdf(item.file), 'utf8'), 'external edit');
  const dir = path.join(root, 'editor', '.backups', 'pdf-deleted');
  const [backup] = await fs.readdir(dir);
  assert.deepEqual(await fs.readFile(path.join(dir, backup)), data);
});

test('linked file directories are rejected even when they contain a matching name', async t => {
  const { root, pdf } = await project(t);
  const other = path.join(root, 'other');
  await fs.mkdir(other);
  await fs.writeFile(path.join(other, 'A.pdf'), data);
  await fs.mkdir(pdf(''));
  await fs.symlink(other, pdf('files'), 'junction');
  await assert.rejects(deletePdf(root, { file: 'files/A.pdf' }), /链接/);
  await assert.rejects(savePdf(root, { name: 'B.pdf', data }), /链接/);
  assert.deepEqual(await fs.readdir(other), ['A.pdf']);
});
