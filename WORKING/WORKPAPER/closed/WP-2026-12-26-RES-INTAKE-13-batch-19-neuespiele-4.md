# WP-2026-12-26-RES-INTAKE-13-batch-19-neuespiele-4 — Batch 19: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-26

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` einarbeiten: prüfen, ob sie schon
vorhanden sind; wenn nicht, übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 18 (WP-2026-12-25-RES-INTAKE-12): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Name, Kurzbeschreibung,
  Entwickler, KI-Modell, Genre, Code-/Social-Links — nichts erfinden),
  Eintrag ans Ende von `games.js` (DE + EN), Validierung, Cover,
  `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary, LTM,
  Commit + Push. `NEUESPIELE.txt` nicht committen.
- AAMS-Version geprüft: `_contract` AAMS/2.7.0 = `.aams-version` (2026-12-06).
- Vorab-Duplikat-Check (Bestand 673): `https://ski.djcows.com/` bereits
  vorhanden (`ski-simulator`, „Ski Simulator (dj cows)") → überspringen.

## Kandidaten (aus NEUESPIELE.txt, 9 Einträge)

1. https://rally.ui8.dev/ (@creativedash, „easy work for Opus 5.6")
2. https://ovnl.app/ (@mtttmmrmns, Niederlande 3D, Opus 5.6)
3. https://opencities.dev/ (3D-Städte, Open Source)
4. https://night-service-production.up.railway.app/ (@MaxMusing, Zombie-Shooter Toronto)
5. https://ski.djcows.com/ (**Duplikat**)
6. https://roadster-ny.pages.dev/ (@whatRanjuSaid, Roadster über New York)
7. https://highwater-jade.vercel.app/ (astra-3d-studio)
8. https://patch.gg/games/yippee/zuta-smena (@NPalinkasevic, Belgrader Taxifahrer)
9. https://sparrowpalace.tazz.games/ (@ItsMeTazzDev, Opus 5.6, Ein-Minuten-Browserspiele)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check (normalisierte URLs + IDs): nur `ski.djcows.com`
   (`ski-simulator`) dupliziert; alle 8 übrigen neu. `gh` nicht installiert,
   GitHub-Issues daher nicht per API geprüft (kein Teil des Auftrags).
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + JS-Shells, GitHub-API für
   OpenCities). Belege: rally.tsx-Kommentar, OVNL-og/JSON-LD, OpenCities-Repo
   `william-wei-zhu/opencities` (Homepage opencities.dev), Night-Service-Meta,
   Roadster-og („Made by Ranju and Alps"), Highwater-Meta, Žuta-Smena-JSON-LD
   (Autor @yippee, Genre Racing/Simulation), Sparrow-Palace-og.
4. [x] 8 neue Spiele in `games.js` übernommen (DE + EN, unbekannte Felder leer).
   Validierung 681/681/681, Genres 31, Modelle 30, Entwickler 411 → 419.
5. [x] Validierung 681/681/681 (nach Batch 19), Cover: 7/8
   (6 og-/Vorschau-Bilder + Night-Service-Titelbildschirm per
   Headless-Shell-Screenshot, 800×800 JPG; ohne Cover: `rally` —
   WebGL im Headless-Browser nicht rendernbar, Owner reicht den
   Screenshot manuell nach).
6. [x] `npm run deploy` (Version 55615ed3-8b9c-4302-85b8-c14136f0cdbc,
   gemeinsam mit Batch 20) + Live-Check: games.js 200 mit 685
   Einträgen, Cover 200 (nur rally 404, wie erwartet).
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [ ] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (8):** Rally (creativedash, Claude Opus 5.6), OVNL
  (Matt Timmermans, Claude Opus 5.6), OpenCities (william-wei-zhu,
  Open Source, GitHub verifiziert), Night Service (MaxMusing),
  Uptown & Straight Up (Ranju and Alps), Highwater (Astra Studio),
  Žuta Smena · Belgrade Taxi (yippee), Sparrow Palace
  (ItsMeTazzDev, Claude Opus 5.6).
- **Übersprungen (1):** ski.djcows.com — Duplikat `ski-simulator`.
- **Neue Entwickler (+8):** creativedash, Matt Timmermans,
  william-wei-zhu, MaxMusing, Ranju and Alps, Astra Studio, yippee,
  ItsMeTazzDev.
- **Deploy:** 55615ed3 (mit Batch 20); live geprüft.
- **Lernen:** Headless-Shell rendert WebGL-Szenen besser als voller
  Chromium mit `virtual-time-budget` (hängt); Rally rendert auch
  dort nicht (kein WebGL-Adapter) → Cover manuell nachreichen.

## Abschluss

- 2026-12-26 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
