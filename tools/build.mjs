#!/usr/bin/env node
// Vibe Arcade – Build für Cloudflare Workers
//
// Kopiert ausschließlich die Auslieferungsdateien nach ./dist.
// Alles andere (.env, WORKING/, tools/, .git/ …) bleibt außen vor.
// Vorschaubilder aus public/images/ werden auf 600×600 WebP verkleinert.
// Aufruf: npm run build   (wird von npm run deploy automatisch ausgeführt)

import { cp, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'dist');

// Vorschaubilder: quadratisch, WebP, für Karten ausreichend groß.
const THUMB_SIZE = 600;
const THUMB_QUALITY = 82;
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

// Whitelist: nur diese Einträge werden ausgeliefert.
const ENTRIES = ['index.html', 'i18n.js', 'games.js', 'public'];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const name of ENTRIES) {
  const src = join(ROOT, name);
  await stat(src); // wirft, wenn eine Pflichtdatei fehlt
  await cp(src, join(OUT, name), { recursive: true });
}

// Veröffentlichung: Modus auf prod setzen (lokale Werkzeuge/Formular nur lokal).
const indexPath = join(OUT, 'index.html');
const html = await readFile(indexPath, 'utf8');
const builtHtml = html.replace(
  'name="vibe-arcade-mode" content="dev"',
  'name="vibe-arcade-mode" content="prod"'
);
if (builtHtml === html) {
  throw new Error('Build: Modus-Meta-Tag fehlt in index.html');
}
await writeFile(indexPath, builtHtml);

// Nach dem Kopieren: Bilder optimieren (nur in dist/, Originale bleiben im Repo).
const imgDir = join(OUT, 'public', 'images');
let optimized = 0, savedBytes = 0;
try {
  const files = await readdir(imgDir);
  for (const file of files) {
    const src = join(imgDir, file);
    const info = await stat(src);
    if (!info.isFile()) continue;
    const ext = extname(file).toLowerCase();
    if (!IMAGE_EXT.has(ext)) continue;

    const id = file.slice(0, file.length - ext.length);
    const target = join(imgDir, `${id}.webp`);
    const tmp = `${target}.tmp`;
    try {
      const out = await sharp(src)
        .resize(THUMB_SIZE, THUMB_SIZE, { fit: 'cover', position: 'centre' })
        .webp({ quality: THUMB_QUALITY })
        .toFile(tmp);
      await rm(target, { force: true });
      await rename(tmp, target);
      if (src !== target) await rm(src, { force: true });
      optimized++;
      savedBytes += Math.max(0, info.size - out.size);
    } catch (err) {
      await rm(tmp, { force: true });
      console.warn(`  ! ${file} nicht optimiert: ${err.message}`);
    }
  }
} catch {
  // Kein public/images/ vorhanden – nichts zu tun.
}

// Spiele-Daten für den Worker (og:-Tags): nur id/name/Beschreibungen.
// games-data.mjs ist ein Build-Artefakt (gitignored), wird von worker.js
// beim Deploy gebundelt.
const { createRequire } = await import('node:module');
const require = createRequire(import.meta.url);
globalThis.window = {};
require(join(ROOT, 'games.js'));
const GAMES = globalThis.window.GAMES;
const dataLines = GAMES.map(
  (g) => '  ' + JSON.stringify({
    id: g.id,
    name: g.name,
    description: g.description || '',
    descriptionEn: g.descriptionEn || '',
  })
);
await writeFile(
  join(ROOT, 'games-data.mjs'),
  '// Generiert von tools/build.mjs — nicht von Hand bearbeiten.\n' +
  'export const GAMES = [\n' + dataLines.join(',\n') + '\n];\n'
);
console.log(`games-data.mjs: ${GAMES.length} Spiele (für worker.js)`);

const files = await readdir(OUT);
console.log(`dist/ gebaut: ${files.join(', ')}`);
if (optimized) {
  const mb = n => (n / 1024 / 1024).toFixed(1).replace('.', ',');
  console.log(`  ${optimized} Vorschaubild(er) auf ${THUMB_SIZE}px WebP optimiert (≈ ${mb(savedBytes)} MB gespart)`);
}
