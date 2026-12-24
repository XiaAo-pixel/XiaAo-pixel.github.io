/** 文件读写、备份与图片上传。 */
import fs from 'node:fs/promises';
import { constants } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { sha1 } from './site.mjs';

const lastBackupAt = new Map();
let writeChain = Promise.resolve();

export function serializeWrite(fn) {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => {});
  return next;
}

/** 允许创建新文件，但不能通过站点内的符号链接或 Windows 目录联接跳转。 */
export async function assertSafePath(root, file) {
  const rel = path.relative(root, file);
  const parts = rel.split(path.sep);
  if (!rel || path.isAbsolute(rel) || parts[0] === '..' ||
      file.split(path.sep).includes('..') || (process.platform === 'win32' && rel.includes(':'))) {
    throw new Error('路径越界，拒绝访问站点目录之外的文件');
  }
  let current = root;
  for (const part of parts) {
    current = path.join(current, part);
    try {
      if ((await fs.lstat(current)).isSymbolicLink()) throw new Error('拒绝通过符号链接访问文件');
    } catch (error) {
      if (error.code === 'ENOENT') return;
      throw error;
    }
  }
}

function backupName(rel) {
  const flat = rel.replaceAll('\\', '/').replaceAll('/', '__').replace(/[^\w.\-\u4e00-\u9fff]/g, '_');
  return flat;
}

async function backupIfNeeded(root, file, force = false) {
  await assertSafePath(root, file);
  const now = Date.now();
  const previous = lastBackupAt.get(file) || 0;
  if (!force && now - previous < 5 * 60 * 1000) return null;
  try {
    await fs.access(file);
  } catch (error) {
    if (!force && error.code === 'ENOENT') return null;
    throw error;
  }
  const rel = path.relative(root, file);
  const dir = path.join(root, 'editor', '.backups');
  const stamp = new Date(now).toISOString().replace(/[:.]/g, '-');
  const target = path.join(dir, `${stamp}-${randomUUID().slice(0, 8)}__${backupName(rel)}.bak`);
  await assertSafePath(root, target);
  await fs.mkdir(dir, { recursive: true });
  await fs.copyFile(file, target, constants.COPYFILE_EXCL);
  // 备份真正成功后才启动节流。失败重试仍需保留旧内容。
  lastBackupAt.set(file, now);
  return target;
}

export async function backupFile(root, file) {
  return backupIfNeeded(root, file, true);
}

async function atomicWrite(file, data, { exclusive = false } = {}) {
  const dir = path.dirname(file);
  await fs.mkdir(dir, { recursive: true });
  const temp = path.join(dir, `.editor-tmp-${randomUUID()}`);
  const handle = await fs.open(temp, 'wx');
  try {
    try {
      await handle.writeFile(data);
    } finally {
      await handle.close();
    }
    if (exclusive) {
      // 创建新文件时不可覆盖同名文件。FAT 等不支持硬链接的卷保留排他复制。
      try {
        await fs.link(temp, file);
      } catch (error) {
        if (!['ENOTSUP', 'EPERM', 'ENOSYS'].includes(error.code)) throw error;
        await fs.copyFile(temp, file, constants.COPYFILE_EXCL);
      }
    } else {
      // 替换失败时保留原件，不回退到直接覆写。
      await fs.rename(temp, file);
    }
  } finally {
    await fs.rm(temp, { force: true });
  }
}

export async function writeTextFile(root, file, content) {
  const backup = await backupIfNeeded(root, file);
  await atomicWrite(file, content);
  const stat = await fs.stat(file);
  return { backup, hash: sha1(content), mtime: stat.mtimeMs, size: Buffer.byteLength(content, 'utf8') };
}

export async function writeBinaryFile(root, file, buffer, options) {
  await assertSafePath(root, file);
  await atomicWrite(file, buffer, options);
  const stat = await fs.stat(file);
  return { size: stat.size, mtime: stat.mtimeMs };
}

export async function readTextFile(root, relPath) {
  const file = path.resolve(root, relPath);
  await assertSafePath(root, file);
  return fs.readFile(file, 'utf8');
}

// 只读取图片容器的尺寸和关键分段，避免把客户端声明的类型和宽高直接写入站点。
const jpegEnd = Buffer.from([0xff, 0xd9]);

function jpegSize(data) {
  if (data.readUInt16BE(0) !== 0xffd8) return;
  const end = data.lastIndexOf(jpegEnd);
  let size;
  for (let i = 2; i + 4 < end && data[i] === 0xff;) {
    const marker = data[i + 1];
    const length = data.readUInt16BE(i + 2);
    i += 2;
    if (length < 2 || i + length >= end) return;
    if (marker === 0xda) return length >= 8 ? size : undefined; // SOS
    if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker) && length >= 11) {
      size = { width: data.readUInt16BE(i + 5), height: data.readUInt16BE(i + 3), length: end + 2 };
    }
    i += length;
  }
}

function pngSize(data) {
  if (data.toString('hex', 0, 16) !== '89504e470d0a1a0a0000000d49484452') return;
  let hasImage = false;
  for (let i = 33; i + 12 <= data.length;) {
    const length = data.readUInt32BE(i);
    const name = data.toString('latin1', i + 4, i + 8);
    i += 12 + length;
    if (name === 'IDAT' && length) hasImage = true;
    if (name === 'IEND' && !length && hasImage && i === data.length) {
      return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
    }
  }
}

function webpSize(data) {
  if (data.toString('latin1', 0, 4) !== 'RIFF' || data.readUInt32LE(4) + 8 !== data.length ||
      data.toString('latin1', 8, 12) !== 'WEBP') return;
  for (let i = 12; i + 8 <= data.length;) {
    const name = data.toString('latin1', i, i + 4);
    const length = data.readUInt32LE(i + 4);
    i += 8;
    if (i + length > data.length) return;
    if (name === 'VP8 ' && length > 10 && data.readUIntBE(i + 3, 3) === 0x9d012a) {
      return { width: data.readUInt16LE(i + 6) & 0x3fff, height: data.readUInt16LE(i + 8) & 0x3fff };
    }
    if (name === 'VP8L' && length > 5 && data[i] === 0x2f) {
      const dimensions = data.readUInt32LE(i + 1);
      return { width: (dimensions & 0x3fff) + 1, height: ((dimensions >>> 14) & 0x3fff) + 1 };
    }
    i += length + (length % 2);
  }
}

const sizeReaders = { jpg: jpegSize, png: pngSize, webp: webpSize };

export function decodeImageDataUrl(dataUrl, { maxBytes = 20 * 1024 * 1024, formats = Object.keys(sizeReaders) } = {}) {
  const header = typeof dataUrl === 'string' && /^data:image\/(jpeg|jpg|png|webp);base64,/i.exec(dataUrl);
  if (!header) throw new Error('图片数据格式不正确');
  const ext = header[1].toLowerCase().replace('jpeg', 'jpg');
  if (!formats.includes(ext)) throw new Error(`图片格式必须为 ${formats.join(' / ').toUpperCase()}`);
  const encoded = dataUrl.slice(header[0].length).replace(/\s+/g, '');
  if (Buffer.byteLength(encoded, 'base64') > maxBytes) {
    throw Object.assign(new Error(`图片超过 ${maxBytes / 1024 / 1024}MB，请压缩后再试`), { status: 413 });
  }
  const buffer = Buffer.from(encoded, 'base64');
  if (buffer.length < 20 || buffer.toString('base64') !== encoded) throw new Error('图片数据不完整');
  const size = sizeReaders[ext](buffer);
  if (!size) throw new Error('图片内容损坏或与声明的格式不符');
  if (!size.width || !size.height || Math.max(size.width, size.height) > 20000) {
    throw new Error('图片宽高必须在 1 至 20000 像素之间');
  }
  // 部分相机在 JPEG 结束标记后追加私有数据。只保存图片本身。
  return { buffer: buffer.subarray(0, size.length), ext, width: size.width, height: size.height };
}

export async function saveUpload(root, { kind, dataUrl }) {
  if (!['avatar', 'photo', 'wallpaper'].includes(kind)) throw new Error('未知的上传类型');
  const photo = kind === 'photo';
  const { buffer, ext, width, height } = decodeImageDataUrl(dataUrl, photo ? {} : { formats: ['jpg'] });
  if (kind === 'avatar' && width !== height) throw new Error('头像需要裁剪成正方形');

  const src = photo ? `assets/photos/photo-${randomUUID()}.${ext}` : `assets/${kind}.jpg`;
  const file = path.join(root, src);
  if (!photo) await backupIfNeeded(root, file);
  await writeBinaryFile(root, file, buffer, { exclusive: photo });
  return { src, url: `/${src}`, width, height, size: buffer.length };
}

export async function styleFile(root) {
  const file = path.join(root, 'style.css');
  const raw = await readTextFile(root, 'style.css');
  return { file, raw, hash: sha1(raw) };
}
