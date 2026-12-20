// Vibe Arcade – Worker: dynamische og:/twitter:-Tags für X-Cards
//
// Bei `?spiel={id}` injiziert der Worker die Meta-Tags des Spiels in das
// <head> der Startseite (Titel, Beschreibung, og:image = Spiel-Cover).
// Alle anderen Anfragen gehen unverändert an die statischen Assets.
//
// games-data.mjs wird vom Build generiert (tools/build.mjs) — nicht anfassen.

import { GAMES } from './games-data.mjs';

const SITE = 'https://vibe-arcade.onlinedemo44.workers.dev';
const GAME_BY_ID = new Map(GAMES.map((g) => [g.id, g]));
const ID_RE = /^[a-z0-9][a-z0-9-]{0,90}$/;

// Meta-Tags kommen mit Anführungszeichen in HTML-Attribute → escapen.
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function ogTags(g) {
  const title = g.name + ' — Vibe Arcade';
  const desc = g.descriptionEn || g.description || '';
  const url = SITE + '/?spiel=' + encodeURIComponent(g.id);
  const img = SITE + '/public/images/' + g.id + '.webp';
  const meta = (name, content) => `<meta property="${name}" content="${esc(content)}">`;
  return (
    '\n' +
    meta('og:site_name', 'Vibe Arcade') +
    '\n' + meta('og:type', 'website') +
    '\n' + meta('og:title', title) +
    '\n' + meta('og:description', desc) +
    '\n' + meta('og:url', url) +
    '\n' + meta('og:image', img) +
    '\n' + meta('og:image:alt', title) +
    '\n' + meta('og:image:width', '600') +
    '\n' + meta('og:image:height', '600') +
    '\n' + meta('og:locale', 'en') +
    '\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:title" content="' + esc(title) + '">\n' +
    '<meta name="twitter:description" content="' + esc(desc) + '">\n' +
    '<meta name="twitter:image" content="' + esc(img) + '">\n'
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isIndex =
      request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html');
    const id = isIndex ? url.searchParams.get('spiel') : null;
    const game = isIndex && id && ID_RE.test(id) ? GAME_BY_ID.get(id) : undefined;
    if (!game) return env.ASSETS.fetch(request); // kein Spiel → Assets direkt

    const resp = await env.ASSETS.fetch(request);
    if (!resp.ok) return resp;
    const type = resp.headers.get('content-type') || '';
    if (!type.includes('text/html')) return resp;

    const html = await resp.text();
    const i = html.lastIndexOf('</head>');
    if (i === -1) return resp;
    const out = html.slice(0, i) + ogTags(game) + html.slice(i);

    const headers = new Headers(resp.headers);
    headers.delete('content-length');
    headers.delete('content-encoding');
    headers.set('cache-control', 'no-cache');
    return new Response(out, { status: resp.status, headers });
  }
};
