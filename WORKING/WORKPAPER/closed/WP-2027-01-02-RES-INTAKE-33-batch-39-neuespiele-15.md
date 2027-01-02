# WP-2027-01-02-RES-INTAKE-33-batch-39-neuespiele-15 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2027-01-02)
- **TOPIC:** RES
- **Datum:** 2027-01-02
- **Auftrag (User):** `NEUESPIELE.txt` — neue Bilder und neue Spiele
  abarbeiten, was noch nicht vorhanden ist.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2027-01-02)

- `games.js`: 1316 Spiele (Batch 38, Commit 7e456af).
- `NEUESPIELE.txt` uncommittet, 18 Erwähnungen:
  - „Saubere Bilder": Spider-Man – City Swing
    (`bereli-adam.png`), Yuanmingyuan (`圆明园-景漫游.png`), Loupe.
  - Neue Spiele (15): downrush.net, Aradaw, skippyfx/artillery,
    themini.world Nara, cplab qingming-scroll, kaan-jet, qingming
    (hashneuron), capitolcitygame, flyskyward,
    sanctuary-fan-arpg (CINDERWAKE), jazii grok-5-toy-car,
    playextremepaintball, powder, thrust-la, jetstream3000.
- Untracked Owner-Bilder vorhanden (alle inhaltlich geprüft):
  `bereli-adam.png`, `圆明园-景漫游.png`, `aradaw.png`,
  `kaan.png`, `alpine-viper.png` (Ersatz für `.jpg`),
  `highpass.png` (gehört zu `high-pass`, kein Cover bisher).
- Bereits vorhanden (Duplikat per URL): spider-man-istanbul,
  yuanmingyuan-walk, loupe, aradaw, powder, jetstream-3000,
  alpine-viper, high-pass. `themini.world` nur als
  `sao-paulo-rush-hour` — Nara ist ein anderer Pfad.

## Plan

1. Ziel-Seiten der 12 neuen Kandidaten abrufen, belegbare Angaben
   sammeln (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre,
   Code-/Social-Links). Nichts erfinden.
2. Duplikat prüfen (normalisierte `url`, ID).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2027-01-02"`), Owner-Bilder nach ID-Konvention
   umbenennen (`highpass.png` → `high-pass.png`,
   `bereli-adam.png` → `spider-man-istanbul.png`,
   `圆明园-景漫游.png` → `yuanmingyuan-walk.png`;
   `alpine-viper.png`/`aradaw.png` ersetzen die `.jpg`-Cover),
   fehlende Cover per og:image holen.
4. Prüfen (Node-Validierung, Duplikate), `npm run build`,
   `npm run deploy`, live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile, LTM-Index, README-Grid
   aktualisieren, Workpaper abschließen und nach `closed/`
   verschieben, committen und pushen.

## Ergebnis

**Übernommen (11, 1316 → 1327), alle mit DE/EN-Beschreibung,
`added: "2027-01-02"`:** Downrush (downrushgame), Artillery/SkippyFX
(Claude), Nara in miniature (marceloeduardo, 922 LoRA-Kacheln),
Qingming Scroll (CP_AILab, itch-Cloudflare, nur Listenbeschreibung),
KAAN (Lonely Wolf, Claude Opus 5.6), 清明上河图 · 入画 (Grok),
Skyward (A320neo), Cinderwake ARPG (ID `cinderwake-arpg` — Namens-
kollision mit dem Wyrm-Rennen `cinderwake`), Toy Car (jazii, Grok),
Extreme Paintball und THRUST Los Angeles (Grok).

**Übersprungen (7, vorhanden):** Spider-Man – City Swing,
Yuanmingyuan, Loupe, Aradaw, Powder, Jet Stream 3000 und Capitol
City Game — letzteres ist dasselbe Spiel wie `city-limit`
(city-limit.vercel.app, Entwickler diegoprozzi); nur Cover
`city-limit.jpg` (card.jpg) ergänzt.

**Cover:** 7/11 neue Einträge (og:images, Bildinhalt geprüft) +
`city-limit.jpg` + 5 Owner-Bilder für Bestand: `spider-man-istanbul`,
`yuanmingyuan-walk`, `high-pass` (neu), `aradaw` und `alpine-viper`
(jeweils Ersatz der `.jpg`-Cover; `highpass.png` → `high-pass.png`,
`bereli-adam.png` → `spider-man-istanbul.png`,
`圆明园-景漫游.png` → `yuanmingyuan-walk.png`). Ohne Cover:
Qingming Scroll, Skyward, Toy Car, Extreme Paintball (nur
128-px-Badge). Zwischenfall: `cinderwake.jpg` (Cover des Wyrm-
Rennens) wurde beim Umbenennen überschrieben — aus Git wieder
hergestellt und neu deployed; beide Cover live getrennt geprüft.

**Verifikation:** Node-Check 1327/1327/1327, 877 Entwickler,
32 Genres, 30 Modelle, 516 ohne Modell, 140 mit Code-Link.
`npm run build` (1312 Cover zu 600px WebP), `npm run deploy`
→ Version e967348d, danach Korrektur-Deploy 1a47b418, live
geprüft: games.js 1327 mit den 11 neuen IDs, alle 13 Cover
unter `/public/images/{id}.webp` HTTP 200 (Größen mit `dist/`
identisch). WH-002, Diary 2027-01, LTM-Index und README
(Kopfzeile + Grid) aktualisiert.
