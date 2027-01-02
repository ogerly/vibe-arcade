# WP-2027-01-02-RES-INTAKE-35-batch-41-neuespiele-6 — NEUESPIELE.txt, Rest nach Batch 40

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2027-01-02
- **Auftrag (User):** `NEUESPIELE.txt` — neue Spiele übernehmen,
  was noch nicht vorhanden ist (Bestätigung nach Abgleich).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2027-01-02)

- `games.js`: 1354 Spiele (Batch 40, Commit 9076226).
- `NEUESPIELE.txt` wurde nach Batch 40 ersetzt/ergänzt
  (Datei-Zeitstempel 18:19, Commit 09:09). Die Datei enthält jetzt
  42 Top-Einträge plus 1 eingerückten Untereintrag
  (Snowboard unter Legends XI) = 43 Erwähnungen,
  2 Doppelungen in der Liste (Bondi, Parking-Game) → 41 eindeutige Spiele.
- Bereits in Batch 40 übernommen (32): miyubishigi, sommarvik,
  blood-bondi, seven-yachts, terminus-world, second-landing,
  endless-road, blade-runner-legacy (307 auf Bestand),
  gijon, stadion360, street-tales (hakawy), legends-xi, snow-studio,
  low-orbit, ponpon-neko, son-yeniceri, the-conductor, trasgu,
  robotos, palisades-tahoe, zokko-cat-3d, parking-game,
  mou-neteru, pikespeak-hill-climb, final-circle, noname-soccer,
  kegari-biyori, ash-in-shibuya, bus-race-off-road, mostly-flat,
  1300rally, akcja-zima.
- Bereits in Batch 40 geprüft und übersprungen (3, unverändert):
  playiceslam (nur Steam/PC, Meta „Coming to Windows PC on Steam first"),
  volata (nur Warteliste/Video, kein Spielbar), Claude-Artifact
  (nur generische Seite, kein Titel).
- Neu und unbearbeitet (6): Joya (kininarunote34), Rimal Nöbeti,
  Minga City, The Last Class, Tank Bund, Railgun Proving Ground.

## Plan

1. Ziel-Seiten der 6 abrufen, belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre,
   Code-/Social-Links). Nichts erfinden — unbekannte Felder leer.
2. Duplikat prüfen (normalisierte `url`, ID).
3. Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2027-01-02"`); Cover aus `og:image` holen
   (Bildinhalt prüfen), fehlende Cover ohne Cover lassen.
4. Prüfen (Node-Validierung, Duplikate), `npm run build`,
   `npm run deploy`, live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile, LTM-Index, README + README.de
   (Kopfzeile + Grid) aktualisieren, Workpaper abschließen und
   nach `closed/` verschieben, committen und pushen.

## Ergebnis

- **Übernommen (6):** joya (除夜の跳弾, kinarunote34,
  https://x.com/kininarunote34), rimal-nobeti, minga-city,
  the-last-class (Claude Opus 5.6, nur Listenangabe),
  tankbund (gvrkiran, Astra-Angabe ohne Version → Modell leer),
  railgun-proving-ground.
- **Übersprungen:** playiceslam, volata, Claude-Artifact —
  bereits in Batch 40 geprüft und übersprungen (Steam-only,
  nur Warteliste, kein Titel); Seiten erneut abgerufen,
  Befund unverändert.
- **Cover:** 4/6 (og:images: joya, rimal-nobeti, minga-city,
  railgun-proving-ground; Bildinhalt per Bildansicht geprüft;
  ohne Cover: the-last-class, tankbund — keine og:image).
- **Prüfung:** `games.js` 1360 Spiele, IDs/URLs eindeutig,
  899 Entwickler, 32 Genres, 30 Modelle; `npm run build` ok
  (1340 Bilder optimiert).
- **Deploy:** 94d529ec, live geprüft (1360 Spiele, alle
  4 Covern 200, Deep-Link `?spiel=the-last-class` 200).
- **Doku:** WH-002 auf 1360/899 Entwickler/32 Genres/30 Modelle
  aktualisiert, DIARY-Zeile, LTM-Index #54, README + README.de
  (Kopfzeile + Grid, letzte 12) neu.
