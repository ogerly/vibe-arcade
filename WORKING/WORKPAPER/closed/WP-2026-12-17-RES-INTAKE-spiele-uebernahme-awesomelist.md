# WP-2026-12-17-RES-INTAKE-spiele-uebernahme-awesomelist — Neue Spiele: Zackson + Lücken-Abgleich awesome-gpt-6.3-astra-games

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. Neues Spiel aufnehmen: **Zackson – Your World, Your City, Your Story**
     (https://city.grokstargames.xyz/).
  2. Bestand der README von
     https://github.com/momozi1996/awesome-gpt-6.3-astra-games prüfen und eine
     **Liste der uns fehlenden Spiele** erstellen.
  3. Fehlende Spiele **übersetzen (Deutsch + Englisch)** und in die Sammlung
     übernehmen.
  4. Nachtrag während der Session (weiterer Batch):
     the-toy-court, zippy-lotus-beacon-zest.grok.me (SlamClay),
     espresso3389.github.io/nekomu (Nekomu), samg-coder iso-rpg-engine,
     mengto.com (Room 07 + Tutorial-Video), playsummitvalley.com
     (Summit Valley, Nat Eliason), Northline (Crayon-Truck-Simulator,
     URL recherchiert: app.usecrayon.ai/play/northline).
     Wake-Rush-URL war schon im Bestand (kein neuer Eintrag).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper (Start: open, Ende: closed) |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Offenes Workpaper `WP-2026-12-17-MKT-DOCU-readme-sammlung-issues` (README/
  Issue-Workflow) — anderes Thema, blieb offen, kein Konflikt.
- Session 2026-12-16: Spiel-Batches bis 100 Einträge; WH-002 ist die
  Datenwahrheit und wurde nach dem Abgleich aktualisiert.
- Keine widersprechenden früheren Entscheidungen gefunden.

## Quelle & Lizenz

- **Quelle:** awesome-gpt-6.3-astra-games (momozi1996), README (ZH) +
  `games.yaml`, Stand 2026-12-15 (Link-Check-Snapshot), **215 Einträge** in
  11 Sammlungen; die README schreibt Sammlungen 1–8 (160 Einträge) aus,
  Sammlungen 9–11 (61 Einträge) stehen nur in `games.yaml` — der Abgleich
  nutzte beides.
- **Lizenz der Liste:** Inhalte/Short-Descriptions CC BY 4.0 (Attribution:
  "awesome-gpt-6.3-astra-games" / momozi1996). Die Spiele selbst sind fremde
  Werke der jeweiligen Entwickler (siehe PROJEKT-READ → Lizenz & Haftung).
- **Übersetzung:** Kurzbeschreibungen aus der Liste (ZH) nach DE + EN
  übertragen; Angaben zu Entwickler/Modell nur, wenn die Liste sie belegt.
  Unbelegte Felder bleiben leer (UI zeigt "Unbekannt").
  Modell-Angaben folgen der Liste (u. a. Hybrid-Projekte in `models`
  mitgeführt, z. B. Gemini, Qwen, Grok, Claude Opus).

## Abgleich (Ergebnis)

- Ausgang: 100 Spiele in `games.js`.
- In der Liste vorhanden (17): Aftershock (bei uns als Remix), Mossmere,
  Koharu Village (andere Domain: playkoharu.online), Foundry Shift, Black
  Rain, Sunwind, Afterlight, Métro Paris, bike.daracloud, Blacktide,
  Sunbreak Skate, Shuto Edenfall, Strada, Sea Worthy, Astra Vice, F1 Ameeet,
  Low Sun.
- **Nicht übernommen (6):** c4-006 (Google-Drive-Datei), c5-003 STILL (itch,
  Download), c5-005 Jacob (itch, Download), c11-001 (TapTap-Store),
  c11-002 (Dreamcast-Download), c11-003 Spectral Legion (iOS/PC-Website,
  Browserspiel unbestätigt) — allesamt keine sofort im Browser spielbaren
  Spiele (Sammelzweck laut PROJEKT-READ).
- **Fehlend = übernommen: 192 Einträge** aus der Liste (c1: 15, c2: 15,
  c3: 18, c4: 18, c5: 18, c6: 20, c7: 20, c8: 19, c9: 18, c10: 19, c11: 12)
  **+ 7 Einzel-Zugänge** (Zackson, SlamClay, Nekomu, Iso-RPG-Engine,
  Meng To Room 07, Summit Valley, Northline) **= 199 neue Einträge**.

## Umsetzung (abgeschlossen)

1. [x] Zackson recherchiert (X/@grokstargames: größtes realistisches
       Open-World-Browserspiel, wächst täglich, kein Login/Download/Werbung,
       600+ 3D-Modelle, gebaut mit Astra und Fable) und eingetragen.
2. [x] Lückenliste erstellt (README + `games.yaml`, URL-Abgleich).
3. [x] 199 Einträge in `games.js` angehängt (DE + EN, nur belegte Felder,
       Alleinstellungs-Hinweise wie „laut Entwickler" übernommen).
4. [x] 137 Covers aus `assets/screenshots/` der Liste als
       `public/images/{id}.jpg` übernommen (0 Fehler).
5. [x] Validierung: `games.js` lädt fehlerfrei, **299 Spiele, 299 IDs, 299
       URLs** (alle eindeutig).
6. [x] Build + Deploy (`npm run deploy`, Version `3b8a959c`), Live-Check:
       games.js liefert 299 Spiele, Zackson live, Beispiel-Cover 200.
7. [x] WH-002 (Datenbestand) aktualisiert: 299 Spiele, 30 Genres (neu: MOBA),
       16 Modelle (neu: Claude Fable, Claude Opus, Gemini, Gemini 4 Neon,
       Grok, Qwen), 219 Entwickler; Quelle/Herkunft vermerkt.
8. [x] Diary + INDEX ergänzt; Commit + Push.

## Offene Fragen (an den Owner)

- 62 neue Einträge ohne eigenes Cover (Liste hatte für Sammlungen 9–11 und
  die 12-15-Neuzugänge keine Screenshots; Einzel-Zugänge ohne Bild) — Karten
  zeigen den Emoji-Platzhalter. Covers können nachgereicht werden.
- 48 Einträge ohne Modell-Angabe (Liste nennt teils nur Werkzeuge); 6
  Einträge der Liste waren zum Snapshot-Zeitpunkt nicht erreichbar (HTTP
  401/403) — Einträge bleiben drin, URLs können später geprüft werden.

## Abschluss

- Datenbestand 100 → 299 Spiele; Deploy live geprüft (Version `3b8a959c`).
- Knowledge-Chain: WH-002 aktualisiert; Memory-Ingest folgt; Workpaper nach
  `closed/` verschoben.
