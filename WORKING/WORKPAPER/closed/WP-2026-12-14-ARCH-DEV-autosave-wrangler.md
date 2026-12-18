# WP-2026-12-14-ARCH-DEV — Dev-Server, Autosave & Wrangler

- **BY:** — / opencode / opencode/deepseek-v4.1-flash-free / frontier
- **Status:** closed (2026-12-18)
- **TOPIC:** ARCH / DEV
- **Datum:** 2026-12-14
- **Auftrag:** Wrangler-Script anlegen und dokumentieren; lokale Datenänderungen
  automatisch in `games.js` schreiben; im Live-Betrieb Hinweis + Links zu
  GitHub-Issues bzw. X.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorherige Entscheidung (WH-003): Deployment manuell über Cloudflare, GitHub
  nur Code. **Kein Widerspruch:** Wrangler ergänzt den manuellen Upload, ersetzt
  ihn nicht zwingend; Live-Schreibzugriff bleibt bewusst aus.
- `games.js` bleibt einzige Datenquelle (WH-002) — Autosave schreibt dorthin,
  nicht in ein neues Format.

## Umgesetzt

1. **`tools/dev-server.mjs`** — zero-dependency Server: statische Auslieferung
   + `PUT /api/games` schreibt atomar (`*.tmp` → `rename`) nach `games.js`.
   Bindet nur an `127.0.0.1`; blockt `.env`, `.git`, `WORKING/`, `tools/` und
   Pfad-Ausbrüche. Serverseitige Validierung (Array, `name`, http(s)-`url`).
2. **`tools/build.mjs`** — baut `dist/` aus einer Whitelist
   (`index.html`, `games.js`).
3. **`wrangler.toml`** — `[assets] directory = "./dist"`; verifiziert per
   `wrangler deploy --dry-run` → **2 Dateien**.
4. **`package.json`** — Scripts `dev`, `build`, `deploy`, `preview`;
   `wrangler` als devDependency (installiert).
5. **`index.html`** — Modus-Erkennung lokal/Datei/Live, Autosave mit Debounce
   und Statusanzeige, Live-Balken mit Issue- und X-Link; `save()`-Aufrufe bei
   Submit/Löschen/Import auf `persist()` umgestellt.
6. **`.gitignore`** — `node_modules/`, `.wrangler/`, `dist/`.
7. **`.assetsignore`** — zusätzliche Absicherung (Root-Fall).
8. **Doku** — README (Lokale Entwicklung, Aufnehmen, Wrangler-Deploy,
   Projektstruktur), neues Whitepaper **WH-004**, WH-002/WH-003 ergänzt.

## Verifikation

| Test | Ergebnis |
|---|---|
| `node --check` für Inline-JS, Dev-Server, Build | ✅ |
| `GET /` bzw. `/games.js` | 200, korrekte MIME-Typen |
| `GET /.env`, `/WORKING/...`, `/tools/...`, `/%2e%65nv` | 403 |
| `PUT /api/games` mit `{…}` (kein Array) | 400, Datei unverändert |
| `PUT /api/games` mit gültigem Array | 200, `games.js` neu geschrieben |
| `games.js` nach Test | exakt wiederhergestellt, `git diff` leer |
| `npm run build` + `wrangler deploy --dry-run` | dist mit 2 Dateien |

## Entscheidungen

- **`dist/` statt Repo-Root als Assets-Quelle.** Grund: `.env` darf strukturell
  nie deploybar sein; Whitelist ist robuster als Ignore-Regeln.
- **Autosave nur lokal.** Live bleibt statisch (kein KV/D1); dort Issue/X als
  Schreibweg.
- **Kein Auto-Commit.** Autosave schreibt Dateien, Versionierung bleibt bewusst.

## Nachtrag: Vorschaubilder (2026-12-14)

- Konvention `public/images/{id}.png` (+ `.jpg`, `.jpeg`, `.webp`), Zuordnung
  ausschließlich über die Spiel-ID — keine Änderung an `games.js`.
- `index.html`: `coverImg()` rendert `<img class="thumb">`, `error`-Listener
  (Capture) probiert die Endungen durch und entfernt das Bild, wenn keine
  Datei existiert (Emoji bleibt).
- `tools/build.mjs`: `public/` in die Whitelist aufgenommen (recursive copy).
- Verifiziert: Dev-Server liefert `/public/images/shuto-edenfall.png` (200,
  `image/png`), fehlende Datei → 404; Build enthält `dist/public/images/…`.
- Deployt: 25 Spiele + Bild live.

## Offene Punkte

- Abnahme von **WH-004** durch den Owner.
- Nach `index.html`-Änderung: **neu deployen** (`npm run deploy` oder manuell),
  sonst zeigt die Live-Seite den alten Stand.
- Optional: `npm run deploy` gegen echte Cloudflare-Credentials testen.
- Optional: GitHub Actions für Deploy (setzt `CLOUDFLARE_API_TOKEN` als Secret voraus).

## Nächste Schritte

1. Abnahme WH-004.
2. Deploy der neuen `index.html` (Autosave-Balken ist live nur Hinweis).
3. Bei Bedarf CI-Deploy einrichten.

## Abschluss (2026-12-18)

- Alles umgesetzt und seit dem 14.12.2026 im täglichen Betrieb: Dev-Server
  mit Autosave nach `games.js`, Build (`tools/build.mjs`), Deployment über
  `npm run deploy` (Cloudflare Workers) — seitdem **30+ Deploys** in den
  Spiel-Batches 14.–18.12. ohne Zwischenfälle.
- Live-Checks in jedem Batch bestätigen die Kette: `games.js` → dist/ →
  Cloudflare → Produktionsseite.
- Workpaper geschlossen; Architektur-Wahrheit liegt in WH-001–WH-004.
