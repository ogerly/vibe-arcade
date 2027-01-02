# WP-2027-01-02-RES-INTAKE-32-batch-38-neuespiele-13 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2027-01-02)
- **TOPIC:** RES
- **Datum:** 2027-01-02
- **Auftrag (User):** `NEUESPIELE.txt` — neue Spieleliste, abarbeiten und
  übernehmen, was noch nicht vorhanden ist. Bei einigen liegen schon
  Screenshot-Bilder vor.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2027-01-02)

- `games.js`: 1304 Spiele (Batch 37, Commit 3206b54).
- `NEUESPIELE.txt` uncommittet, 13 Kandidaten:
  the-manhattan-project-grok.com, quake3-grok5, saigonbyscooter,
  straits-rush, mindblown.ai/world, sanfrancisco.dsaltaren,
  fly.eus, omenfire, yozakura, cracow3d, grubynabramke,
  backnine.cc, toshi-verse.
- Owner-Cover untracked vorhanden für 7 Einträge
  (the-manhattan-project, quakeIII, sanfrancisco-dsaltaren,
  fly-eus, omenfire, yozakura, toshi — `quakeIII.png` mit
  Großbuchstaben, Umbenennung nötig).
- Duplikat per normalisierter URL: cracow3d (`cracow-3d`) —
  überspringen.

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

**Übernommen (12, 1304 → 1316), alle mit DE/EN-Beschreibung,
`added: "2027-01-02"`:** The Manhattan Project (Grok 5,
Entwickler unbekannt), Quake III Arena Remastered (Grok 5),
Saigon by Scooter (LeTyson131994), Straits Rush (agrimsingh,
Code-Link), Open World (Mindblown, Claude Opus 5.6),
San Francisco, stacked (dsaltaren), fly.eus (Iñigo Garcia
Olaizola), Omenfire (Grok 5), Yozakura (Jack Natan),
Gruby na bramkę, Back Nine Country Club (dwaynexcrawford)
und Toshi Verse. Modell „Grok" (Vokabular) statt „Grok 5",
wo nur die 5 aus Liste/Seite belegt war.

**Übersprungen (1, exakte URL-Duplikat):** cracow3d
(`cracow-3d`).

**Cover (11/12):** 7 Owner-Screenshots (Bildinhalt geprüft,
`quakeIII.png` → `quake3-arena.png` umbenannt) + 2 og:images
(mindblown-open-world.jpg, backnine.png — PNG-Daten trotz
`.jpg`-Dateiname korrigiert) + 2 Headless-Screenshots
(saigon-by-scooter, grubynabramke). Straits Rush ohne Cover:
Headless-Browser zeigt nur Schwarzbild (zweimal, auch mit
SwiftShader + längerer Wartezeit) — Emoji-Platzhalter.
Lernpunkt: `--virtual-time-budget` hängt bei WebGL-Loops,
`--timeout` + `--enable-unsafe-swiftshader` funktioniert.

**Verifikation:** Node-Check 1316/1316/1316, 875 Entwickler
(nicht leer), 32 Genres, 30 Modelle, 510 ohne Modell, 140
mit Code-Link. `npm run build` (1309 Cover zu 600px WebP),
`npm run deploy` → Version 9b899332, live geprüft: games.js
1316 mit den 12 neuen IDs, alle 11 Cover unter
`/public/images/{id}.webp` HTTP 200. WH-002, Diary 2027-01,
LTM-Index und README (Kopfzeile + Grid) aktualisiert.
