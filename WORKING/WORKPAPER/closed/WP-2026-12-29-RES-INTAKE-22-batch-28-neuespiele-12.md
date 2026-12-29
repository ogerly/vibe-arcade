# WP-2026-12-29-RES-INTAKE-22-batch-28-neuespiele-12 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-29)
- **TOPIC:** RES
- **Datum:** 2026-12-29
- **Auftrag (User):** Neue Spiele, Liste `NEUESPIELE.txt` abarbeiten.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-29)

- `games.js`: 1196 Spiele, 1196 eindeutige IDs, 1196 eindeutige URLs.
- Letzter Commit: `3b8a07f Batch 27 (1183 → 1196)`.
- `NEUESPIELE.txt` ist uncommittet (`??`), 14 URLs in 14 Einträgen.
- Duplikat-Abgleich (normalisierte `url`): alle 14 neu.

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-29"`), Cover nach `public/images/{id}.png`
   (og:image / Screenshot, falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen.

## Ergebnis

**Übernommen (13, 1196 → 1209):** Kite City, Sprue, Tour de Potsdam,
CC's Railroad, Explore Siem Reap, Claymation, Alleycat NYC,
Gelsenkirchen-Buer, Harajuku Route, AERIS, Txingudi Bay, Salzburg 1582,
Mostly Flat — alle mit DE/EN-Beschreibung von der Ziel-Seite (Meta-Tags /
sichtbarer Text), `added: "2026-12-29"`. Modelle nur, wo belegt: Buer und
Harajuku Route `GPT Astra 6.3` (Listen-Angabe); Claymation ausdrücklich
ohne KI (`models: []`). Alle anderen `models: []` (unbekannt, UI zeigt
„Unbekannt"). Socials nur aus Seite oder Liste.

**Übersprungen (1):** `zutasmena.com` ist die Landing-Page für das
vorhandene Spiel `zuta-smena` (Žuta Smena, Patch.gg) — gleiches Spiel,
kein neuer Eintrag.

**Cover:** 12/13 (alle og:image; Sprue-GIF per sharp in PNG umgewandelt,
da der Build nur png/jpg/webp optimiert; Alleycat aus
`/menu/ride-1600.webp`). Ohne Cover: Kite City (keine og:image).

**Prüfung/Deploy:** Node-Validierung 1209/1209/1209, `npm run build`
(1190 Bilder optimiert), `npm run deploy` Version `5913ec4e`; live
`games.js` = 1209 Einträge, 13× `added: "2026-12-29"`, alle 12 Covern 200.

**Dateien:** `games.js` (+13 Einträge), 12 Cover in `public/images/`,
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, dieses Workpaper (→ `closed/`).
