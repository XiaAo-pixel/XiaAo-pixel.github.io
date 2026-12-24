// 原始目录用 file: 或简单 HTTP 服务器预览时没有 Jekyll，生成一份备用索引。
// 线上和主页助手直接用各自构建的 /assets/note-index.json，不依赖此快照。
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { getNotesIndex, noteIndexRows } from '../editor/lib/notes.mjs';

const root = new URL('../', import.meta.url);
const rows = noteIndexRows(await getNotesIndex(fileURLToPath(root))).map(row => JSON.stringify(row));
if (!rows.length) throw new Error('没有找到笔记，原有快照已保留');
await writeFile(new URL('assets/_note-index-preview.js', root), [
  '// 原始目录预览专用，运行 node scripts/build-note-index-preview.mjs 更新。请勿手改。',
  'window.xiaaoPreviewNotes = [',
  rows.join(',\n'),
  '];',
  ''
].join('\n'));
console.log(`已生成 ${rows.length} 篇笔记的本地预览索引`);
