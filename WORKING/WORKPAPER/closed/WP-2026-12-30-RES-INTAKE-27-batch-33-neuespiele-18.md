# WP-2026-12-30-RES-INTAKE-27-batch-33-neuespiele-18 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-30)
- **TOPIC:** RES
- **Datum:** 2026-12-30
- **Auftrag (User):** `NEUESPIELE.txt` — neue Liste für unsere Spiele, check.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-30)

- `games.js`: 1260 Spiele (Batch 32, Commit a43b7a6).
- `NEUESPIELE.txt` ist uncommittet (`??`), 199 Zeilen. Die ersten Einträge
  (Silent Warfare bis Alpine Viper) sind Batch 32. Neu sind die 18 Einträge
  ab Zeile 94 (Desert of Doors bis Call of Roque).
- Duplikat-Prüfung und Recherche folgen.

## Plan

1. Jede neue Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, bekannte gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-30"`), Cover nach `public/images/{id}` (og:image,
   falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (17, 1260 → 1277):** Desert of Doors, Almaty 3D (tokkozhin,
Code-Link), RUNLINE: New York (ndev_99, Claude Opus 5.6), Jet Stream 3000,
Angkor 1296, Hominin Atlas, Six Stars, 3 Minutes to 2027 (lateascent,
Claude Opus 5.6), SaraGP (makziga), HakoniwaCity (takafumina), Cracow3D,
Street by Street, Snow Tit Huddle (wobsobby), Gözlemeci Teyze,
The Last Dumpling (Techartist), Level Minus Two (thenuridev, Claude
Opus 5.6) und Call of Roque (RoqueOS, Claude Opus 5.6). Alle mit
DE/EN-Beschreibung, `added: "2026-12-30"`.

**Übersprungen (1):** `armata.game` — exakte URL-Duplikat des vorhandenen
Eintrags `armata` (Batch 23).

**Cover:** 15/17 (9 og:images + 6 Screenshots: runline-new-york,
jetstream-3000, six-stars, saragp, snow-tit-huddle, gozlemeci-teyze).
Ohne Cover: HakoniwaCity (itch.io 403 / Cloudflare-Verifikation auch im
Headless-Browser) und Level Minus Two (Headless zeigt nur den
Ladeschirm, auch mit 60 s virtual-time-budget).

**Prüfung/Deploy:** Node-Validierung 1277/1277/1277, `npm run build`
(1254 Bilder optimiert), `npm run deploy` Version `28f57eb5`; live
`games.js` = 1277, alle 17 neuen IDs, alle 15 Covern 200
(`/public/images/{id}.webp`).

**Dateien:** `games.js` (+17 Einträge), 15 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1277/32/851, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
