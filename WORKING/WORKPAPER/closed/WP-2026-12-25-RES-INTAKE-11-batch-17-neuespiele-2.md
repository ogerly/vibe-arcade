# WP-2026-12-25-RES-INTAKE-11-batch-17-neuespiele-2 — Batch 17: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-25

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` abprüfen und einarbeiten.
`NEUESPIELE.txt` bleibt uncommitted (Owner-Bestätigung).

## RFL-Notiz

- Intake-Workflow wie Batch 16 (WP-2026-12-25-RES-INTAKE-10): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Name, Kurzbeschreibung,
  Entwickler, KI-Modell, Genre, Code-/Social-Links — nichts erfinden),
  Eintrag ans Ende von `games.js` (DE + EN), Validierung, Cover,
  `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary, LTM,
  Commit + Push. `NEUESPIELE.txt` nicht committen.
- AAMS-Version geprüft: `_contract` AAMS/2.7.0 = `.aams-version` (2026-12-06).
- GitHub-Issues per API geprüft: 0 offen.

## Kandidaten (aus NEUESPIELE.txt, 6 Einträge)

1. https://skillbay.dev/demos/medieval-knight-pov-battle/
2. https://raysynapse.com/ (Renderer, georgevibing/raysynapse)
3. https://ruhrside.com/play/?go=camper (Felix Rieseberg, Opus 5.6)
4. https://astra-games.ycombinator.com/g/hold-my-hand-chaos-run-18y
5. https://astra-games.ycombinator.com/g/yc-building-in-1900-k4 (@mernit)
6. https://openspires.com/sagrada (Sagrada Família, Barcelona)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] GitHub-Issues geprüft: 0 offen.
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + Body, GitHub-API).
4. [x] 6 neue Spiele in `games.js` übernehmen (DE + EN, unbekannte Felder leer).
5. [x] Validierung 594/594/594, Entwickler 390, Modelle 30; Cover: 2 og-Images + 4 Screenshots; 594/594 mit Cover, 0 verwaiste., Cover (og-Images + Screenshots).
6. [x] `npm run deploy` (Version 3378d1af-9535-457d-b260-70dd7967d4bc) + Live-Check: games.js 200 mit allen 6 neuen Einträgen, Covern 200, og-Tags bei `?spiel=ruhrside-camper` OK. + Live-Check.
7. [x] Doku: WH-002, README-Grid, WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/ + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (6):** Through the Slits (Skillbay, 72 Sekunden aus dem
  Ritterhelm, 50 Kämpfer, Motion Capture), RaySynapse (georgevibing,
  C++-Renderer für Echtzeit-3D, Tech-Demo), Ruhrside Camper (Felix
  Rieseberg, Claude Opus 5.6), Hold My Hand: Chaos Run (Michael
  Colson, GPT Astra 6.3), YC Building in 1900 (@mernit, GPT Astra
  6.3), Basílica de la Sagrada Família (OpenSpires, 3D-Tour).
- **Neue Entwickler (+4):** Felix Rieseberg, Michael Colson, mernit,
  OpenSpires (georgevibing bereits vorhanden).
- **Deploy:** 3378d1af-9535-457d-b260-70dd7967d4bc; live geprüft.
- **Lernen:** RaySynapse ist ein Renderer, kein Spiel — als Tech-Demo
  aufgenommen (Präzedenz: iso-rpg-engine). Ruhrside blockiert im
  Headless-Chromium mit GPU-Warnungsdialog; Screenshot trotz Dialog
  akzeptiert.

## Abschluss

- 2026-12-25 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
