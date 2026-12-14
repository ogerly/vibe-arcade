#!/usr/bin/env node
// Vibe Arcade – Build für Cloudflare Workers
//
// Kopiert ausschließlich die Auslieferungsdateien nach ./dist.
// Alles andere (.env, WORKING/, tools/, .git/ …) bleibt außen vor.
// Aufruf: npm run build   (wird von npm run deploy automatisch ausgeführt)

import { cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'dist');

// Whitelist: nur diese Einträge werden ausgeliefert.
const ENTRIES = ['index.html', 'games.js', 'public'];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const name of ENTRIES) {
  const src = join(ROOT, name);
  await stat(src); // wirft, wenn eine Pflichtdatei fehlt
  await cp(src, join(OUT, name), { recursive: true });
}

const files = await readdir(OUT);
console.log(`dist/ gebaut: ${files.join(', ')}`);
