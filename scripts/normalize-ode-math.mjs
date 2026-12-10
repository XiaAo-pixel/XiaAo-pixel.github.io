// ODE authoring convention for GitHub Pages (kramdown/GFM):
// $$...$$ inline; blank lines around standalone $$ display fences.
// Literal pipes in inline math can become GFM tables BEFORE math parsing.
// Keep this scoped to ODE; never rewrite another course or the original scans.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function normalizeOdeMath(source) {
  const text = source.replace(/\r\n/g, '\n');
  const math = /\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\\r\n])+\$/g;
  const normalized = text.replace(math, (token) => {
    const width = token.startsWith('$$') ? 2 : 1;
    const body = token.slice(width, -width)
      .replace(/\\\|/g, '\\Vert ')
      .replace(/\|/g, '\\vert ')
      .replace(/[ \t]+(?=\n)/g, '');
    return `$$${body}$$`;
  });
  // A blockquote's blank line must keep its '>' to avoid ending the quote.
  const lines = normalized.split('\n');
  const output = [];
  let display = false;
  const blank = (line) => line == null || /^[\s>]*$/.test(line);
  for (let i = 0; i < lines.length; i += 1) {
    const fence = lines[i].match(/^([ \t]*(?:>[ \t]*)*)\$\$[ \t]*$/);
    if (!fence) {
      output.push(lines[i]);
      continue;
    }
    const spacer = fence[1].trimEnd();
    if (!display && !blank(output.at(-1))) output.push(spacer);
    output.push(lines[i]);
    if (display && !blank(lines[i + 1])) output.push(spacer);
    display = !display;
  }
  if (display) throw new Error('Unclosed display math fence');
  return output.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../notes/ode/_source/', import.meta.url));
  const write = process.argv.includes('--write');
  let changes = 0;
  for (const name of (await fs.readdir(root)).filter((name) => name.endsWith('.md')).sort()) {
    const file = path.join(root, name);
    const before = await fs.readFile(file, 'utf8');
    const after = normalizeOdeMath(before);
    if (after !== before) {
      changes += 1;
      if (write) await fs.writeFile(file, after, 'utf8');
      console.log(`${write ? 'normalized' : 'needs normalization'}: ${name}`);
    }
  }
  console.log(`${changes} file(s) ${write ? 'normalized' : 'need normalization'}`);
  if (changes && !write) process.exitCode = 1;
}
