# WP-2026-12-17-RES-INTAKE-2-spiele-nachtrag — Spiele-Nachtrag Batch 2 (8 Links)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):** 8 neue Links aufnehmen (DE + EN):
  1. https://susuki.baylel.games/ + Code: https://github.com/Baylel-Games/susuki
  2. https://linje82.erik496369.chatgpt.site/ + Code: https://github.com/erikolsson/linje-82
  3. https://bench-portal.pages.dev/games/total-destruction-sandbox-deepseek-v41-flash/
  4. https://maxliebscher.github.io/animaJS/ + Code: https://github.com/maxliebscher/animaJS
  5. https://justinrestaino.com/explorations/castle-ravenloft/
  6. https://promo.quadcode.ai/static/race/index.html
  7. https://split82.itch.io/no-flat-g
  8. https://witnesstodark.itch.io/the-broken-sky + Code: https://github.com/witnesstodark/broken-sky

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger heute: WP-2026-12-17-RES-INTAKE-spiele-uebernahme-awesomelist
  (closed, 100 → 299 Spiele). Gleicher Workflow, kein Konflikt.
- itch.io-Links: prüfen, ob im Browser spielbar (Sammelzweck); sonst
  Kennzeichnung.

## Recherche

| # | Spiel | Entwickler | Modell | Genre | Notiz |
|---|---|---|---|---|---|
| 1 | Susuki (susuki.baylel.games) | Baylel Games | — | Tech-Demo, Action, Racing | Agentenfreundliche Pixel-Art-Engine (Rust + WebGPU); 3 Browser-Demos (The Field, Rainstrike, Aegean Rally); Code-Repo |
| 2 | Linje 82 | erikolsson | ChatGPT | Simulation | Stockholm-Fähren-Simulator (Slussen → Skeppsholmen → Gröna Lund), OSM-Kartenbasis; Code-Repo |
| 3 | Destruction Sandbox 3D | — | DeepSeek V4.1 Flash | Action, Sandbox | Zerstörungs-Sandbox; Modell laut URL-Slug (bench-portal) |
| 4 | animaJS | Max Liebscher | — | Tech-Demo, Simulation | Wildlife-Labor (MIT, 63 Modelle, Habitats/Wetter/Jahreszeiten); Code-Repo |
| 5 | Castle Ravenloft | Justin Restaino | — | Exploration, Adventure | Schloss-Erkundung, inoffizielles Fanprojekt nach „Curse of Strahd", nur Computer |
| 6 | ArcRace | Quadcode | — | Racing | Promo-Racing-Spiel (quadcode.ai); Angaben spärlich |
| 7 | No Flat Ground | Split82 (Jan Ilavsky, Beat-Saber-Erfinder) | GPT Astra 6.3 | Racing, Sport | Urbaner Downhill, 427 m fiktives Genua, HTML5 im Browser; Korr. der User-URL: „no-flat-g" + „round" = `no-flat-ground`; AI-Disclosure: Astra 6.3 Großteil der Entwicklung, Suno/Nano Banana |
| 8 | World of Oldcraft: The Broken Sky | Stefan 3D AI | — | RPG, MMO, Open World | Fantasy-MMORPG, KI-unterstützt (eigene Disclosure), Windows-Download 2,6 GB, in Entwicklung; Code-Repo. Aufnahme als Download-Spiel (Präzedenz: Above the Forgotten Kingdom) |

## Umsetzungs-Schritte

1. [x] Recherche je Link (alle 8 erreicht; „no-flat-g" → `no-flat-ground` korrigiert).
2. [x] 8 Einträge in `games.js` (DE + EN) → **307 Spiele**, IDs/URLs eindeutig.
3. [x] Deploy (Version `0e93d6d6`), Live-Check: 307 Spiele, susuki + no-flat-ground live.
4. [x] WH-002, Diary, INDEX, LTM; Commit + Push.

## Offene Punkte

- Keine Covers für diese 8 Einträge (Karten zeigen Emoji-Platzhalter).

## Abschluss

- Datenbestand 299 → 307 Spiele; Deploy live geprüft (Version `0e93d6d6`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
