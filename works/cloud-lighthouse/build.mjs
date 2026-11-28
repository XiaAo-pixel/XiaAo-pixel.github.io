import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
const result = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['es2020'], write: false, legalComments: 'inline' });
const template = await readFile('src/page.html', 'utf8');
const css = await readFile('src/style.css', 'utf8');
await writeFile('index.html', template.replace('/* APP_STYLES */', css).replace('/* APP_SCRIPT */', () => result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')));
console.log('Built index.html — standalone, offline-ready.');
