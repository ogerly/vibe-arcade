#!/usr/bin/env node
// Vibe Arcade – lokaler Dev-Server (zero-dependency)
//
// Aufgabe:
//   1. statische Dateien aus dem Projekt-Root ausliefern
//   2. PUT /api/games  -> schreibt die übergebenen Spiele atomar in games.js
//
// Nur an Loopback gebunden (127.0.0.1) — kein Zugriff aus dem Netz.
// Start:  node tools/dev-server.mjs   (oder: npm run dev)
// Port:   PORT=8080 node tools/dev-server.mjs   (Default 8000)

import { createServer } from 'node:http';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const GAMES_FILE = join(ROOT, 'games.js');
const PORT = Number(process.env.PORT || 8000);
const HOST = '127.0.0.1';
const MAX_BODY = 5 * 1024 * 1024; // 5 MB reichen für tausende Spiele

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data), 'application/json; charset=utf-8');
}

/** Verhindert Pfad-Ausbrüche (../../etc/passwd) und Zugriff auf versteckte Dateien. */
function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const rel = decoded === '/' ? '/index.html' : decoded;
  const abs = normalize(join(ROOT, rel));
  if (abs !== ROOT && !abs.startsWith(ROOT + sep)) return null;
  if (abs === ROOT || abs.endsWith(sep)) return null;
  // Keine versteckten Dateien/Ordner (.env, .git, …) und kein Tooling ausliefern.
  const segments = abs.slice(ROOT.length + 1).split(sep);
  if (segments.some(s => s.startsWith('.'))) return null;
  if (['tools', 'node_modules', 'WORKING'].includes(segments[0])) return null;
  return abs;
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('Body zu groß')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function validateGames(input) {
  if (!Array.isArray(input)) throw new Error('erwartet wird ein Array');
  for (const [i, g] of input.entries()) {
    if (!g || typeof g !== 'object') throw new Error(`Eintrag ${i + 1} ist kein Objekt`);
    if (typeof g.name !== 'string' || !g.name.trim()) throw new Error(`Eintrag ${i + 1}: "name" fehlt`);
    if (typeof g.url !== 'string' || !/^https?:\/\//.test(g.url)) throw new Error(`Eintrag ${i + 1}: "url" ist keine http(s)-URL`);
  }
  return input;
}

function renderGamesFile(games) {
  const stamp = new Date().toISOString().slice(0, 10);
  return `// Vibe Arcade – game data
// Written by the local dev server (tools/dev-server.mjs) on ${stamp}.
// This file is the canonical source; the server updates it on save.
// Fields: see README.md. description = German, descriptionEn = English.

window.GAMES = ${JSON.stringify(games, null, 2)};
`;
}

async function handleSaveGames(req, res) {
  let data;
  try {
    const body = await readBody(req);
    data = validateGames(JSON.parse(body.toString('utf8')));
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err.message });
    return;
  }
  const out = renderGamesFile(data);
  const tmp = `${GAMES_FILE}.tmp`;
  try {
    await writeFile(tmp, out, 'utf8');
    await rename(tmp, GAMES_FILE); // atomar: nie eine halb geschriebene games.js
  } catch (err) {
    sendJson(res, 500, { ok: false, error: 'Schreiben fehlgeschlagen: ' + err.message });
    return;
  }
  sendJson(res, 200, { ok: true, count: data.length });
  console.log(`[${new Date().toISOString()}] games.js geschrieben (${data.length} Spiele)`);
}

const server = createServer(async (req, res) => {
  const url = req.url || '/';

  if (url.startsWith('/api/games')) {
    if (req.method === 'PUT') return handleSaveGames(req, res);
    if (req.method === 'GET') return sendJson(res, 200, { ok: true, endpoint: 'PUT /api/games' });
    return sendJson(res, 405, { ok: false, error: 'nur GET/PUT' });
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');

  const file = safePath(url);
  if (!file) return send(res, 403, 'Zugriff verweigert');

  try {
    const buf = await readFile(file);
    send(res, 200, buf, MIME[extname(file).toLowerCase()] || 'application/octet-stream');
  } catch {
    send(res, 404, 'Nicht gefunden');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Vibe Arcade Dev-Server: http://${HOST}:${PORT}`);
  console.log(`Autosave-Ziel: ${GAMES_FILE}`);
});
