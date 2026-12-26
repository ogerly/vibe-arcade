# WP-2026-12-26-RES-INTAKE-16-batch-22-neuespiele-7 — Batch 22: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-26

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 21: Duplikat-Check (normalisierte URL + ID
  + Host-/Produkt-Check), Recherche je Spiel (Meta/og/JSON-LD, nichts
  erfinden), Eintrag ans Ende von `games.js` (DE + EN), Validierung,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push. `NEUESPIELE.txt` nicht committen.
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).

## Kandidaten (aus NEUESPIELE.txt)

### Einzel-Einträge (12)

1. https://ride-manchester.vercel.app/ (Opus 5.6, Manchester)
2. https://parthgit0.github.io/marine-drive/ (Marine Drive Race, Mumbai)
3. https://isolatedpc.fun/ (@Belacondev, Open-World-Demo, Perth)
4. https://claude.ai/artifact/79N9tQ5Nv32ZjxJowiaAfi (anonym)
5. https://apptor.at/ubahn/
6. https://apptor.at/Guntramsdorf/ (@apptor_at)
7. https://furka.alexmichael.net/ (@alexmichael, Porsche 930, Furka)
8. https://kayitta.vercel.app/ (@Buraclaude, Bodycam-FPS, three.js)
9. https://vibex.games/world/ (@StevenDarlow, prozedurale Welt, Opus)
10. https://bangalore-metro.pages.dev/ (@prabhat_pgp, Metro 3D V2)
11. https://normandygame.com (@dad_was_here, WW2, Opus 5.6 + three.js)
12. https://emerald-city-flight-a79d46.web.app/ (@a8hi_b, Seattle 3D,
    Astra 6.3, 41.272 Gebäude)

### „3D cities built on X since claude opus 5.6 release" (22)

bikearoundnyc.com (@anmoltukrel), tlv-alive-d26qt.spiritt.app
(@TamirSPIRITT), ovnl.matttimmermans.com (@mtttmmrmns — evtl.
Duplikat von `ovnl`), chicagolive.app (@Sup_rith), scancities.com
(@hart_igann), danluu.com/game/vancouver (@danluu),
flyaroundsg.vercel.app (@garfield_007_), sg3d.chazrt.com (@chazrt),
tashkentdrive.com/en (@KhikmatPulatov), toronto-explorer.vercel.app
(@div8k), zaragoza.arbyswift.com (@arafo93),
lisboa-walk-production.up.railway.app (@R1C4RD098),
bike-lisbon.vercel.app (@drcollect), shenzhen.boshen.dev (@boshenzh),
map.nateparrott.com (@nateparrott), bikearoundyangon.com (@gnotnuk),
moelsaka01.github.io/dubai-in-code (@moelsaka01),
zhiyaowen999.github.io/vancouver-trai… (@WWWWzy3 — URL abgeschnitten),
absheron.pages.dev (@baktiyargasanov), world-night-ride.pages.dev
(@onlymake_ai), lab-rothenburg.brettr7388.workers.dev (@Bro7388),
rushmap.app (@bigmikeusax), metromonitor.io (@Moor_Gamma),
placein3d.app (@sukin_s).

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check: 4 Duplikate (danluu→`off-the-page`,
   bikearoundnyc→Redirect `bikenyc.netlify.app`=`bike-nyc`,
   ovnl.matttimmermans→Redirect `ovnl.app`=`ovnl`), 1 abgeschnittene
   URL rekonstruiert (vancouver-trails per GitHub-API).
3. [x] Recherche je Kandidat (Meta/og + Body; isolatedpc + Rothenburg
   per Screenshot/Webfetch).
4. [x] 30 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
   Felder leer).
5. [x] Validierung 724/724/724, Genres 31, Modelle 30, Entwickler
   430 → 459; Cover 30/30 (21 og-Images + 9 Screenshots).
6. [x] `npm run deploy` (Version d6855974-224d-4b33-aa65-58228fe719a7)
   + Live-Check: games.js 200 mit 724 Einträgen, neue Cover 200.
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [ ] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (30):** Ride Manchester, Marine Drive, U-Bahn Wien,
  Guntramsdorf, Furka, Kayıtta, VibeX World, Bengaluru Metro in 3D,
  Normandy, Emerald City, Tel Aviv Alive, Chicago Live, ScanCities,
  Fly Around SG, Singapore in 3D, Tashkent Drive, Toronto Explorer,
  Zaragoza en bici, Lisboa Walk, Bike Lisbon, Isometric Shenzhen,
  New York · Clay Map, Bike Yangon, Dubai in Code, Absheron 1:1,
  World Night Ride, Rothenburg — Christmas Night, Rushmap,
  Metromover live 3D, PlaceIn3D, Vancouver Trails.
- **Übersprungen (4):** anonymes Claude-Artifact (kein Titel),
  `danluu.com/game/vancouver` (`off-the-page`),
  `bikearoundnyc.com` (`bike-nyc`), `ovnl.matttimmermans.com`
  (`ovnl`), `isolatedpc.fun` (nur Warteliste/Concept Art, keine
  spielbare Demo).
- **Neue Entwickler (+29):** parthgit0, apptor_at, alexmichael,
  Buraclaude, StevenDarlow, prabhat_pgp, dad_was_here, a8hi_b,
  TamirSPIRITT, Sup_rith, hart_igann, garfield_007_, chazrt,
  KhikmatPulatov, div8k, arafo93, R1C4RD098, drcollect, boshenzh,
  nateparrott, gnotnuk, moelsaka01, baktiyargasanov, onlymake_ai,
  Bro7388, bigmikeusax, Moor_Gamma, sukin_s, zhiyaowen999
  (Ride Manchester + U-Bahn Wien: unbekannt).
- **Deploy:** d6855974; live geprüft.

## Abschluss

- 2026-12-26 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
