# WP-2027-01-02-RES-INTAKE-31-batch-37-neuespiele-12 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2027-01-02)
- **TOPIC:** RES
- **Datum:** 2027-01-02
- **Auftrag (User):** `NEUESPIELE.txt` — neue Spieleliste, abarbeiten und
  übernehmen, was noch nicht vorhanden ist.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2027-01-02)

- `games.js`: 1295 Spiele (Batch 36, Commit 4b4f6b2).
- `NEUESPIELE.txt` uncommittet, 12 Kandidaten:
  neon-drift-2055, opengame `Icarus.2127`, gorilla.slimelang.org,
  100menvs1gorilla.com, Pikes Peak, city-walk, highpass,
  rocket, paper, tampere-2027, nl4d, alpine-viper.
- Owner-Cover untracked vorhanden für 9 Einträge (u. a.
  `PikesPeak.png` und `opengame6tg2574jeq.png` mit
  nicht-ID-konformen Namen — umbenennen nötig).
- Duplikate per normalisierter URL: 100menvs1gorilla
  (`100-men-vs-1-gorilla`), highpass (`high-pass`),
  alpine-viper (`alpine-viper`) — überspringen.

## Plan

1. Jede neue Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, Umleitungen, gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2027-01-02"`), Owner-Cover nach ID-Konvention umbenennen,
   fehlende Cover per og:image holen.
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (9, 1295 → 1304), alle mit DE/EN-Beschreibung,
`added: "2027-01-02"`:** Neon Drift 2055 (skirano, Grok —
„Grok 5" nur aus Listenangabe, Vokabular „Grok" verwendet),
Icarus.2127 (ainthropos, OpenGame-JSON-LD: Shooter & Survival,
nur Tastatur), Gorilla v 100 Humans (Entwickler auf der Seite
nicht belegt → leer), Pikes Peak (palamudin, Residen3d
WebGPU/WASM, Code-Link), City Walk (M00000000net, Giant-
Simulator, 268.638 Gebäude, `/en`-URL), Starship Catch und
Paper City (alexmichael), Tampere 2027 (technodromeltd, MIT,
Code-Link) und NL4D (Sebastiaan Willemsen, digitaler Zwilling
der Niederlande, MIT, Code `github.com/NL4D-nl`).

**Übersprungen (3, exakte URL-Duplikate):** 100menvs1gorilla
(`100-men-vs-1-gorilla`), highpass (`high-pass`),
alpine-viper (`alpine-viper`). Deren Owner-Cover
(`highpass.png`, `alpine-viper.png`) bleiben uncommittet.

**Cover (9/9):** 7 Owner-Screenshots (Bildinhalt geprüft,
`PikesPeak.png` → `pikes-peak.png` und
`opengame6tg2574jeq.png` → `icarus-2127.png` in
ID-Konvention umbenannt) + 2 og:images
(gorilla-vs-humans.jpg, nl4d.jpg, Bildinhalt geprüft).

**Verifikation:** Node-Check 1304/1304/1304, 870 Entwickler
(nicht leer), 32 Genres, 30 Modelle, 502 ohne Modell, 139
mit Code-Link. `npm run build` (1294 Cover zu 600px WebP),
`npm run deploy` → Version d9c5ded9, live geprüft: games.js
1304 mit den 9 neuen IDs, alle 9 Cover unter
`/public/images/{id}.webp` HTTP 200. WH-002, Diary 2027-01,
LTM-Index und README (Kopfzeile + Grid) aktualisiert.
