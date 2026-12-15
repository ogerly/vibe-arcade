# PROJEKT-READ — Vibe Arcade

Projektspezifische Anweisungen. **Wird von AAMS-Updates nie überschrieben.**
Ergänzt [`READ-AGENT.md`](./READ-AGENT.md) (AAMS-Kern).

## Was ist dieses Projekt?

Statische Single-Page-Sammlung von mit KI gebauten Spielen. Kein Build,
kein Backend, kein Framework. Zwei Anwendungsdateien:

- `index.html` — komplette App (HTML + CSS + JS inline)
- `games.js` — Daten als `window.GAMES`

Details: `WORKING/WHITEPAPER/WH-001` (Architektur), `WH-002` (Datenmodell),
`WH-003` (Deployment/Tooling).

## Lokale Konventionen

- **Sprache: Deutsch, ohne Gendern.** Keine Doppelpunkt-, Sternchen- oder
  Binnen-I-Formen. Normales Deutsch oder neutrale Formulierungen verwenden.
  Gilt für UI, Doku, Commits und Antworten.
- **Sprache (Doku):** Deutsch.
- **Deployment:** **Cloudflare Workers** — live unter
  https://vibe-arcade.onlinedemo44.workers.dev/. `npm run deploy` baut `dist/`
  (nur `index.html`, `games.js`, `public/images` als WebP) und lädt hoch.
  GitHub = Code-Ablage.
- **Datenfluss:** Modal → `localStorage` (`vibearcade.v1`) → Export
  `games.js` → Commit. Neue Seeds aus `games.js` werden beim Laden ergänzt.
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

Siehe `WORKING/WORKPAPER/WP-2026-12-14-BOOT-INIT-system-check.md`
(Abschnitte `open_questions` / `next_steps`).
