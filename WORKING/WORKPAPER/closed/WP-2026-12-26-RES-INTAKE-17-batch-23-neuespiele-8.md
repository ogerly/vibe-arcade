# WP-2026-12-26-RES-INTAKE-17-batch-23-neuespiele-8 — Batch 23: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-26

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 22: Duplikat-Check (normalisierte URL + ID
  + Host-/Produkt-Check), Recherche je Spiel (Meta/og/JSON-LD, nichts
  erfinden), Eintrag ans Ende von `games.js` (DE + EN), Validierung,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push. `NEUESPIELE.txt` nicht committen.
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).
- Die ersten 34 Einträge der Datei sind bereits in Batch 22
  abgearbeitet (30 übernommen, 4 übersprungen) — nur die 10 neuen
  Kandidaten ab Zeile 98 sind zu prüfen.

## Kandidaten (aus NEUESPIELE.txt, 10 neue)

1. https://chetaslua.github.io/super-mario-realism/ (Super Dario)
2. https://pickleball.midego.net/ (@midego1, Da Nang)
3. https://tinyseattle.com/ (@Jeka, Opus 5.6)
4. https://starrynightrider.com/ (@ebbyamir)
5. https://dukecampus.augiebarr.com/ (@augiebarr, 56 Opus-5.6-Agenten)
6. https://mars-roadster.marsgp.workers.dev/ (@elonpunkmars, GPT-6.3)
7. https://tibet.hashneuron.space/ (Changthang, Three.js)
8. https://www.armata.game/ (ArmataGame, Combined-Arms-Wargame)
9. https://mars.buzzdead.com/ (@VoidSanctionG, Mars in three.js)
10. https://alpenglow.envoy1084.xyz/ (@envoy1084, Kajaken)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check: 0 Duplikate — alle 10 URLs/IDs neu, keine
   Host-/Produkt-Treffer.
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + Body; Mars Roadster,
   Armata, Changthang tiefer geprüft; Alpenglow per JSON-LD als
   macOS-Only erkannt).
4. [x] 9 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
   Felder leer; Modell-Kürzel normalisiert: „Opus 5.6" → Claude Opus 5.6,
   „GPT-6.3" → GPT Astra 6.3).
5. [x] Validierung 733/733/733, Genres 31, Modelle 30, Entwickler
   459 → 467; Cover 9/9 (5 og-Images + 4 Screenshots, Pickleball und
   Mars Roadster per CDP mit realem Warten).
6. [x] `npm run deploy` (Version f8cf1ca7, zweiter Deploy nötig: 2
   Covern zunächst 404) + Live-Check: games.js 200 mit 733 Einträgen,
   alle 9 neuen Covern 200.
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (9):** Super Dario, Bếp Biển (Pickleball in Đà Nẵng),
  Tiny Seattle, Starry Nightrider, Duke, on foot, Mars Roadster,
  Changthang, Armata, Mars.
- **Übersprungen (1):** Alpenglow — JSON-LD belegt macOS-Only
  (`.dmg`, Apple Silicon, 16 GB, 3,2 GB), kein Browser-Spiel.
- **Neue Entwickler (+8):** ChetasLua, midego1, Jeka, ebbyamir,
  augiebarr, elonpunkmars, ArmataGame, VoidSanctionG
  (Changthang: Autor unbekannt).
- **Deploy:** f8cf1ca7; live geprüft.

## Abschluss

- 2026-12-26 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
