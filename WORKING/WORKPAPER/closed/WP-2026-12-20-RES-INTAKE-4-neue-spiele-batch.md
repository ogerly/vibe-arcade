# WP-2026-12-20-RES-INTAKE-4-neue-spiele-batch — Batch 10: 7 neue Kandidaten vom Owner

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-20
- **Auftrag (User):** „neue spiele? schau mal was wir noch nicht haben." — 7 Links:
  1. Hearth & Levy (SamG-Coder, X-Post + GitHub-Repo)
  2. RUPTURE (rupture.al3d.chatgpt.site, Alex @alexfredo87, Astra 6.3 + three.js)
  3. Old London Bridge 1600 (old-london-bridge-1600.denis-shiryaev.chatgpt.site)
  4. GRAND BOAT (grand-boat-web.pages.dev/play, @GRANDBOAT60, X-Video)
  5. Tidal Relay (raysynapse.com/tidal-relay, georgevibing, Cover aus Repo)
  6. Messy Cat (messycat.balaenastudio.com)
  7. Little City (littlecity.io)

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (.agent.json + PROJEKT-READ.md) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Batches 1–9 (100 → 458) alle closed; Intake-Workflow wie INTAKE-2.
- SamG-Coder ist bereits im Bestand (ProcThreeTree, Isometric RPG Engine) —
  Hearth & Levy ist ein anderes Projekt, kein Duplikat.
- georgevibing ist bereits im Bestand (somewhere-in-the-clouds); Tidal Relay
  ist ein neues Spiel aus dem RaySynapse-Repo.
- Precedent World of Oldcraft: Download-only-Spiel wird mit Hinweis in der
  Beschreibung aufgenommen — gilt hier für Hearth & Levy (Windows-only).

## Recherche (jeweils live geprüft am 2026-12-20)

1. **Hearth & Levy** (SamG-Coder): „A medieval real-time strategy game where
   every soldier has a home." C++/Vulkan/TreeGen, LAN-Mehrspieler bis 4
   Städte, 0.1 Alpha **nur Windows-Download** (hearth-and-levy-win64.zip,
   AVX2 + Vulkan 1.4 nötig). Kein Browser-Build → wie World of Oldcraft mit
   Download-Hinweis aufgenommen; url = Release-Seite, code = Repo.
2. **RUPTURE — Midnight Court** (rupture.al3d.chatgpt.site): „Fight through
   five waves in a rain-soaked courtyard. Run along walls, throw your enemies
   and strike in slow motion." First-Person-Combat, Touch + KB/Maus. Alex
   @alexfredo87; laut Entwickler „made with Astra 6.3 and @threejs".
   Offizielles og:image: rupture.jpg (1200 px) — als Cover.
3. **Old London Bridge · 1600** (Denis Shiryaev): „Step into Peter Jackson's
   view of Old London Bridge around 1600. Cross the Thames through the timber
   shops and gatehouses of Elizabethan London." .chatgpt.site → Modell „ChatGPT"
   (wie bei angkot-balap).
4. **GRAND BOAT 1.0** (@GRANDBOAT60): Boot-Racing-Simulator (Rennboote,
   „Ver.1.0 / 通信対戦・有料購入なし"), japanisch, Spieler-Entwicklungsmodus
   (Rennfahrer aufziehen, Punkte), Trainingsmenü, Touch + Desktop. X-Video als
   Video-Link.
5. **Tidal Relay** (georgevibing / RaySynapse): „Steer with the arrow keys,
   tow buoys home and press Space to dash through a wave. Each new buoy makes
   the line worth more and harder to defend." C++23-Renderer (Direct3D 12 +
   WebGPU), Browser-Version auf raysynapse.com. Cover: Repo-Media
   tidal-relay.webp (Owner-Link).
6. **Messy Cat** (Balaena Studio, koreanisch): „1st-Person cat game — drop
   cups and stamp paint pads around the house while dodging your human."
   Modi: 3-Minuten-Challenge, Unlimited, Peace (ohne Zeitdruck/Verfolgung).
   3D-Web-Game, PC + Mobile.
7. **Little City** (Derek Yao, via schema.org): „A hand-drawn town diorama
   builder, free in your browser. Place a few blocks, watch them turn into a
   town, then watch it come to life." Haus neben Turm → Kapelle, 4 Blöcke am
   Meer → Leuchtturm; Einwohner zogen ein, Markt, Hochzeit; 9 Sprachen.
   Trailer: littlecity.io/preview.mp4.

## Umsetzungs-Schritte

1. [x] Alle 7 Kandidaten recherchieren + Duplikat-Check (0 Treffer).
2. [x] Einträge in `games.js` (DE + EN) → **465 Spiele**, IDs/URLs eindeutig.
3. [x] Cover: rupture.jpg (offizielles og:image), tidal-relay.webp +
   market-square.webp (Repo-Media, Owner-Links) als Bild-Downloads;
   Screenshots: old-london-bridge-1600, grand-boat (2. Versuch, 90 s Budget),
   messy-cat, little-city. **465/465 mit Cover.**
4. [x] Validierung, Deploy (Version `001bff72`), Live-Check: 465 Spiele,
   Cover 200.
5. [x] README-Grid aktualisiert (12 neueste Covern).
6. [x] WH-002, Diary, INDEX, LTM; Workpaper nach closed/; Commit + Push.

## Offene Punkte

- Grand Boat: nur Initial-Screen (Titelmenü) im Screenshot — Seite lädt
  5,7 MB, erster Durchlauf ging per Timeout verloren.
- Tidal Relay + Little City: Trailer/Preview-Videos in `videos` aufgenommen
  (Little City: offizielles preview.mp4).

## Abschluss

- Datenbestand 458 → 465 Spiele; Deploy live geprüft (Version `001bff72`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
- Bemerkung: Hearth & Levy ist der erste rein native (Windows-Download-)
  Eintrag nach World of Oldcraft — url zeigt auf die Release-Seite,
  Beschreibung mit Download-Hinweis.
