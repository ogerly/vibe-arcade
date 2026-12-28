# WP-2026-12-28-RES-INTAKE-21-batch-27-neuespiele-11 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-28)
- **TOPIC:** RES
- **Datum:** 2026-12-28
- **Auftrag (User):** Neue Spiele, Liste `NEUESPIELE.txt` abarbeiten.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-28)

- `games.js`: 1183 Spiele, 1183 eindeutige IDs, 1183 eindeutige URLs.
- Letzter Commit: `e6b0ee4 AAMS-Zwischenstand 2026-12-28`.
- `NEUESPIELE.txt` ist uncommittet (`??`), 17 URLs in 17 Einträgen
  (inkl. 4 Bike-Spiele und 1 Retro-Eintrag).
- Vorläufiger Duplikat-Hinweis: `bikearoundnyc.com` → `bike-nyc`
  (`bikenyc.netlify.app`), `siapkerjadong.com/muterinjakarta/` → `muterin-jakarta`.
- Retro-Eintrag `playfloppy.vercel.app` wird separat behandelt:
  `WP-2026-12-28-RES-INTAKE-21-retro-playfloppy.md` (keine KI-Spiele).

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-28"`), Cover nach `public/images/{id}.png`
   (og:image / Screenshot, falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen.

## Ergebnis

**Übernommen (13, 1183 → 1196):** SimAtlas, Boris Bikes, Yatra: Kathmandu,
Desk Battle, Cold Bore, Mud Rush, Ravine, MarsGPS, Tape Up!,
RSI Tank Battle 3D, Fjord City, Real Tenjin Walk, Tidecrest — alle mit
DE/EN-Beschreibung aus der Ziel-Seite (Meta-Tags / sichtbarer Text),
`added: "2026-12-28"`. Modelle nur, wo belegt: Mud Rush und Ravine
GPT Astra 6.3, Fjord City und Tidecrest Claude Opus 5.6; alle anderen
`models: []`. Socials nur aus der Liste oder der Seite (X-Handles,
GitHub).

**Übersprungen (4):** `woodxbt.xyz` ist kein Spiel, sondern ein
Post-Link-Hub (Repos/Prompts aus X-Posts, keine spielbare Ziel-URL);
`bikearoundnyc.com` leitet auf `bikenyc.netlify.app` weiter
(= `bike-nyc`, bereits vorhanden); `siapkerjadong.com/muterinjakarta/`
ist `muterin-jakarta` (bereits vorhanden); `playfloppy.vercel.app`
ist ein Retro-Portal, kein KI-Spiel — eigenes Workpaper.

**Cover:** 11/13 aus og:image (boris-bikes, yatra-kathmandu, desk-battle,
coldbore, mud-rush, ravine, marsgps, tape-up, rsi-tank-battle-3d,
fjord-city, tidecrest-ride). Ohne Cover: SimAtlas und Real Tenjin Walk
(keine og:image, kein Headless-Browser in dieser Umgebung) — Emoji-
Platzhalter.

**Prüfung/Deploy:** Node-Validierung 1196/1196/1196, `npm run build`
(1178 Bilder optimiert), `npm run deploy` Version `e2737698`; live
`games.js` = 1196 Einträge mit den 13 neuen IDs, alle 11 Covern 200.

**Dateien:** `games.js` (+13 Einträge), 11 Cover in `public/images/`,
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, dieses Workpaper (→ `closed/`).
