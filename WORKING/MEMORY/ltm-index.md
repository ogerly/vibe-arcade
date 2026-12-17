# LTM-Index — Vibe Arcade

Langzeit-Auditlog. Format: `# | Datum | Typ | BY | Datei | Inhalt`
Schwelle: 100 Einträge (Warnung ab 90). Modus: markdown (kein Vektorstore).

| # | Datum | Typ | BY | Datei | Inhalt |
|---|---|---|---|---|---|
| 9 | 2026-12-17 | ARCH | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-ARCH-AUTH-login-x-google-ohne-abo.md, WP-2026-12-17-ARCH-VOTE-voting-rangliste.md | Planung Login + Voting + Rangliste (noch nicht umgesetzt): Empfehlung eigene OAuth 2.0 (X + Google, PKCE) im bestehenden Worker mit signiertem HttpOnly-Session-Cookie und Cloudflare D1 — keine Abo-Kosten (Clerk/Auth0 wegen MAU-Grenzen abgelehnt; Passkeys/GitHub als gratis Fallback-Ergänzung). Voting: Tabelle votes (game_id, user_id gehasht, 1 Stimme pro Spiel), API POST/DELETE/GET im selben Worker, Herz-Button + Filter „Beliebteste" + Top-50-Rangliste mit 5-Min-Cache, Turnstile optional. Seite bleibt statisch ladbar (Progressive Enhancement). Wartet auf Owner-Entscheidungen (Like vs. Sterne, Registrierungen, GitHub/Passkey). |
| 8 | 2026-12-17 | RES | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-RES-INTAKE-4-chirostudio.md | Datenbestand 340 → 353: Fortsembly (Amiro, Fortnite-artig, Assembly/C++ via Astra 6.3, ~1 MB WASM) + 12 Spiele von Chiro Visuals (X @chirovisuals, chirostudio.xyz: Hushwater, Blackwater, Stickshatter, Night Shift, Kindle, Chime Cart, VFX Playground 2, Frog Ferry, Quiet Hours, Dune Carom, Lightwire — Modelle Gemini 4 Neon, MiniMax M4, Claude Opus 5, GPT Astra 6.3; QuietHours-Repo achrefelouafi/QuietHours) + Coin Legion (HiJump, japanisches Coin-Pusher-RPG). chirostudio.xyz: TLS-Handshake scheitert in Node/curl, Chrome braucht --ignore-certificate-errors. Neues Modell: MiniMax M4 + Claude Opus 5 (19 gesamt). Deploy 90500e67. |
| 7 | 2026-12-17 | RES | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-RES-INTAKE-3-patchgg-batch.md | Datenbestand 307 → 340: Storm Run (StarKnightt, Astra 6.3), Midnight Shift (Shinjuku-Nachtfahren, Astra 6.2+6.3), Maple Valley (枫溪谷), Supercell, Small Magic (1,1 Mio. Plays), Marigold — alle von blendi/patch.gg — plus 27 verifizierte patch.gg-Aufnahmen (Quarantine, KICKOFF, Splinter Kick, Tank Royale, Hold the Wall, Siege, GTA Santa Maria, Cinder Tide, Don't Look Away, Tidewater, APEX FORMULA 2026, Wizarder, UP!UP!UP!, Supermarket Brawl, Stress Test, Open Floor Plan, Stickman Ultra, gladiator, Spinforge Arena, Pathlo, Year Beast Hunter, Solar, Turbo Kart Rally, SuperTux, Ashen Vigil, INKWAVE, Brickfall). Übersprungen: nick/saltline (Kollision mit Saltline), Remixe, nicht verifizierte Slugs. patch.gg = Plattform für KI-gebaute Spiele (Remix-System, Patch-Client). |
| 6 | 2026-12-17 | RES | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-RES-SCRN-cover-screenshots.md | Screenshot-Aktion: alle 103 Einträge ohne Cover per Windows-Chrome-Headless aus WSL abgelichtet (--headless=new, 1280x800, virtual-time-budget, sharp zu 800x800 JPG nach public/images/{id}.jpg). Erster Durchlauf 96/103, Retry 7/7; Bildvarianz-Check (sharp stats) gegen Ladebildschirme. Danach 340/340 mit Cover. Chrome-Profil-Müll in .shots/ (ignoriert, .gitignore-Eintrag ergänzt); Lösen erst nach Prozess-Ende möglich. |
| 5 | 2026-12-17 | RES | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-RES-INTAKE-2-spiele-nachtrag.md | 8 Spiele ergänzt (307 gesamt): Susuki (Baylel Games, Rust/WebGPU-Pixel-Engine, 3 Demos), Linje 82 (Stockholm-Fähren, ChatGPT), Destruction Sandbox 3D (DeepSeek V4.1 Flash), animaJS (Max Liebscher, Wildlife-Labor), Castle Ravenloft (Fanprojekt), ArcRace (Quadcode-Promo), No Flat Ground (Split82/Jan Ilavsky, Astra 6.3; User-URL „no-flat-g" war unvollständig, korrekt: no-flat-ground), World of Oldcraft: The Broken Sky (Windows-Download, KI-Disclosure, Präzedenz Above the Forgotten Kingdom). Deploy 0e93d6d6. |
| 4 | 2026-12-17 | RES | opencode/qwen/qwen3.8-27b/lokal | WP-2026-12-17-RES-INTAKE-spiele-uebernahme-awesomelist.md | Datenbestand 100 → 299 Spiele: Zackson (Grokstar Games, city.grokstargames.xyz, Astra+Fable) + Abgleich gegen awesome-gpt-6.3-astra-games (215 Einträge, CC BY 4.0): 192 fehlende Spiele übernommen (DE/EN übersetzt), 6 nicht (Download-/Store-/Nicht-Browser-Einträge: c4-006, c5-003, c5-005, c11-001, c11-002, c11-003), 17 bereits vorhanden; dazu 7 Einzel-Zugänge (SlamClay, Nekomu, Iso-RPG-Engine, Meng To Room 07, Summit Valley, Northline). 137 Covers aus der Liste. Neue Modelle: Claude Fable, Claude Opus, Gemini, Gemini 4 Neon, Grok, Qwen; neues Genre MOBA. Deploy Version 3b8a959c, live geprüft. |
| 3 | 2026-12-16 | FLD | opencode/qwen/qwen3.8-27b/lokal | closed/WP-2026-12-16-FLD-DATA-*.md | Spiel-Batches 12-16:Maximum Suspension, Colossus, Astra 6.3 Creations, Atlas, Tenochtitlan, Citadel Downhill, Revelation, Koharu Village, Strada, Wishcraft (Bestand 12 → 100), jeweils Cover, Build, Deploy, WH-002-Update. |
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
