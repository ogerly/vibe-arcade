# WP-2026-12-31-RES-INTAKE-28-batch-34-neuespiele-19 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-31)
- **TOPIC:** RES
- **Datum:** 2026-12-31
- **Auftrag (User):** `NEUESPIELE.txt` — neue Links einarbeiten,
  Screenshots sind dabei.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-31)

- `games.js`: 1277 Spiele (Batch 33, Commit 4651011).
- `NEUESPIELE.txt` uncommittet, 4 Einträge: photoreal.ad.ms,
  slideburn.vercel.app, picogame.app/games/shibuya-graffiti/,
  shatterhog.com.
- Screenshots dabei: `public/images/image1.png` (Slideburn),
  `image2.png` (Shibuya Graffiti), `image3.png` (ShatterHog).
  Für photoreal.ad.ms ist kein Screenshot angegeben.

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, bekannte gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-31"`), Cover nach `public/images/{id}`
   (gelieferte Screenshots nach ID-Konvention, sonst og:image).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (3, 1277 → 1280):** Slideburn (Airsoft-/Speedsoft-FPS,
eigene Engine, 10 Karten/15 Modi/12 Waffen, Desktop), Shibuya
Graffiti (3D-Shibuya, Spraydose) und ShatterHog (Jeremybtc, Claude
Opus 5.6, 3D-Angry-Birds, 52 Level). Alle mit DE/EN-Beschreibung,
`added: "2026-12-31"`.

**Übersprungen (1):** `photoreal.ad.ms` — kein Browser-Spiel,
sondern das kostenpflichtige Unity-Toolkit „Photoreal Kit v2"
($19, Unity 6.3+/HDRP, Desktop; Demo-Modelle nicht enthalten,
kein Play-Link auf der Seite).

**Cover:** 3/3, alle vom Owner gelieferten Screenshots
(image1 → slideburn, image2 → shibuya-graffiti, image3 →
shatterhog; Bildinhalt geprüft).

**Prüfung/Deploy:** Node-Validierung 1280/1280/1280, `npm run build`
(1269 Bilder optimiert), `npm run deploy` Version `dc1d23ca`;
live `games.js` = 1280, alle 3 neuen IDs, alle 3 Covern 200.

**Dateien:** `games.js` (+3 Einträge), 3 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1280/32/852, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
