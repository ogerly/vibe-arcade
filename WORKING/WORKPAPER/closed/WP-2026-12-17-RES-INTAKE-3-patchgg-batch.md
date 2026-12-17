# WP-2026-12-17-RES-INTAKE-3-patchgg-batch — Spiele-Nachtrag Batch 3 (Storm Run, Midnight Shift, patch.gg)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. Storm Run (starknightt) + Code-Repo
  2. Midnight Shift (zhenzhenliu-propel) + Code-Repo
  3. GTHTJSJ_YUKAIWEN (chatgpt.site, Modell-Link evalcases gpt-6-3-astra)
  4. Supercell (blendi, patch.gg)
  5. Small Magic (blendi, patch.gg)
  6. Marigold (blendi, patch.gg)
  7. patch.gg explorieren und weitere geeignete Spiele finden
- Getrenntes Workpaper für die Screenshot-Aktion folgt
  (Cover-Nachschub für Einträge ohne Vorschaubild).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger: RES-INTAKE (1) und RES-INTAKE-2 heute, beide closed. Gleicher
  Workflow. Blendi ist bereits vertreten (The Wandering House, Hydro).
- Keine Konflikte.

## Recherche

**User-Liste (6):**

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | Storm Run | StarKnightt | GPT Astra 6.3 | Fischerboot Mairi durch Nachtgewitter zum Leuchtturm-Hafen; three.js; Repo: „built by GPT-6.3 Astra in Codex"; Code-Repo |
| 2 | Midnight Shift | zhenzhenliu-propel | GPT Astra 6.2 + 6.3 | Nacht-Fahrspiel, fiktives Shinjuku (11,6 km, 90 Kreuzungen), 3 Autos, Free Roam + 3 Strecken; Blender/WebGPU; Code-Repo |
| 3 | Maple Valley (枫溪谷) | kevinyukaiwen | GPT Astra 6.3 | Radtour durch chinesisches Ahntal (chatgpt.site) |
| 4 | Supercell | Blendi | — | Tornado-Simulation (Markierungsteilchen, Feuchte, Verfolger-Ansicht), MIT/CC BY 4.0 |
| 5 | Small Magic | Blendi (+ rehan, pmar, nick) | — | Zauberer-Sandbox: 15 Sprüche, Boss Hyperion, Online-Duelle; 1,1 Mio. Plays |
| 6 | Marigold | Blendi | — | Gemütliches Messing-U-Boot im Tanggarten |

**patch.gg-Exploration (27 zusätzliche Aufnahmen, URL/Slug je verifiziert):**
Quarantine, KICKOFF, Splinter Kick, Tank Royale (chris/tank-game), Hold the
Wall, Siege (nick), GTA Santa Maria, Cinder Tide, Don't Look Away, Tidewater,
APEX FORMULA 2026 (avi-hacker/apex-formula-racing), Wizarder, UP!UP!UP!,
Supermarket Brawl, Stress Test (graybob/collision-sandbox), Open Floor Plan,
Stickman Ultra, gladiator, Spinforge Arena, Pathlo, Year Beast Hunter, Solar,
Turbo Kart Rally, SuperTux, Ashen Vigil, INKWAVE, Brickfall.

**Übersprungen (begründet):**
- `nick/saltline` („Saltline", 13K Plays) — Namenskollision mit bestehendem
  „Saltline" (realcodebear); Owner kann entscheiden.
- Small-Magic-Remixes (Eclipse, Grimoire Showdown u. a.) — Remixe, kein Original.
- `blendi/zombie-siege` — Slug existiert nicht (404), trotz Featured-Listing.
- Castlefall, Elevator Royale, Temple Fair Tycoon, 封神·破阵 — Slug im
  Discover-Fetch nicht erfasst, nicht geraten (nichts erfinden).

## Umsetzungs-Schritte

1. [x] Recherche (6 User-Links + patch.gg-Discover/Blendi-Katalog, 27 verifizierte Slugs inkl. Meta-Descriptions).
2. [x] 33 Einträge in `games.js` (DE + EN) → **340 Spiele**, IDs/URLs eindeutig.
3. [x] Deploy (Version `80e22d5c`), Live-Check: 340 Spiele, storm-run/small-magic live, Cover 200.
4. [x] WH-002, Diary, INDEX, LTM; Commit + Push.

## Offene Punkte

- Keine Covers für die 8 Einträge aus Batch 2 bei der Aufnahme → durch die
  Screenshot-Aktion (WP-…-RES-SCRN) abgedeckt; auch Batch 3 hat je Startseiten-
  Screenshot. patch.gg-Demos rendern teils erst nach Nutzereingabe — dann zeigt
  das Cover die Laden-/Menü-Ansicht.

## Abschluss

- Datenbestand 307 → 340 Spiele; Deploy live geprüft (Version `80e22d5c`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
