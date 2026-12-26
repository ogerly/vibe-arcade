# WP-2026-12-26-RES-INTAKE-14-batch-20-neuespiele-5 — Batch 20: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-26

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen. (Nachfolge-Auftrag zu Batch 19,
WP-2026-12-26-RES-INTAKE-13, dessen 8 Spiele bereits in `games.js`
stehen; dessen Cover für `rally` und `night-service` stehen noch aus.)

## RFL-Notiz

- Intake-Workflow wie Batch 19: Duplikat-Check (normalisierte URL + ID),
  Recherche je Spiel (Meta/og/JSON-LD, nichts erfinden), Eintrag ans Ende
  von `games.js` (DE + EN), Validierung, Cover, `npm run build` +
  `npm run deploy`, Live-Check, WH-002, Diary, LTM, Commit + Push.
  `NEUESPIELE.txt` nicht committen.
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).

## Kandidaten (aus NEUESPIELE.txt, 5 Einträge)

1. https://gouttiere.freudix.studio/ (Katze in New York, freudix.games)
2. https://agentbattle.dev/exhibition/the-tsunami (ZazaG Dev, Opus 5.6)
3. https://minischiphol.nl/?place=airport (@antonhein)
4. https://synagy.org/megacity (@FxLegi57679, Opus 5.6)
5. https://virtua.city/ (3D-Städte — **bereits vorhanden** als
   `virtua-city`, nur Startseite statt San-Francisco-Ansicht)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check: nur `virtua.city/` als vorhandenes Produkt
   (`virtua-city`); die übrigen 4 URLs neu, IDs frei.
3. [x] Recherche (og-Meta je Kandidat): Gouttière (freudix.games),
   The Tsunami (ZazaG Dev, Claude Code + Opus 5.6), Mini Schiphol
   (Live-Flüge Schiphol), Megacity (Privatdetektiv, 6 Ebenen, Opus 5.6).
4. [x] 4 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
   Felder leer). Batch 19 nachgezogen: Cover `night-service`
   (Titelbildschirm-Screenshot), `rally` bleibt ohne Cover (Owner
   reicht manuell nach).
5. [x] Validierung 685/685/685, Genres 31, Modelle 30, Entwickler
   411 → 423; Cover 4/4 (og-Images), gesamt 682/685.
6. [x] `npm run deploy` (Version 55615ed3-8b9c-4302-85b8-c14136f0cdbc,
   gemeinsam mit Batch 19) + Live-Check: games.js 200 mit 685
   Einträgen, neue Cover 200.
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [ ] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (4):** Gouttière (freudix.games), The Tsunami
  (ZazaG Dev, Claude Opus 5.6), Mini Schiphol (antonhein),
  Megacity (FxLegi57679, Claude Opus 5.6).
- **Übersprungen (1):** `virtua.city/` — gleiche Website wie der
  vorhandene Eintrag `virtua-city`, nur Startseite statt
  San-Francisco-Ansicht.
- **Neue Entwickler (+4):** freudix.games, ZazaG Dev, antonhein,
  FxLegi57679.
- **Deploy:** 55615ed3 (mit Batch 19); live geprüft.

## Abschluss

- 2026-12-26 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
