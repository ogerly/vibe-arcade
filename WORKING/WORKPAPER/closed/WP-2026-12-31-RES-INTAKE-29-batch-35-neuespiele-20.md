# WP-2026-12-31-RES-INTAKE-29-batch-35-neuespiele-20 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / qwen/qwen3.8-27b / local
- **Status:** closed (2026-12-31)
- **TOPIC:** RES
- **Datum:** 2026-12-31
- **Auftrag (User):** `NEUESPIELE.txt` — neue Liste an Spielen, bitte prüfen.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-31)

- `games.js`: 1280 Spiele (Batch 34, Commit 416cbca), IDs/URLs eindeutig.
- `NEUESPIELE.txt` uncommittet, 11 Kandidaten (keine Screenshots dabei).
- Web-Suche nicht verfügbar (HTTP 402) — Recherche nur über direkten
  Abruf der Ziel-Seiten (curl), wie in früheren Batches.

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, Umleitungen, gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-31"`), Cover nach `public/images/{id}`
   (og:image, sonst Headless-Screenshot).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (8, 1280 → 1288):** Theater of Operations
(`westernfront`, theaterofops, 50v50-WWII, Three.js/GLSL, Early Access),
Storm the Castle (crispyhermit, Spawn, 20v20-Belagerungen),
Shooting Range (`range-sim`, alexeyw, 9-mm-Trainer mit
Abzugsgewicht/Fehlursache, Code-Link), Shiokaze (Sommerdemo,
japanische Stimmen, Untertitel ZH/EN/JA), Roam3D · London (ganze
Stadt zu Fuß/Auto/Luft), HANDLOAD (ikasumi, Sniper mit
Munitionsmischung, Gyroskop am Handy), Worldkit (pcomans,
Open-Source-Toolkit + San-Francisco-Demo unter `/play/`, Code-Link)
und „Nepal, from the bottom up" (Biplow Ghimire, Claude Opus,
Free-Roam von Janakpur bis zum Everest). Alle mit DE/EN-Beschreibung,
`added: "2026-12-31"`. Modelle nur, wo belegt (nur Visit Nepal).

**Korrektur (kein neuer Eintrag):** `dan.dev/chess/` leitet per
HTTP 308 auf dieselbe Seite um wie die vorhandene URL
`dan.dev/chess-new/` (gleiche Spiel-Seite, 4272 B) — die URL des
bestehenden Eintrags `chess-new` ist auf die kanonische Adresse
`https://dan.dev/chess/` korrigiert.

**Übersprungen (2):** Toronto — exakte URL-Duplikat von
`toronto-simulator`; Ice Slam (`playiceslam.com`) — Meta und
Startseite sagen „Coming to Windows PC on Steam first", kein
Browser-Spiel.

**Cover:** 8/8 (5 og:images + 3 Headless-Screenshots
westernfront/shiokaze/handload, Bildinhalt geprüft; das og:image
von Storm the Castle war JPEG in einer `.png` — Extension
angelichen).

**Prüfung/Deploy:** Node-Validierung 1288/1288/1288, `npm run build`
(1277 Bilder optimiert), `npm run deploy` Version `d4dd13c2`;
live `games.js` = 1288, alle 8 neuen IDs, alle 8 Covern 200.

**Dateien:** `games.js` (+8 Einträge, URL-Korrektur `chess-new`),
8 Cover in `public/images/`, `README.md` + `README.de.md`
(Kopfzeile 1288/32/858, Grid neu), `WH-002`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md` (#47), `WORKING/WORKPAPER/INDEX.md`,
dieses Workpaper (→ `closed/`).
