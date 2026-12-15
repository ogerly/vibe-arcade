# WH-004 — ARCH — Lokaler Dev-Server, Autosave & Wrangler

- **Status:** Entwurf — Abnahme offen
- **Stand:** 2026-12-15
- **Gültig für:** `tools/dev-server.mjs`, `tools/build.mjs`, `wrangler.toml`,
  `package.json`, `.assetsignore`, Schreibpfad in `index.html`

## Ziel

Zwei Betriebsmodi mit klarer Trennung:

| Modus | Erkennung | Schreiben | Oberfläche |
|---|---|---|---|
| **Lokal (Dev-Server)** | Meta `dev` + Host localhost/127.0.0.1 | `localStorage` **+** `games.js` (Autosave) | Deutsch, Aufnahme-UI/Formular aktiv, Status `#saveStatus` |
| **Datei** | `file://` oder statischer Server ohne API | nur `localStorage` | Deutsch, Aufnahme-UI aktiv, Export als Rückfall |
| **Live (Cloudflare)** | Meta `prod` (Build) | kein Schreiben, `localStorage` ignoriert | Englisch als Standard (DE/EN-Umschalter), nur `games.js` lesen, keine lokalen Werkzeuge |

## Schreibpfad (Autosave, nur lokal)

```
Formular-Submit / Löschen / Import
        └─ save()
             ├─ localStorage['vibearcade.v1']
             └─ 350 ms Debounce
                   └─ PUT /api/games  (JSON-Array)
                         └─ validateGames() → games.js.tmp → rename(games.js)
             └─ pagehide: keepalive-PUT, falls noch nicht gespeichert
```

- **Atomar:** Schreiben in `games.js.tmp`, danach `rename` — nie eine halbe Datei.
- **Validierung serverseitig:** Array von Objekten, `name` nicht leer,
  `url` beginnt mit `http(s)://`. Ungültig → HTTP 400, Datei bleibt unverändert.
- **Statusanzeige:** `#saveStatus` im Footer (lokal), z. B. `In games.js gespeichert`
  bzw. Fehlerhinweis mit Verweis auf Export.
- **Kein automatisches Committen:** Autosave schreibt nur die Datei; Versionierung
  bleibt ein bewusster `git commit`.
- **Datenfelder:** `description` (Deutsch) und `descriptionEn` (Englisch) werden
  mitgespeichert.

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
  `i18n.js`, `games.js` und `public/` hinein (Whitelist im Script, Pflichtdateien
  werden geprüft).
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

## Live-Verhalten

- Build setzt `<meta name="vibe-arcade-mode" content="prod">`.
- Ein Head-Skript setzt `html.prod`; CSS blendet `.local-only` sofort aus.
- Beim Start entfernt `index.html` alle `.local-only`-Elemente (Button
  „Spiel aufnehmen", Formular-Modal, Edit-Button, Export/Import/Reset,
  Statusanzeige). `openForm()` ist im Prod-Modus zusätzlich gesperrt.
- `load()` liefert im Prod-Modus immer `seed()` aus `games.js`; `save()` schreibt
  nicht.
- X-Hinweise bleiben sichtbar: Banner, Footer und Header-Follow-Button mit
  X-DM, `#vibearcade` und Profil.
- Sprache: Englisch als Standard, Umschalter DE/EN (Auswahl in
  `localStorage['vibearcade.lang']`); Beschreibungen aus `descriptionEn` mit
  Fallback auf `description`.

## Bewusste Grenzen

- Autosave ist **nur lokal**; die Live-Seite bleibt ohne Schreib-Endpunkt
  (Cloudflare-Assets sind statisch, kein KV/D1).
- Kein Live-Reload, kein Watcher — Browser neu laden genügt.
- `npm install` nötig für Wrangler; der Dev-Server selbst braucht nichts.
