#!/usr/bin/env node
// Liest games.js und schreibt den Cover-Grid-Markdown in beide READMEs
// zwischen <!-- grid:start --> und <!-- grid:end --> (jeweils ersetzt).
// Aufruf: node tools/readme-grid.mjs [anzahl]  (Standard 12, neueste zuerst)

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const N = Math.max(1, Number(process.argv[2]) || 12);

globalThis.window = {};
await import(join(ROOT, 'games.js'));
const games = globalThis.window.GAMES;

// Vorhandene Cover-Erweiterung je ID (Repo enthält png/jpg/webp je nach Quelle)
const imgDir = join(ROOT, 'public', 'images');
const files = new Set(await readdir(imgDir));
const extOf = id => ['webp', 'png', 'jpg', 'jpeg'].map(e => `${id}.${e}`).find(f => files.has(f));

// Neueste zuerst (added absteigend, dann Reihenfolge im Array)
const list = [...games].reverse()
  .sort((a, b) => (b.added || '').localeCompare(a.added || ''))
  .slice(0, N);

const repo = 'https://github.com/ogerly/vibe-arcade';
const base = `${repo}/raw/master/public/images`;
const live = 'https://vibe-arcade.onlinedemo44.workers.dev';

const cell = g => {
  const f = extOf(g.id);
  if (!f) return g.name; // kein Cover -> Text-Kachel
  return `[![${g.name}](${base}/${f})](${live}/?spiel=${encodeURIComponent(g.id)})`;
};
const rows = [];
for (let i = 0; i < list.length; i += 4) rows.push('| ' + list.slice(i, i + 4).map(cell).join(' | ') + ' |');
const count = games.length;
const table = `${rows.join('\n')}\n\n➡️ **[All ${count} games](${live})**`;

for (const file of ['README.md', 'README.de.md']) {
  const p = join(ROOT, file);
  let md = await readFile(p, 'utf8');
  const open = md.indexOf('<!-- grid:start -->');
  const close = md.indexOf('<!-- grid:end -->');
  if (open === -1 || close === -1) { console.error(`${file}: Grid-Marker fehlen`); process.exit(1); }
  md = md.slice(0, open + '<!-- grid:start -->'.length) + '\n' + table + '\n' + md.slice(close);
  await writeFile(p, md);
  console.log(`${file}: Grid mit ${list.length} Covern geschrieben`);
}
