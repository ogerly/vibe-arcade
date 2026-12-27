# WP-2026-12-27-RES-INTAKE-18-batch-24-neuespiele-9 — Batch 24: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-27

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 23: Duplikat-Check (normalisierte URL + ID
  + Host-/Produkt-Check), Recherche je Spiel (Meta/og/JSON-LD, nichts
  erfinden), Eintrag ans Ende von `games.js` (DE + EN), Validierung,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push. `NEUESPIELE.txt` nicht committen.
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).
- ID `fall-line` ist bereits belegt (Claude-Artifact, Snowboard/Ski) —
  für gavi.github.io/fall-line (Longboarding) eigene ID wählen.

## Kandidaten (aus NEUESPIELE.txt, 25 Einträge)

1. https://fast-and-serious.vercel.app/ (@vivek_naskar, Racing, „in blood")
2. https://roqueos.com.br/jogar/roquecraft (RoqueCraft, Voxel-3D, Multiplayer)
3. https://etna.ohscene.com/ (@0xnickonchain, Skifahren am Ätna, Opus 5.6)
4. https://ssoul.studio/solo (@ektelligence, Mad-Max-Stil, Opus 5.6) — DUPLIKAT `solo-soul`
5. https://black-salt-convoy.vercel.app/ — ggf. dasselbe wie (4), prüfen
6. https://gavi.github.io/fall-line/ (@neogaru, Fall Line, Astra 6.3, WebGPU)
7. https://sweetroam.com/ (@heyproject7, Seoul spazieren/U-Bahn)
8. https://dan.dev/chess-new/ (@dandotdev_, animiertes Schach, Astra 6.3)
9. https://furka.alexmichael.net/ — DUPLIKAT `furka`
10. https://patch.gg/games/jakey/climb (@jakeackerm, Opus 5.6, El Capitan)
11. https://fly.pieter.com/ (@levelsio, Astra 6.3, Flugsimulator 2.0)
12. https://game.nishiibe.com/ochibo2/ (keine Angaben)
13. https://dp.eray.top/ (@erayemao, Deep Space, 1.024 Systeme)
14. https://living-room-chaos.pages.dev/ (@premwomp, Opus 5.6 + Three.js)
15. https://crackdown-020.wolkie.dev/ (Crackdown 020, Nachbarschafts-Bosse)
16. https://www.gamefoundry.net/creations/cmy4uunvq0001vbbk8znrh4a1 (Procedural Planet, HHoudini)
17. https://www.gamefoundry.net/creations/cmvb3ti5r0006vybxxmmng3d4 (High Speed Pursuit, Outrunner)
18. https://www.gamefoundry.net/creations/cmut2le6l000gb3gmsw6h56gq (Ninja Assassin: Veil of Ash, TheAssassin)
19. https://lastkitestudios.com/nhx (@_saikat_, NHX: India Unleashed)
20. https://explorer.capetown/ (@RoelofLoots, Cape Town Open World)
21. https://city-limit.vercel.app/ (@diegoprozzi, GTA-6-Austin)
22. https://www.metalguy.fun/ (@zeldariomon, Metal Guy, Leaderboard)
23. https://agentbattle.dev/exhibition/minefield (@ZazaGDev, hyper-real Minesweeper)
24. https://sunsetrunoceancircuit.vercel.app/ (keine Angaben)
25. https://rustbound-amber.vercel.app/ (keine Angaben)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check (normalisierte URLs + IDs + Host-/Produkt-Check):
   2 Duplikate (ssoul.studio/solo → `solo-soul`, furka), 1 mögliche
   Produkt-Doppelung (black-salt-convoy) zu prüfen, ID `fall-line` belegt.
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + Body; fly.pieter,
   Living Room, Crackdown, NHX, ochibo2, dp.eray.top tiefer geprüft).
   black-salt-convoy ist ein eigenes Spiel (Wüsten-Konvoi), kein
   Duplikat von `solo-soul`.
4. [x] 21 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
   Felder leer; Modell-Kürzel normalisiert: „Opus 5.6" → Claude Opus 5.6,
   „Astra 6.3" / „GPT-6.3 Astra" → GPT Astra 6.3).
5. [x] Validierung 754/754/754, Genres 31, Modelle 30, Entwickler
   467 → 484; Cover 21/21 (13 og-Images + 8 Screenshots, Crackdown,
   Living Room und Metal Guy erst nach realem Warten per CDP).
6. [x] `npm run deploy` (Version 47a28651) + Live-Check: games.js 200
   mit 754 Einträgen, alle 21 neuen Covern 200.
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (21):** Fast & Serious, RoqueCraft, Etna on skis,
  Black Salt, Fall Line (Longboard), Sweet Roam, Chess, CLIMB,
  fly.pieter.com 2.0, Les Glaneuses, The Living Room, CRACKDOWN 020,
  Procedural Planet, High Speed Pursuit, Ninja Assassin: Veil of Ash,
  Cape Town Explorer, City Limit, Metal Guy, Minefield, Sunset Run,
  RUSTBOUND.
- **Übersprungen (4):** Duplikate `ssoul.studio/solo` (`solo-soul`)
  und `furka`; NHX (nur Android/Windows/Mac, kein Browser-Spiel);
  `dp.eray.top` (Deep Space, Seite aus dieser Umgebung nicht
  erreichbar/verifizierbar — TLS-Fehler).
- **Neue Entwickler (+17):** vivek_naskar, RoqueOS, 0xnickonchain,
  ektelligence, neogaru, heyproject7, dandotdev_, jakey, levelsio,
  nishiibe, premwomp, HHoudini, Outrunner, TheAssassin,
  RoelofLoots, diegoprozzi, zeldariomon
  (Crackdown 020, Sunset Run, RUSTBOUND: Autor unbekannt).
- **Deploy:** 47a28651; live geprüft.

## Abschluss

- 2026-12-27 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
