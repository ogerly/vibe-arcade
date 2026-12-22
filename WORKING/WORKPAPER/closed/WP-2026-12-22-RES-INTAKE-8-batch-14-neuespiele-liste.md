# WP-2026-12-22-RES-INTAKE-8-batch-14-neuespiele.txt-liste — Batch 14: NEUESPIELE.txt-Liste abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / qwen/qwen3.8-27b/lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-22

## Auftrag (User)

1. Die Kandidatenliste aus `NEUESPIELE.txt` (12 Einträge) mit der
   bestehenden Sammlung (555 Spiele) abgleichen.
2. Die, die wir noch nicht haben: **übernehmen** (DE + EN, Cover,
   Validierung, Deploy, Doku).

## RFL-Notiz

- Intake-Workflow wie INTAKE-2/4/5/6/7: Duplikat-Check (normalisierte URL +
  ID), Recherche je Spiel (Name, Kurzbeschreibung, Entwickler, KI-Modell,
  Genre, Code-/Social-Links — nichts erfinden), Eintrag ans Ende von
  `games.js`, Validierung (IDs/URLs eindeutig), Cover, `npm run build` +
  `npm run deploy`, Live-Check `…/games.js`, WH-002, Diary, LTM, Commit+Push.
- Duplikat-Check (2026-12-22): keine der 12 URLs/IDs unter den 555
  vorhanden → alle Kandidaten neu (sofern verifizierbar).

## Kandidaten (aus NEUESPIELE.txt)

1. https://virtua.city/united-states/san-francisco
2. https://opengame.io/@orangeegg1937/outer-shore
3. Pixelart-3D-Workshop (DotEKousakubu) — Domain in Liste abgeschnitten
   (`…-workshop.beautifulduet9.chatgpt.site`) → vollständige URL suchen
4. https://ski.leviskilines.com/
5. https://wheeler.build/gnar/
6. https://iamtechartist.com/plant-transport-and-photosynthesis/
7. https://blind-crest.zavrenn.workers.dev/
8. https://ski.djcows.com/
9. https://theogony.app/#skirmish
10. https://zicore.github.io/primordia/
11. https://bikenyc.netlify.app/ (Anmol Tukrel; Tweet nennt auch
    bikearoundnyc.com — Kanon-URL prüfen)
12. https://remigrationssports.de — politisch-parodistisches Spiel
    (HerrDerLumpen) → **sensibel, Eignung prüfen / ggf. Owner-Entscheidung**

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Recherche je Kandidat (webfetch / curl-Meta + Body-Text; GitHub-API;
     Owner-Frage bei sensiblem Kandidaten).
3. [x] 10 Spiele mit `games.js`-Eintrag aufgenommen (DE + EN, unbekannte
     Felder leer).
4. [x] Validierung: 565/565/565 (Spiele/IDs/URLs).
5. [x] Covern: 5 og-Image-Downloads + 5 Chromium-Screenshots → 565/565.
6. [x] `npm run build` + `npm run deploy` + Live-Check (games.js 565,
     10/10 Covern 200, og-Tags `?spiel=bike-nyc`).
7. [x] Doku: WH-002 (565, 376 devs, Batch-14-Notiz), README-Grid,
     WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push.
9. [x] Workpaper nach closed/.

## Recherche

| Kandidat | Ergebnis | Beleg |
|---|---|---|
| virtua.city (San Francisco) | **Virtua.City** — 3D-Städtetouren (SF, Montréal, Casablanca, Kyoto), Tageszeit/Wetter, Postkarten, Straßenniveau. Entwickler nicht auffindbar (kein Repo/About). | og-Meta, Body-Text |
| opengame.io/@orangeegg1937/outer-shore | **OUTER SHORE — 外岸舊區** — „You bought your eyes on credit. The company can switch them off.“, Action & adventure, Solo, publiziert 2026-12-17. Autor: akua. | JSON-LD + og-Meta |
| Pixelart-3D-Workshop (DotEKousakubu) | **übersprungen** — Domain in NEUESPIELE.txt abgeschnitten (`…-workshop.beautifulduet9.chatgpt.site`); ~30 Slug-Vermutungen + Suchversuche (DDG/Bing) ohne Erfolg. | — |
| ski.leviskilines.com | **Crystal Mountain** („Levi Ski Lines“; Liniennamen: Crystal/Green Valley, Chair-6, Brain Damage/Silver King). Entwickler: Levi (Domain). | og-Meta, Redirect-Script |
| wheeler.build/gnar | **GNAR — The Shopping Cart Tapes** — Einkaufswagen-Trickracing (Jackknife, Human Dunk, Dumpster Dive, Loading Ramp), VHS-Tape-Look, Crew-Editor, Bestenliste. Entwickler: Wheeler (Domain). | Title, Body-Text |
| iamtechartist.com/plant-transport-and-photosynthesis | **Plant Transport and Photosynthesis** — 9 interaktive 3D-Lektionen + Test, AQA GCSE Biology (letzte Lektion A-Level), 3D-Eichenbaum. Entwickler: Techartist (@techartist_). | Seite, Tweet-Text |
| blind-crest.zavrenn.workers.dev | **Blind Crest** — Ski-Rennen 1,87 km, Rolling Start, 4 Fahrer, Trainingsmodus, Tastatur/Gamepad. Entwickler: zavrenn (Subdomain). | Body-Text |
| ski.djcows.com | **Ski Simulator** — Ski/Snowboard San Francisco, Zermatt, Ski Jump; geteilter Berg mit Freunden; eigener Ad-Marktplatz + MCP-Server. Credit: „made with <3 by @djcows“. | Body-Text |
| theogony.app/#skirmish | **THEOGONY** — RTS auf Planet Hauvelo; Kin (Warriors/Slingers/Chanters), Works/Spells, Tribe-Zensus; 1-gegen-1-Skirmish mit Tutorial. Entwickler nicht auffindbar. | Meta, Body-Text |
| zicore.github.io/primordia | **Primordia** — RTS, „Lead a tribe across three living planets … worship, magic and reshaping the land“. Entwickler: zicore (GitHub, verifiziert). | Meta, GitHub-API |
| bikenyc.netlify.app | **Ride a bike through New York** — Manhattan fliegen, auf Fahrrad landen, frei fahren. Entwickler: Anmol Tukrel (@anmoltukrel); laut Tweet „100+ Opus 5.6 agents“ → Modell Claude Opus 5.6 (am besten am Desktop). | Meta, Tweet-Text |
| remigrationssports.de | **übersprungen (Owner-Entscheidung)** — „Remigrations-Sports Beta 1.0“, politisches Satirespiel mit Zielcharakteren inkl. ethnischer Beleidigung („Ukrotrabi“); passt nicht zur neutralen Sammlung. | Body-Text, Owner-Frage |

## Ergebnis

- **Übernommen (10):** Virtua.City, OUTER SHORE — 外岸舊區, Crystal Mountain
  (Levi Ski Lines), GNAR — The Shopping Cart Tapes, Plant Transport &
  Photosynthesis (Techartist), Blind Crest, Ski Simulator (dj cows), THEOGONY,
  Primordia, Ride a bike through New York. 555 → 565, Validierung
  565/565/565 (Spiele/IDs/URLs).
- **Übersprungen (2):** Remigrations-Sports (Owner-Entscheidung: politisches
  Satirespiel, ethnische Beleidigung in Zielcharakteren), Pixelart-3D-Workshop
  (URL unvollständig in der Liste, Domain nicht auffindbar).
- **Neue Entwickler (+8):** akua, Levi, Wheeler, Techartist, zavrenn, djcows,
  zicore, Anmol Tukrel (virtua-city/theogony: unbekannt).
- **Modell:** Claude Opus 5.6 (bike-nyc, laut Entwickler-Tweet).
- **Deploy:** c7edd03d-49e6-4947-b862-92f722161d20; Live-Check OK —
  games.js 565/565/565, 10/10 Covern 200, og-Tags bei `?spiel=bike-nyc`
  (og:title, og:image = Cover).
- **Covern (10):** 5 og-Image-Downloads (virtua-city, outer-shore,
  crystal-mountain, bike-nyc, plant-transport-and-photosynthesis) +
  5 Chromium-Screenshots (gnar, blind-crest, ski-simulator, theogony,
  primordia; headless=new, SwiftShader, 1280×800, virtual-time-budget).
  Bildvarianz-Check: alle OK (blind-crest = dunkles Menübild, authentic).
- **Doku:** README-Grid (12) neu, WH-002 (565 Spiele, 30 Modelle, 376
  Entwickler, Batch-14-Notiz), INDEX, Diary, LTM.
- **Lernen:** `webfetch`/`websearch` teils blockiert (402/leer) — curl-Meta-
  Extraktion (og:/JSON-LD/Body) + GitHub-API decken Recherche ab; OpenGame
  liefert JSON-LD mit Autor/Genre/publiziert-Datum im RSC-Payload;
  Suchmaschinen (DDG/Bing) aus dieser Umgebung nicht erreichbar.

## Offene Punkte

- NEUESPIELE.txt selbst unangetastet (Owner-Datei; kann nach Wunsch
  bereinigt/entfernt werden).
- Pixelart-3D-Workshop: bei Nachlieferung der vollständigen URL nachträglich
  aufnehmbar.
- AUTH + VOTE bleiben offen (Owner-Entscheidungen).

## Abschluss

- 2026-12-22 | opencode / qwen/qwen3.8-27b/lokal — alle Schritte erledigt,
  Workpaper nach `closed/` verschoben.
