# WP-2027-01-02-RES-INTAKE-30-batch-36-neuespiele-7 — NEUESPIELE.txt abarbeiten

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

- `games.js`: 1288 Spiele, IDs/URLs eindeutig (Batch 35, Commit c406387).
- `NEUESPIELE.txt` uncommittet: erste 11 Kandidaten = Batch 35 (abgearbeitet),
  neue Kandidaten ab Zeile 65: 7 (augsburg-interaktiv.de,
  atlaszamkow.pl, benswk.itch.io/loupe, kobahub.dev/drive,
  bordeaux-3d.pages.dev, kaijuchaos.xikhar.com, falcoifoc.cat/combat).
- Owner-Cover untracked vorhanden: `public/images/atlaszamkow.png`,
  `public/images/kaijuchaos.png` (Inhalt noch zu prüfen).

## Plan

1. Jede neue Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, Umleitungen, gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2027-01-02"`), Cover nach `public/images/{id}`
   (Owner-Screenshots, og:image, sonst Headless-Screenshot).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (7, 1288 → 1295), alle mit DE/EN-Beschreibung,
`added: "2027-01-02"`:** Augsburg interaktiv (Christian Strohmayr,
Claude-Agenten — Making-of nennt Claude- und GPT-Agenten, Modell nur
als „Claude" belegt; BEWEGT.content), Atlas of Polish Castles
(Entwickler/Modell unbekannt, og:description), Loupe (benswk,
Claude Opus 5.6 + three.js nur aus Listenangabe — itch.io liefert
per curl und Headless nur Cloudflare-Challenge, daher ohne Cover),
RAVE34 (kamenev.72, Winter-Drift, 5 BMW von E30 bis E92; die
Listen-URL `kobahub.dev/drive` ist nur eine Showcase-Seite mit
Play-Link auf `rave34.com/`, dort eingetragen), Bordeaux en 3D
(Laura Decroix, 215 Orte, 84 Geschichten, TBM-GPS), Kaiju Chaos
(xikhar, WebGPU + selbst entwickelte Physik-Engine, Code-Link)
und Falcó & Foc (rrafols, Luftkampf über Katalonien, Apache 2.0,
Code-Link; saubere `/combat/`-URL statt `?battle=`-Parameter).

**Übersprungen:** keine. Keine Duplikate (normalisierte URL, ID und
Namensabgleich geprüft).

**Cover (6/7):** 2 Owner-Screenshots (atlaszamkow, kaijuchaos —
Bildinhalt geprüft) + 4 og:images (augsburg-interaktiv.jpg,
rave34.jpg, bordeaux-3d.jpg, falco-foc.jpg, Bildinhalt geprüft).
Loupe ohne Cover (Emoji-Platzhalter).

**Verifikation:** Node-Check 1295/1295/1295, 864 Entwickler
(nicht leer), 32 Genres, 30 Modelle, 494 ohne Modell, 136 mit
Code-Link. `npm run build` (1283 Cover zu 600px WebP), `npm run deploy`
→ Version 98bd6911, live geprüft: games.js 1295 mit den 7 neuen
IDs, alle 6 Cover unter `/public/images/{id}.webp` HTTP 200.
WH-002, Diary 2027-01, LTM-Index und README (Kopfzeile + Grid)
aktualisiert.

**Nicht übernommen / unangetastet:** `NEUNEU.md` und
`public/images/neon-drift-2055.png` lagen bereits untracked vor und
gehören nicht zu dieser Liste — nicht verändert, nicht committet.
`NEUESPIELE.txt` bleibt wie bisher uncommittet.
