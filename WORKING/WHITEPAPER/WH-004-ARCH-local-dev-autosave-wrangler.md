# WH-004 — ARCH — Lokaler Dev-Server, Autosave & Wrangler

- **Status:** Entwurf — Abnahme offen
- **Stand:** 2026-12-14
- **Gültig für:** `tools/dev-server.mjs`, `tools/build.mjs`, `wrangler.toml`,
  `package.json`, `.assetsignore`, Schreibpfad in `index.html`

## Ziel

Zwei Betriebsmodi mit klarer Trennung:

| Modus | Erkennung | Schreiben | Hinweis |
|---|---|---|---|
| **Lokal** | `location.hostname` ∈ localhost/127.0.0.1/::1 | `localStorage` **+** `games.js` (Autosave) | grüner Balken „Lokaler Modus" |
| **Datei** | `file://` | nur `localStorage` | „Autosave aus – `npm run dev`" |
| **Live** | alles andere (Cloudflare) | nur `localStorage` | gelber Balken + Issue-/X-Link |

## Schreibpfad (Autosave)

```
Formular-Submit / Löschen / Import
        └─ persist()
             ├─ save()            → localStorage['vibearcade.v1']
             └─ queueWrite()      → 350 ms Debounce
                   └─ PUT /api/games  (JSON-Array)
                         └─ validateGames() → games.js.tmp → rename(games.js)
```

- **Atomar:** Schreiben in `games.js.tmp`, danach `rename` — nie eine halbe Datei.
- **Validierung serverseitig:** Array von Objekten, `name` nicht leer,
  `url` beginnt mit `http(s)://`. Ungültig → HTTP 400, Datei bleibt unverändert.
- **Statusanzeige:** `#sync` im Modus-Balken (`speichert…` / `gespeichert ✓` /
  Fehlertext). Fehlerfall ist typisch: kein Dev-Server (`python -m http.server`).
- **Kein automatisches Committen:** Autosave schreibt nur die Datei; Versionierung
  bleibt ein bewusster `git commit`.

## Dev-Server (`tools/dev-server.mjs`)

- Zero-Dependency, Node ≥ 18, ES-Modul.
- Bindet **nur** an `127.0.0.1` (Default-Port 8000, via `PORT` änderbar).
- Statische Auslieferung aus dem Repo-Root mit MIME-Map.
- **Schutz:** Pfad-Ausbruch-Prüfung (`../../`), Ablehnung aller versteckten Pfade
  (`.env`, `.git`, …) und von `tools/`, `WORKING/`, `node_modules/`.
- `PUT /api/games` Body-Limit 5 MB; `GET /api/games` liefert Endpunkt-Info;
  andere Methoden → 405.
- Auslieferung von `games.js` nach erfolgreichem Schreiben ist sofort aktuell
  (kein Cache: `Cache-Control: no-store`).

## Build & Deployment (`tools/build.mjs`, `wrangler.toml`)

- `npm run build` löscht `dist/` und kopiert **ausschließlich** `index.html`,
  `games.js` und `public/` hinein (Whitelist im Script, Pflichtdateien werden geprüft).
- Anschließend werden alle Bilder aus `public/images/` per `sharp` auf 600×600 px
  zugeschnitten und als WebP (Qualität 82) nach `dist/public/images/{id}.webp`
  geschrieben; die Originale werden aus `dist/` entfernt und bleiben im Repo.
- `sharp` ist deshalb `devDependency`; ohne `npm install` bricht der Build ab.
- `wrangler.toml`: `[assets] directory = "./dist"` — Wrangler liest nur `dist/`.
- `npm run deploy` = `build` + `wrangler deploy`; `npm run preview` = `build` +
  `wrangler dev`.
- **Sicherheitsprinzip:** Es wird nie der Repo-Root als Assets-Verzeichnis
  verwendet. `.env`, `WORKING/`, `tools/` sind damit strukturell ausgeschlossen.
  `.assetsignore` bleibt als zweite Absicherung bestehen.
- Verifiziert: `wrangler deploy --dry-run` liest **2 Dateien** aus `dist/`.

## Live-Hinweis in der UI

Außerhalb von localhost/`file://` erscheint ein Balken mit:
- Hinweis, dass Änderungen nur im Browser bleiben,
- Link zum GitHub-Issue-Formular,
- Link zu X (`https://x.com/online_dem51647`).

Nach dem Speichern im Live-Modus erscheint zusätzlich ein Toast.

## Bewusste Grenzen

- Autosave ist **nur lokal**; die Live-Seite bleibt ohne Schreib-Endpunkt
  (Cloudflare-Assets sind statisch, kein KV/D1).
- Kein Live-Reload, kein Watcher — Browser neu laden genügt.
- `npm install` nötig für Wrangler; der Dev-Server selbst braucht nichts.
