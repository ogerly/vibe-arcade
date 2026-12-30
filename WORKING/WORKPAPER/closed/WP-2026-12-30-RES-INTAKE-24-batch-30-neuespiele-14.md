# WP-2026-12-30-RES-INTAKE-24-batch-30-neuespiele-14 — NEUESPIELE.txt abarbeiten + GitHub-Issues

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (2026-12-30)
- **TOPIC:** RES
- **Datum:** 2026-12-30
- **Auftrag (User):** Neue Spiele aus `NEUESPIELE.txt` prüfen und übernehmen;
  zusätzlich GitHub-Issues prüfen.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen (Session-Protokoll); AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-30)

- `games.js`: 1226 Spiele, 1226 eindeutige IDs, 1226 eindeutige URLs.
- `NEUESPIELE.txt` ist uncommittet (`??`), 14 Einträge.
- GitHub-Issues (API, Token aus `.env`, Wert nirgends protokolliert):
  **0 offen** — nur #1 (Died Here) und #2 (Sundial Strait), beide geschlossen
  und bereits in Batch 13 / Batch 16 übernommen.
- Verdachts-Duplikate: `flyaroundbkk-test…/wa` (gleicher Autor/die Domain
  wie `bangkok-in-3d` auf `flyaroundbkk.vercel.app`) und `synagy.org/glutmark`
  (gleiche Domain wie `megacity` — Pfad prüfen).

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, bekannte gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-30"`), Cover nach `public/images/{id}` (og:image /
   Screenshot, falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**GitHub-Issues:** 0 offen (API, Token aus `.env`). Nur #1 „Died Here"
(trungpro5398, Batch 13) und #2 „Sundial Strait" (Lz020316, Batch 16),
beide geschlossen und bereits übernommen.

**Übernommen (12, 1226 → 1238):** Glutmark (FxLegi57679, RTS, Screenshot),
Project Warbird (WW2-Flugsimulator), Thailand in 3D (pk-code-pk; Listen-URL
`…/wa` war 404 — Root-URL „All of Thailand in 3D" als eigener Eintrag,
nicht `bangkok-in-3d`), Little Acre, Leuven 1494 (Zenjoy; saubere URL statt
Parameter-URL aus der Liste), Oops, Cops! (Vikas Pawar), Kolkata, an open
city (gelbes Taxi), Vuela Santander (Root-URL; `/aa` war 404), YC
Demolition Day, Tramvies antics de Barcelona (FerroSim), Crystal Dunes
(mhmazur) und Synth City: Liverpool. Alle mit DE/EN-Beschreibung,
`added: "2026-12-30"`. Modelle bei allen 12 leer (nicht belegt).

**Übersprungen (2):** `traini.ac` (kein Spiel, Live-Bahnkarte wie
`karta.opensverige.se`) und `bcn-drift.pages.dev` (passwortgeschützte
private Testversion „Prueba privada", HTTP 401).

**Cover:** 11/12 (10 og:images + Glutmark-Screenshot; ohne Cover: Little
Acre — Headless-Browser zeigt nur den Ladeschirm).

**Prüfung/Deploy:** Node-Validierung 1238/1238/1238, `npm run build`
(1222 Bilder optimiert), `npm run deploy` Version `fc14b1e9`; live
`games.js` = 1238, alle 12 neu, alle 11 Covern 200.

**Dateien:** `games.js` (+12 Einträge), 11 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1238/32/832, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
