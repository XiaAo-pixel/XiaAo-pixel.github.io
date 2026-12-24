import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { jpeg, png } from './image-fixtures.mjs';

async function server(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'homepage-api-'));
  const script = fileURLToPath(new URL('../server.mjs', import.meta.url));
  const child = spawn(process.execPath, [script, '--no-open', '--root', root, '--port', '38670'], {
    cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'], timeout: 20000,
  });
  const stopped = once(child, 'close');
  t.after(async () => {
    child.kill();
    await stopped;
    await fs.rm(root, { recursive: true, force: true });
  });
  for await (const line of createInterface({ input: child.stdout })) {
    const base = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    if (!base) continue;
    async function api(route, body, status = 200, headers = {}) {
      const response = await fetch(base + '/__api/' + route, {
        method: body ? 'POST' : 'GET',
        headers: { 'Content-Type': 'application/json', 'X-Editor-Request': '1', ...headers },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      assert.equal(response.status, status, data.error || route);
      return data;
    }
    return { api, file: rel => path.join(root, rel) };
  }
  assert.fail('临时编辑器启动失败');
}

test('photo operations write the file and page together, preserving originals on replacement and removal', async t => {
  const { api, file } = await server(t);
  const id = 'gallery.html';
  await fs.writeFile(file(id), [
    '<main><div class="photo-wall"></div></main>',
    '<div class="photo-wall">',
    '  <figure><img src="assets/photos/old.jpg" srcset="small.webp 480w" sizes="240px" data-full="old.jpg"><figcaption>旧图</figcaption></figure>',
    '</div>',
  ].join('\n'));
  await fs.mkdir(file('assets/photos'), { recursive: true });
  await fs.writeFile(file('assets/photos/old.jpg'), 'old');
  const { page } = await api('page?id=' + id);
  const photo = { dataUrl: png, width: 123, height: 456 };
  const add = { type: 'addPhoto', wallEid: page.meta.photoLocations[0].wallEid, data: { caption: '新图' } };
  const body = { id, op: add, photo, baseHash: page.hash };
  const added = await api('operation', body);
  const first = added.page.meta.photoLocations[0].photos[0];
  assert.equal(first.src, added.uploaded.src);
  assert.deepEqual([first.width, first.height, first.caption], ['1', '1', '新图']);
  assert.equal((await fs.stat(file(first.src))).size, added.uploaded.size);
  assert.equal((await api('operation', body, 409)).conflict, true);
  await api('operation', { id, op: { ...add, wallEid: 'missing' }, photo }, 400);
  assert.deepEqual((await fs.readdir(file('assets/photos'))).sort(), ['old.jpg', path.basename(first.src)]);
  assert.equal(await fs.readFile(file(id), 'utf8'), added.page.source);

  const eid = added.page.meta.photoLocations[1].photos[0].eid;
  const changed = await api('operation', { id, op: { type: 'setFigure', eid }, photo });
  assert.equal(changed.page.meta.photoLocations[1].photos[0].src, changed.uploaded.src);
  assert.doesNotMatch(changed.page.source, /srcset|sizes|data-full|old\.jpg/);
  assert.equal(await fs.readFile(file('assets/photos/old.jpg'), 'utf8'), 'old');
  const removed = await api('operation', { id, op: { type: 'deleteElement', eid } });
  assert.equal(removed.page.meta.photos, 1);
  await fs.access(file(changed.uploaded.src));
});

test('wallpaper changes respect style conflicts and roll back failed saves, avatar requests are validated', async t => {
  const { api, file } = await server(t);
  const wallpaperImage = { dataUrl: jpeg };
  const css = ':root { --wallpaper: none; }';
  await fs.writeFile(file('style.css'), css);
  await api('theme', { wallpaperImage, baseHash: 'stale' }, 409);
  await api('theme', { wallpaper: 'assets/missing.jpg' }, 400);
  await api('theme', { wallpaper: '../outside.jpg' }, 400);
  await fs.writeFile(file('editor'), '阻止创建备份目录');
  await api('theme', { wallpaperImage }, 400);
  await assert.rejects(fs.access(file('assets/wallpaper.jpg')), { code: 'ENOENT' });
  assert.equal(await fs.readFile(file('style.css'), 'utf8'), css);
  await fs.unlink(file('editor'));
  const { theme } = await api('theme', { wallpaperImage });
  assert.equal(theme.wallpaper.url, 'assets/wallpaper.jpg');
  assert.match(await fs.readFile(file('style.css'), 'utf8'), /url\("assets\/wallpaper\.jpg"\)/);

  const avatar = { kind: 'avatar', dataUrl: jpeg };
  await api('upload', avatar, 403, { 'X-Editor-Request': '' });
  await api('upload', avatar, 403, { Origin: 'https://example.org' });
  await api('upload', avatar, 415, { 'Content-Type': 'text/plain' });
  await api('upload', { ...avatar, dataUrl: png }, 400);
  await assert.rejects(fs.access(file('assets/avatar.jpg')), { code: 'ENOENT' });
  const saved = await api('upload', avatar);
  assert.equal(saved.src, 'assets/avatar.jpg');
  assert.deepEqual(await fs.readFile(file(saved.src)), await fs.readFile(file(theme.wallpaper.url)));
});
