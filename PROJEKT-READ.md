# PROJEKT-READ — Vibe Arcade

Projektspezifische Anweisungen. **Wird von AAMS-Updates nie überschrieben.**
Ergänzt [`READ-AGENT.md`](./READ-AGENT.md) (AAMS-Kern).

## Was ist dieses Projekt?

Statische Single-Page-Sammlung von mit KI gebauten Spielen. Kein Backend, kein
Framework. Drei Anwendungsdateien:

- `index.html` — komplette App (HTML + CSS + JS inline)
- `i18n.js` — UI-Texte für Deutsch/Englisch
- `games.js` — Daten als `window.GAMES` (inkl. `description` + `descriptionEn`)

Details: `WORKING/WHITEPAPER/WH-001` (Architektur), `WH-002` (Datenmodell),
`WH-003` (Deployment/Tooling).

## Lokale Konventionen

- **Sprache: Deutsch, ohne Gendern.** Keine Doppelpunkt-, Sternchen- oder
  Binnen-I-Formen. Normales Deutsch oder neutrale Formulierungen verwenden.
  Gilt für UI, Doku, Commits und Antworten.
- **Sprache (Doku):** Deutsch; README zweisprachig (`README.md` englisch,
  `README.de.md` deutsch). Öffentliche Seite startet auf Englisch, lokal Deutsch.
- **Deployment:** **Cloudflare Workers** — live unter
  https://vibe-arcade.onlinedemo44.workers.dev/. `npm run deploy` baut `dist/`
  (nur `index.html`, `i18n.js`, `games.js`, `public/images` als WebP) und lädt
  hoch. GitHub = Code-Ablage.
- **Datenfluss lokal:** Modal → `localStorage` (`vibearcade.v1`) + Autosave per
  `PUT /api/games` direkt in `games.js` (Dev-Server); ohne Dev-Server Export.
  Live ist die Seite read-only (kein Modal, kein localStorage).
- **i18n:** UI-Texte in `i18n.js`; Beschreibungen `description` (deutsch) und
  `descriptionEn` (englisch).
- **Duplikate:** gleicher `url` = Duplikat, wird abgelehnt/nicht importiert.
- **Neue Spiele:** Ablauf in `READ-AGENT.md` → „Neue Spiele aufnehmen".

## Lizenz & Haftung

- Gesammelte Spiele sind **fremde Werke** — dafür kann keine Lizenz vergeben werden.
- Eine Repo-Lizenz (falls gewünscht) gilt **nur für den Website-Code**, nicht für Inhalte.
- **Keine Garantie:** keine Zusicherung fehlerfreier Quellen, rein eine Sammlung.

## Sicherheit

- `.env` enthält Secrets (`HUGGINGFACE_API_KEY`, `GITHUB_API_TOKEN`,
  `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).
  **Werte niemals in Doku, Logs oder Memory übernehmen.**
- `.gitignore` schützt `.env`, `node_modules/`, `dist/` und `.wrangler/`.

## Tool-Detection (lokal)

- Aufrufendes Tool: **opencode** (Session-ID via `OPENCODE_SESSION_ID`).
- Passiver Kontext-Watcher schreibt `WORKING/LOGS/watcher.log`
  (log-only, keine Injektion). Nicht verändern.

## Offene Punkte

Konsolidiert im AAMS-Zwischenstand
`WORKING/WORKPAPER/closed/WP-2027-01-02-GOV-STATUS-zwischenstand-2027-01-02.md`
(Ist-Stand Batch 39, 1327 Spiele). Drei offene Workpapers, alle auf
Owner-Entscheidung wartend: `WP-2026-12-17-ARCH-AUTH-login-x-google-ohne-abo.md`,
`WP-2026-12-17-ARCH-VOTE-voting-rangliste.md` und
`WP-2026-12-28-RES-INTAKE-21-retro-playfloppy.md`. WH-003 und WH-004
sind Entwürfe mit offener Abnahme.
