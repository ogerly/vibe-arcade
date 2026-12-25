# WP-2026-12-25-RES-INTAKE-10-batch-16-issues-neuespiele — Batch 16: GitHub-Issues + NEUESPIELE.txt abgleichen, Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-25

## Auftrag (User)

1. Issues abrufen, das Spiel übernehmen und antworten, dass es übernommen ist.
2. Zusätzlich die Liste der neuen Spiele einarbeiten: `NEUESPIELE.txt`.
3. Alles sauber dokumentieren, committen und deployen.

## RFL-Notiz

- Intake-Workflow wie Batch 15 (WP-2026-12-24-RES-INTAKE-9): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Name, Kurzbeschreibung,
  Entwickler, KI-Modell, Genre, Code-/Social-Links — nichts erfinden),
  Eintrag ans Ende von `games.js` (DE + EN), Validierung, Cover,
  `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary, LTM,
  Commit + Push.
- AAMS-Version geprüft: `_contract` AAMS/2.7.0 = `.aams-version` (2026-12-06).

## Issues (Stand 2026-12-25, per GitHub-API geprüft)

- **#2 [Spiel] Sundial Strait** (Lz020316, 2026-12-24): Puzzle/Logikrätsel,
  https://lz020316.github.io/sundial-strait/#chart-4, Code
  https://github.com/Lz020316/sundial-strait, 18 Karten + tägliches Rätsel.
  Nicht im Bestand (574) → übernehmen, dann im Issue antworten und schließen.

## Kandidaten (aus NEUESPIELE.txt, 14 Einträge)

1. https://444-motion-studio.pages.dev/ (Opus 5.6 Motion Studio)
2. https://roqueos.com.br/jogos/mare-zero (Roque Ribeiro @R0qu3R1b31r0)
3. https://eclipse.al3d.chatgpt.site (Alex @alexfredo87, Nightclub-Demo, three.js)
4. https://play.bigsoccer.io/holidays
5. https://tidetown.chirostudio.xyz/ (Chiro Visuals, Opus 5.6, three.js)
6. https://www.samaote.com/ja/game/55man/ (Sam Aoteman @samaote)
7. https://living-pond.openai.chatgpt.site/
8. https://iamtechartist.com/life-cycle-of-a-star/ (Techartist)
9. https://vkhrystych.dev/ideas/big-butt-skateboarding/
10. https://osirisai.live/ (**Duplikat: `osiris`, Batch 6**)
11. https://gaussian-splat-lite.vercel.app/examples/#storm-meadow
12. https://web.wyzga.com/sanki90/
13. https://samg-coder.github.io/otherwake/ (SamG-Coder)
14. https://ligne-morte-arcade.openai.chatgpt.site/ (GPT-6.3 Astra, Zombie)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] GitHub-Issues abgerufen (API, Token aus `.env`): 1 offen (#2).
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + Body, GitHub-API).
4. [x] 14 neue Spiele in `games.js` übernommen (DE + EN, unbekannte Felder leer).
5. [x] Validierung 588/588/588, Entwickler 386, Modelle 30; Cover:
    9 og-Images + 5 Chromium-Screenshots (Ripple, Storm Meadow,
    Tidetown, Sanki ’90, Ligne Morte); 588/588 mit Cover, 0 verwaiste.
6. [x] `npm run deploy` (Version 10623534-e6a0-41ff-bd77-bd152100ecd1)
    + Live-Check: games.js 200 mit allen 14 neuen Einträgen, Covern
    200, og-Tags bei `?spiel=sundial-strait` OK.
7. [x] Doku: WH-002 (588/386/30), README-Grid (12 neu),
    WORKPAPER-INDEX, DIARY, LTM.
8. [x] Issue #2: Antwort „übernommen" (Kommentar 8059105320) + geschlossen
    (completed); danach 0 offene Issues.
9. [x] Commit + Push, Workpaper nach closed/.

## Ergebnis

- **Übernommen (14):** Sundial Strait (Issue #2, Lz020316, Puzzle,
  18 Karten + Daily), Opus 5.6 Motion Studio (m4lkxx, 18 Clips),
  Maré Zero (Roque Ribeiro, Claude Opus 5.6, Red-Light-Green-Light
  in 3D), Éclipse (Alex, three.js, Nachtclub), Big Soccer
  (Holidays-Beta, Shroom Falls), Tidetown (Chiro Visuals, Opus 5.6,
  21 Architekturstile), 55男 (Sam Aoteman, Tapioka-Bar), Ripple
  (lebendiger Koiteich), Life Cycle of a Star (Techartist, 7
  3D-Lektionen), Big Butt Skateboarding (vkhrystych, three.js),
  Storm Meadow (Gaussian Splat Lite, William Liu), Sanki ’90,
  Otherwake (SamG-Coder, Rust/WebGPU), Ligne Morte Arcade
  (GPT Astra 6.3, WebGPU, Saint-Martin).
- **Übersprungen (1):** OSIRIS (osirisai.live) — Duplikat, bereits
  `osiris` im Bestand. Ein Fremd-Token in der OSIRIS-Zeile der
  Liste wurde nicht übernommen und wird nicht dokumentiert.
- **Neue Entwickler (+5):** Lz020316, m4lkxx, Roque Ribeiro,
  William Liu, vkhrystych (Alex, Sam Aoteman, Techartist,
  Chiro Visuals und SamG-Coder bereits vorhanden).
- **Deploy:** 10623534-e6a0-41ff-bd77-bd152100ecd1; live geprüft.
- **Lernen:** WebGPU-Seiten brauchen im Headless-Chromium
  `--enable-unsafe-webgpu --use-angle=swiftshader`, sonst
  OFFLINE-Screen als Cover. Tidetown/Sanki ’90 bleiben trotz
  40-s-Budget auf dem Ladebildschirm (branded, akzeptiert).
  `gh` fehlt weiterhin → Issues per REST-API.

## Abschluss

- 2026-12-25 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
