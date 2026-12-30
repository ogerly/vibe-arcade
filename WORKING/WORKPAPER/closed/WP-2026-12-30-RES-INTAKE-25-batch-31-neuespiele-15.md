# WP-2026-12-30-RES-INTAKE-25-batch-31-neuespiele-15 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (2026-12-30)
- **TOPIC:** RES
- **Datum:** 2026-12-30
- **Auftrag (User):** Neue Links in `NEUESPIELE.txt` prüfen.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen (Session-Protokoll); AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-30)

- `games.js`: 1238 Spiele, 1238 eindeutige IDs, 1238 eindeutige URLs.
- `NEUESPIELE.txt` ist uncommittet (`??`), 8 Einträge.
- Duplikat bereits bekannt: `1300rally.xyz` ist exakte URL des Eintrags
  `1300rally` (Batch 18, nur Versions-Update 1.5 in der Liste).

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

**Übernommen (7, 1238 → 1245):** Down the Wall (anstapnever, Claude Opus 5.6,
Downhill-Biken ohne Engine; og:title der Seite war „Brick by Brick", Spielname
steht in der Beschreibung), Sofia City (Alex Antonov, GTA-artige Open World,
Opus 5.6 + Astra 6.3 aus Seiten-Credits), RAPIDS · Gorge Run (div8k,
3D-Wildwasser-Rafting), Serdika — Sofia Metro (heyroussev, GPT Astra 6.3),
Keep Filming (ItsMeTazzDev, Opus 5.6), The World Above (Haoming9527, ChatGPT,
mit YouTube-Video aus der Liste) und TOME (Opus 5.6, Oma mit Reispaddel,
Nadel und Faden in Tenjin). Alle mit DE/EN-Beschreibung,
`added: "2026-12-30"`.

**Übersprungen (1):** `1300rally.xyz` — exakte URL des Eintrags `1300rally`
(Batch 18); in der Liste nur Versions-Update 1.5, kein neuer Eintrag.

**Cover:** 6/7 (3 og:images: Down the Wall, Keep Filming, TOME; 3
Screenshots: Sofia City Titelbild, RAPIDS Titelbild, The World Above
Titelbild). Ohne Cover: Serdika — Headless-Browser zeigt nur den Ladeschirm
(54 %), auch mit 60-s-Budget identisch.

**Prüfung/Deploy:** Node-Validierung 1245/1245/1245, `npm run build`
(1228 Bilder optimiert), `npm run deploy` Version `b24c7525`; live
`games.js` = 1245, alle 7 neu, alle 6 Covern 200 (sofia-city und
the-world-above zunächst 404, nach ~25 s Ausbreitung 200).

**Dateien:** `games.js` (+7 Einträge), 6 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1245/32/836, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
