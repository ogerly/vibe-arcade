# LTM-Index — Vibe Arcade

Langzeit-Auditlog. Format: `# | Datum | Typ | BY | Datei | Inhalt`
Schwelle: 100 Einträge (Warnung ab 90). Modus: markdown (kein Vektorstore).

| # | Datum | Typ | BY | Datei | Inhalt |
|---|---|---|---|---|---|
| 2 | 2026-12-14 | ARCH | opencode/deepseek-v4.1-flash-free | WP-2026-12-14-ARCH-DEV-autosave-wrangler.md | Lokaler Dev-Server (`tools/dev-server.mjs`, `npm run dev`) schreibt Änderungen atomar nach `games.js`; Live-Modus zeigt Hinweis + GitHub-Issue/X. Build via `tools/build.mjs` nach `dist/`; Deploy via `wrangler` (`npm run deploy`), Assets-Quelle bewusst `dist/` (`.env` nie deploybar). |
| 1 | 2026-12-14 | INIT | opencode/deepseek-v4.1-flash-free | WP-2026-12-14-BOOT-INIT-system-check.md | AAMS-Bootstrap (on_first_entry). Repo „Vibe Arcade": statische Single-Page-Spielesammlung (index.html + games.js, kein Build/Backend). 12 Spiele, Datenmodell `window.GAMES`. Deployment **Cloudflare** (GitHub = nur Code-Ablage). Git-Repo per `git init` angelegt (Branch master, keine Commits, kein Remote). `.env` mit 4 Secrets, per `.gitignore` geschützt. Keine Lizenz für fremde Inhalte, keine Garantie. Drei Whitepapers (WH-001–003) angelegt, Abnahme offen. |

## Init-Block (Projektzusammenfassung)

**Was ist das Projekt?** Eine kuratierte, statische Sammlung KI-gebaute Spiele mit
three.js-Hintergrund, Filtern, Erfassungsmodal und Detailansicht.

**Schnittstellen:** Browser ↔ `localStorage` (Key `vibearcade.v1`);
Browser ↔ `games.js` (`window.GAMES`); Browser ↔ three.js-CDN; Browser ↔
YouTube-nocookie-Embeds; Community ↔ GitHub-Issues (`spiel-einreichen.yml`);
Auslieferung über Cloudflare.

**Verschachtelung:** Flache Struktur — 2 Anwendungsdateien im Root plus
`.github/ISSUE_TEMPLATE/`. Keine Unterprojekte, kein Monorepo, kein `WORKSPACE/`.

**Historie/Repos/Commits:** Repo `github.com/ogerly/vibe-arcade`, Branch `master`,
Initial-Commit 2026-12-14 (AAMS-Struktur + Projektdateien). Deployment davon
getrennt: manueller Upload auf Cloudflare Workers.

**Werkzeuge:** Passiver opencode-Kontext-Watcher schreibt `WORKING/LOGS/watcher.log`
(log-only, keine Injektion).
