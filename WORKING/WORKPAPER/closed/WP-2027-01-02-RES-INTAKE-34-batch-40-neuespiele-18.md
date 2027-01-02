# WP-2027-01-02-RES-INTAKE-34-batch-40-neuespiele-18 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2027-01-02
- **Auftrag (User):** `NEUESPIELE.txt` — neue Spiele übernehmen,
  was noch nicht vorhanden ist. Datei wurde nach Batch 39 ersetzt
  (13 Kandidaten aus Batch 39 nicht mehr enthalten, Bondi doppelt
  aufgeführt). Hinweis: Der erste Ausgangsstand unten (18 Bullets)
  stammte von einer früheren Fassung der Datei; die aktuelle Datei
  (Stand der Abarbeitung) enthält 33 Top-Einträge, 32 eindeutige
  Spiel-URLs (Bondi, Parking und Stadion360 doppelt, plus Social-/
  Code-Links).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2027-01-02)

- `games.js`: 1327 Spiele (Batch 39, Commit c95dac3; Zwischenstand
  b459150).
- `NEUESPIELE.txt` uncommittet, 33 Top-Einträge, 32 eindeutige
  Spiel-URLs.
- Duplikate: `hakawy-el-hara.pages.dev` = `street-tales` (exakte URL);
  `blade-runner-legacy.vercel.app` leitet per 307 auf die eingetragene
  `blade-runner-legacy.pages.dev`. Bondi, Parking und Stadion360
  stehen jeweils doppelt in der Datei.
- Übersprungen (5): hakawy (Duplikat), blade-runner-legacy (Umleitung
  auf Bestand), playiceslam (nur Steam/PC, kein Browser-Spiel wie in
  Batch 35), volata (nur Warteliste und Video, kein Spielbar),
  claude.ai/artifact (nur generische Seite, Headless zeigt nur
  Cloudflare-Sicherheitsprüfung, kein Titel).
- Neu (27): miyubishigi, sommarvik, blood-bondi, seven-yachts,
  terminus-world, second-landing, endless-road, gijon, stadion360,
  legends-xi, snow-studio, low-orbit, ponpon-neko, bus-race-off-road,
  son-yeniceri, the-conductor, trasgu, robotos, palisades-tahoe,
  zokko-cat-3d, parking-game, pikespeak-hill-climb, mou-neteru,
  final-circle, noname-soccer, kegari-biyori, ash-in-shibuya.

## Plan

1. Jede neue Ziel-Seite abrufen, belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre,
   Code-/Social-Links). Nichts erfinden.
2. Duplikat prüfen (normalisierte `url`, ID, Umleitungen).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2027-01-02"`), fehlende Cover per og:image holen
   (Bildinhalt prüfen).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`,
   `npm run deploy`, live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile, LTM-Index, README-Grid
   aktualisieren, Workpaper abschließen und nach `closed/`
   verschieben, committen und pushen.

## Ergebnis

- **Übernommen (27):** miyubishigi, sommarvik, blood-bondi,
  seven-yachts, terminus-world, second-landing, endless-road,
  gijon, stadion360, legends-xi, snow-studio, low-orbit,
  ponpon-neko, bus-race-off-road, son-yeniceri, the-conductor,
  trasgu, robotos, palisades-tahoe, zokko-cat-3d, parking-game,
  pikespeak-hill-climb, mou-neteru, final-circle, noname-soccer,
  kegari-biyori, ash-in-shibuya.
- **Übersprungen (5):** hakawy (Duplikat), blade-runner-legacy
  (307 auf Bestand), playiceslam (nur Steam/PC), volata (nur
  Warteliste), Claude-Artifact (Cloudflare, kein Titel).
- **Cover:** 23/27 (20 og:images + 3 Headless-Screenshots, Bildinhalt
  per Kontaktbogen geprüft; ohne Cover: seven-yachts, terminus-world,
  palisades-tahoe, zokko-cat-3d — Headless zeigt nur Ladeschirme,
  auch mit 30-s-Timeout identische Dateien).
- **Prüfung:** `games.js` 1354 Spiele, IDs/URLs eindeutig;
  `npm run build` ok (1336 Bilder optimiert).
- **Deploy:** f9b23963, live geprüft (1354 Spiele, alle 23 Covern 200).
- **Doku:** WH-002 auf 1354/898 Entwickler/32 Genres/30 Modelle
  aktualisiert, README-Kopfzeile + Grid neu, DIARY-Zeile und
  LTM-Index #53 ergänzt.
- **Learn:** Ausgangsstand des Workpapers war veraltet (18 Bullets) —
  die Datei war nachträglich angewachsen. Erst Inventar (alle URLs
  gegen `games.js`) vor Plan-Zahlen vertrauen.
