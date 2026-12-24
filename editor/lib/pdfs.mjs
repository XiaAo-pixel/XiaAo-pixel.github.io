/** PDF 书架。所有写操作由服务端 serializeWrite 串行调用。 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { assertSafePath, decodeImageDataUrl, writeTextFile, writeBinaryFile } from './store.mjs';
import { todayIso } from './dates.mjs';

export const MAX_PDF_BYTES = 100 * 1024 * 1024;
const MAX_THUMB_BYTES = 2 * 1024 * 1024;
const MAX_NAME_LENGTH = 150;
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9]) *(?:\.|$)/i;

function validName(name) {
  return typeof name === 'string' && /\.pdf$/i.test(name) && /[^.\s]/.test(name.slice(0, -4))
    && !/[/\\\u0000-\u001f\u007f<>:"|?*]/.test(name) && !WINDOWS_RESERVED.test(name.trimStart());
}

function validFile(file) {
  return typeof file === 'string' && file.startsWith('files/') && validName(file.slice(6));
}

function metadataText(value) {
  if (typeof value !== 'string') throw new Error('PDF 标题和分类应为文本');
  return value.trim();
}

async function entries(root, dir) {
  const absolute = path.join(root, 'pdf', dir);
  await assertSafePath(root, absolute);
  try {
    return await fs.readdir(absolute, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

// 更新、删除和写缩略图必须精确命中列表中的文件，不能像上传时那样改写名字。
async function requirePdf(root, file, mtimeMs) {
  if (!validFile(file)) throw new Error('PDF 路径不合法');
  const name = file.slice(6);
  const files = await entries(root, 'files');
  if (!files.some(item => item.name === name && item.isFile())) {
    throw new Error('PDF 文件不存在，请先刷新列表');
  }
  const abs = path.join(root, 'pdf', file);
  await assertSafePath(root, abs);
  const stat = await fs.stat(abs);
  if (mtimeMs !== undefined && mtimeMs !== stat.mtimeMs) {
    throw Object.assign(new Error('PDF 文件已被替换，请先刷新列表'), { status: 409 });
  }
  return { name, abs, stat };
}

async function readManifest(root) {
  const file = path.join(root, 'pdf', 'manifest.json');
  await assertSafePath(root, file);
  try {
    const data = JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
    const seen = new Set();
    if (!Array.isArray(data?.pdfs) || (data.version !== undefined && data.version !== 1)) {
      throw new SyntaxError('清单格式或版本无效');
    }
    for (const item of data.pdfs) {
      if (!validFile(item?.file) || seen.has(item.file)) throw new SyntaxError('文件路径无效或重复');
      seen.add(item.file);
    }
    return { version: 1, ...data };
  } catch (error) {
    if (error.code === 'ENOENT') return { version: 1, pdfs: [] };
    // 清单损坏或无法读取时不能当作新书架覆盖，否则分类和自定义标题都会丢失。
    if (error instanceof SyntaxError) throw new Error('请先修复 pdf/manifest.json：' + error.message);
    throw error;
  }
}

function comparePdfs(a, b) {
  const ta = String(a.added || ''), tb = String(b.added || '');
  if (ta !== tb) return ta < tb ? 1 : -1;
  return String(a.title || a.file).localeCompare(String(b.title || b.file), 'zh-Hans-CN');
}

async function writeManifest(root, manifest) {
  manifest.pdfs.sort(comparePdfs);
  await writeTextFile(root, path.join(root, 'pdf', 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}

// 与 pdf/reader.html 的文件名规则兼容。只转换路径，显示标题保留原字符。
async function uploadName(root, name, manifest) {
  if (!validName(name) || name.length > MAX_NAME_LENGTH) {
    throw new Error('请选择文件名合法、长度不超过 150 个字符的 .pdf 文件');
  }
  const title = name.slice(0, -4).trim();
  let stem = title.replace(/\s+/g, ' ').replace(/[^\w.\-\u4e00-\u9fff\u3000-\u303f（）()【】\[\] ]+/g, '_');
  if (/^[._]/.test(stem)) stem = 'PDF-' + stem; // 避免 Jekyll 跳过隐藏文件
  const [files, thumbs] = await Promise.all([entries(root, 'files'), entries(root, 'thumbs')]);
  const used = new Set([
    ...files.map(entry => entry.name.toLowerCase()),
    ...manifest.pdfs.map(item => item.file.slice(6).toLowerCase()),
    ...thumbs.map(entry => entry.name.toLowerCase().replace(/\.(png|webp)$/, '.pdf')),
  ]);
  for (let i = 1; i <= 1000; i++) {
    const suffix = i === 1 ? '' : ' (' + i + ')';
    const file = stem.slice(0, MAX_NAME_LENGTH - 4 - suffix.length) + suffix + '.pdf';
    if (!used.has(file.toLowerCase())) return { file: 'files/' + file, title: title + suffix };
  }
  throw new Error('文件名重复太多，请换一个名字');
}

function thumbNames(name) {
  const stem = name.slice(0, -4);
  return [stem + '.webp', stem + '.png']; // 正式书架优先用 WebP
}

export async function savePdfThumb(root, { file, mtimeMs, dataUrl }) {
  const { name } = await requirePdf(root, file, mtimeMs);
  const { buffer } = decodeImageDataUrl(dataUrl, { maxBytes: MAX_THUMB_BYTES, formats: ['png'] });
  const thumb = 'thumbs/' + name.slice(0, -4) + '.png';
  await writeBinaryFile(root, path.join(root, 'pdf', thumb), buffer);
  return { file, thumb };
}

/** 以实际文件为准，显示手动放入的 PDF。 */
export async function listPdfs(root) {
  const [files, manifest, thumbs] = await Promise.all([
    entries(root, 'files'), readManifest(root), entries(root, 'thumbs'),
  ]);
  const metaByFile = new Map(manifest.pdfs.map(item => [item.file, item]));
  const covers = new Set(thumbs.filter(entry => entry.isFile()).map(entry => entry.name));
  const pdfs = [];
  for (const { name } of files.filter(entry => entry.isFile() && validName(entry.name))) {
    const file = 'files/' + name;
    const meta = metaByFile.get(file) || {};
    const { size, mtimeMs } = await fs.stat(path.join(root, 'pdf', file));
    const cover = thumbNames(name).find(key => covers.has(key));
    pdfs.push({
      file,
      title: String(meta.title || '').trim() || name.slice(0, -4),
      category: String(meta.category || '').trim(),
      size,
      added: String(meta.added || '').trim() || todayIso(new Date(mtimeMs)),
      thumb: Boolean(cover),
      thumbPath: cover ? 'thumbs/' + cover : '',
      mtimeMs,
    });
  }
  return { pdfs: pdfs.sort(comparePdfs) };
}

export async function savePdf(root, { name, category = '', data }) {
  if (!Buffer.isBuffer(data) || data.length === 0) throw new Error('文件内容为空');
  if (data.length > MAX_PDF_BYTES) throw Object.assign(new Error('PDF 超过 100MB 上限'), { status: 413 });
  if (!/^%PDF-\d\.\d[\r\n]/.test(data.subarray(0, 9).toString('latin1')) ||
      !/%%EOF[\s\0]*$/.test(data.subarray(-1024).toString('latin1'))) {
    throw new Error('PDF 文件头或结束标记无效，请检查文件是否完整');
  }

  const manifest = await readManifest(root);
  const { file, title } = await uploadName(root, name, manifest);
  const abs = path.join(root, 'pdf', file);
  const entry = { file, title, category: metadataText(category), size: data.length, added: todayIso() };
  const { mtime } = await writeBinaryFile(root, abs, data, { exclusive: true });
  manifest.pdfs.push(entry);
  try {
    await writeManifest(root, manifest);
  } catch (error) {
    // 用户可能在保存清单期间从外部替换了同名文件，回滚前再确认版本。
    try {
      await requirePdf(root, file, mtime);
      await fs.unlink(abs);
    } catch (rollback) {
      throw new Error(error.message + '。无法撤销上传，请检查 pdf/' + file + '：' + rollback.message);
    }
    throw error;
  }
  return { ...entry, mtimeMs: mtime };
}

export async function updatePdfMeta(root, { file, mtimeMs, title, category }) {
  const { name, stat } = await requirePdf(root, file, mtimeMs);
  const manifest = await readManifest(root);
  let entry = manifest.pdfs.find(item => item.file === file);
  if (!entry) {
    // 手动拷入的文件第一次编辑时补进清单。
    entry = { file, title: name.slice(0, -4), category: '', added: todayIso(stat.mtime) };
    manifest.pdfs.push(entry);
  }
  entry.size = stat.size;
  if (title !== undefined) entry.title = metadataText(title) || name.slice(0, -4);
  if (category !== undefined) entry.category = metadataText(category);
  await writeManifest(root, manifest);
  return { ...entry, mtimeMs: stat.mtimeMs };
}

export async function deletePdf(root, { file, mtimeMs }) {
  const manifest = await readManifest(root);
  const { name, abs } = await requirePdf(root, file, mtimeMs);
  const backupDir = path.join(root, 'editor', '.backups', 'pdf-deleted');
  await assertSafePath(root, backupDir);
  await fs.mkdir(backupDir, { recursive: true });
  const prefix = new Date().toISOString().replace(/[:.]/g, '-') + '-' + randomUUID().slice(0, 8) + '__';
  const moved = [];
  try {
    // 先把文件与衍生封面移到同一批备份，再更新清单。任何一步失败都恢复已移动的文件。
    const thumbs = await entries(root, 'thumbs');
    const sources = [abs];
    for (const cover of thumbNames(name)) {
      if (thumbs.some(item => item.name === cover && item.isFile())) {
        sources.push(path.join(root, 'pdf', 'thumbs', cover));
      }
    }
    for (const source of sources) {
      const backup = path.join(backupDir, prefix + path.basename(source));
      await fs.rename(source, backup);
      moved.push({ source, backup });
    }
    const next = manifest.pdfs.filter(item => item.file !== file);
    if (next.length !== manifest.pdfs.length) await writeManifest(root, { ...manifest, pdfs: next });
  } catch (error) {
    const failed = [];
    for (const { source, backup } of moved.reverse()) {
      try {
        // 不要覆盖外部程序刚刚在原位置创建的同名文件。
        await assertSafePath(root, source);
        try {
          await fs.link(backup, source);
        } catch (linkError) {
          if (!['ENOTSUP', 'EPERM', 'ENOSYS'].includes(linkError.code)) throw linkError;
          await fs.copyFile(backup, source, fs.constants.COPYFILE_EXCL);
        }
        await fs.unlink(backup);
      } catch {
        failed.push(path.basename(backup));
      }
    }
    if (failed.length) {
      throw new Error(error.message + '。请从 editor/.backups/pdf-deleted/ 恢复 ' + failed.join('、'));
    }
    throw error;
  }
  return { file, backup: prefix + name };
}
