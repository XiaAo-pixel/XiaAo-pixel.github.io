import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  assertSafePath, backupFile, decodeImageDataUrl, readTextFile, saveUpload,
  writeBinaryFile, writeTextFile,
} from '../lib/store.mjs';
import { jpeg, png, webp } from './image-fixtures.mjs';

async function project(t) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'homepage-store-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const root = path.join(dir, 'site');
  await fs.mkdir(root);
  return root;
}

test('uploads use the actual image dimensions, reject name collisions and preserve old avatars', async t => {
  const root = await project(t);
  const photos = await Promise.all([png, png, jpeg, webp].map(dataUrl =>
    saveUpload(root, { kind: 'photo', dataUrl, width: 124, height: 567 })));
  assert.equal(new Set(photos.map(photo => photo.src)).size, 4);
  for (const [index, photo] of photos.entries()) {
    assert.match(photo.src, /^assets\/photos\/photo-[\w-]+\.(jpg|webp|png)$/);
    assert.equal(path.extname(photo.url), ['.png', '.png', '.jpg', '.webp'][index]);
    assert.deepEqual([photo.width, photo.height], [1, 1]);
    assert.equal((await fs.stat(path.join(root, photo.src))).size, photo.size);
  }
  const avatar = path.join(root, 'assets', 'avatar.jpg');
  await fs.writeFile(avatar, 'old');
  for (const kind of ['avatar', 'wallpaper']) {
    const upload = await saveUpload(root, { kind, dataUrl: jpeg });
    assert.equal(upload.src, 'assets/' + kind + '.jpg');
    assert.deepEqual(await fs.readFile(path.join(root, upload.src)), decodeImageDataUrl(jpeg).buffer);
  }
  const backups = path.join(root, 'editor', '.backups');
  const files = await fs.readdir(backups);
  assert.equal(files.length, 1);
  assert.equal(await fs.readFile(path.join(backups, files[0]), 'utf8'), 'old');
});

test('invalid, truncated and mislabeled image data is rejected before creating files', async t => {
  const root = await project(t);
  for (const dataUrl of [png + '!', png.slice(0, -12), png.replace('png', 'jpeg'),
    jpeg.slice(0, -8), webp.slice(0, -4), 'data:image/jpeg;base64,' + 'A'.repeat(128)]) {
    await assert.rejects(saveUpload(root, { kind: 'photo', dataUrl }), /图片/);
  }
  assert.throws(() => decodeImageDataUrl(png, { maxBytes: 64 }), { status: 413 });
  const huge = decodeImageDataUrl(png).buffer;
  huge.writeUInt32BE(20001, 16);
  assert.throws(() => decodeImageDataUrl('data:image/png;base64,' + huge.toString('base64')), /宽高/);
  const wide = decodeImageDataUrl(jpeg).buffer;
  wide.writeUInt16BE(2, wide.indexOf(Buffer.from([0xff, 0xc0])) + 7);
  await assert.rejects(saveUpload(root, { kind: 'avatar', dataUrl: 'data:image/jpeg;base64,' + wide.toString('base64') }), /正方形/);
  await assert.rejects(saveUpload(root, { kind: 'wallpaper', dataUrl: png }), /JPG/);
  await assert.rejects(saveUpload(root, { kind: 'avatar', dataUrl: png }), /JPG/);
  await assert.rejects(saveUpload(root, { kind: 'unknown', dataUrl: png }), /未知/);
  assert.deepEqual(await fs.readdir(root), []);
});

test('JPEGs with camera metadata after the end marker save only the image', () => {
  const source = decodeImageDataUrl(jpeg).buffer;
  const raw = Buffer.concat([source, Buffer.from('metadata')]);
  const result = decodeImageDataUrl('data:image/jpeg;base64,' + raw.toString('base64'));
  assert.deepEqual(result.buffer, source);
});

test('failed backups block writing and never suppress a retry, forced backups are unique', async t => {
  const root = await project(t);
  const file = path.join(root, 'index.html');
  const blocker = path.join(root, 'editor');
  await fs.writeFile(blocker, 'not a directory');
  assert.equal((await writeTextFile(root, file, 'original')).backup, null);
  await assert.rejects(writeTextFile(root, file, 'bad'));
  assert.equal(await readTextFile(root, 'index.html'), 'original');
  await fs.unlink(blocker);
  const { backup } = await writeTextFile(root, file, 'second');
  assert.equal(await fs.readFile(backup, 'utf8'), 'original');
  const forced = await backupFile(root, file);
  assert.equal((await writeTextFile(root, file, 'third')).backup, null);
  const latest = await backupFile(root, file);
  assert.notEqual(forced, latest);
  assert.equal(await fs.readFile(forced, 'utf8'), 'second');
  assert.equal(await fs.readFile(latest, 'utf8'), 'third');
});

test('exclusive writes never replace an existing file and failed writes clean up temporary files', async t => {
  const root = await project(t);
  const file = path.join(root, 'asset');
  const results = await Promise.allSettled(['one', 'two'].map(value =>
    writeBinaryFile(root, file, Buffer.from(value), { exclusive: true })));
  const loser = results.filter(result => result.status === 'rejected');
  assert.equal(loser.length, 1);
  assert.equal(loser[0].reason.code, 'EEXIST');
  const value = await fs.readFile(file, 'utf8');
  assert.ok(value === 'one' || value === 'two');
  await assert.rejects(writeBinaryFile(root, file, null));
  assert.equal(await fs.readFile(file, 'utf8'), value);
  assert.deepEqual(await fs.readdir(root), ['asset']);
});

test('site boundaries apply to new files, backups and paths inside directory links', async t => {
  const root = await project(t);
  const outside = path.join(path.dirname(root), 'outside');
  await fs.mkdir(outside);
  const file = path.join(outside, 'avatar.jpg');
  await fs.writeFile(file, 'outside');
  await assert.rejects(assertSafePath(root, root), /越界/);
  await assert.rejects(backupFile(root, file), /越界/);
  await assert.rejects(writeTextFile(root, file, 'wrong'), /越界/);
  await assert.rejects(readTextFile(root, '../outside/avatar.jpg'), /越界/);
  for (const dir of ['assets', 'editor']) {
    await fs.symlink(outside, path.join(root, dir), process.platform === 'win32' ? 'junction' : 'dir');
  }
  await assert.rejects(saveUpload(root, { kind: 'photo', dataUrl: png }), /链接/);
  await assert.rejects(saveUpload(root, { kind: 'avatar', dataUrl: jpeg }), /链接/);
  await assert.rejects(readTextFile(root, 'assets/avatar.jpg'), /链接/);
  const page = path.join(root, 'page.html');
  await fs.writeFile(page, 'original');
  await assert.rejects(writeTextFile(root, page, 'bad'), /链接/);
  assert.equal(await fs.readFile(page, 'utf8'), 'original');
  assert.equal(await fs.readFile(file, 'utf8'), 'outside');
  assert.deepEqual(await fs.readdir(outside), ['avatar.jpg']);
});
