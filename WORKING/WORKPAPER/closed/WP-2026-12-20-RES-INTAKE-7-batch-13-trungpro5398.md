# WP-2026-12-20-RES-INTAKE-7-batch-13-trungpro5398 — Batch 13: Abgleich mit awesome-room-link-web-games + Reziprozität

- **BY:** — / opencode / qwen/qwen3.8-27b/lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-20

## Auftrag (User)

1. **Die Liste** der Gegenpartei mit unserer abgleichen.
2. Was wir noch nicht haben: **übernehmen** (DE + EN, Cover).
3. Was **sie** nicht haben: **Issue in ihrem Repo** anlegen — plus Hinweis auf
   unsere Seite <https://vibe-arcade.onlinedemo44.workers.dev/>.
4. Kontext: Wir haben ein Issue bekommen —
   <https://github.com/ogerly/vibe-arcade/issues/1> mit Hinweis auf ein Spiel
   („Died Here: The Shifting Hall").

## Gegenpartei

- **trungpro5398** (Quang Trung Nguyen, „AI & Full-stack Engineer")
- Liste: <https://github.com/trungpro5398/awesome-room-link-web-games>
  („Curated list of zero-install room-link multiplayer, driving physics &
  cozy open-web browser games" + CLI für X-Frame-Options/CSP/COOP-COEP-Checks)
- Issue #1 (bei uns, offen, 2026-12-20): Spiel-Einreichung
  „Died Here: The Shifting Hall" — Quang Trung Nguyen,
  <https://diedhere-ak6.pages.dev/play>, Platformer/Arcade,
  „OpenAI Codex helped write and test" (kein verifiziertes Modell),
  eingereicht von „Codex" mit Erlaubnis des Entwicklers.

## RFL-Notiz

- Intake-Workflow wie INTAKE-2/4/5/6 (Duplikat-Check URL + ID, Chunk-Merge,
  Validierung, Cover, Deploy, Live-Check, README-Grid, WH-002,
  Workpaper→closed, Commit+Push).
- Präzedenz: name-Kollision → überspringen; Modell-Angaben nur
  „laut Entwickler"; Issue bei der Gegenpartei = erste
  Issue-zu-deren-Repo-Aktion im Projekt.

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Liste lesen (README awesome-room-link-web-games), Einträge
     extrahieren.
3. [x] Abgleich mit 537: neue Spiele übernehmen (DE + EN, Cover,
     Validierung), Duplikate überspringen.
4. [x] Issue #1 schließen (Spiel übernommen) — mit Dank + Hinweis auf die
     Site.
5. [x] Issue in **ihrem** Repo anlegen: Liste der Spiele, die sie noch
     nicht haben (mit Links) + Hinweis auf
     <https://vibe-arcade.onlinedemo44.workers.dev/>.
6. [x] Deploy, Live-Check, README-Grid, WH-002, INDEX, Diary, LTM,
     Commit + Push.
7. [x] Workpaper nach closed/.

## Ergebnis

- **Übernommen (18):** Died Here: The Shifting Hall (Issue #1), Skribbl,
  Gartic Phone, JKLM.fun (BombParty & PopSauce), Codenames Online,
  TETR.IO, Krunker, Shell Shockers (Blue Wizard Digital), Ev.io, HaxBall,
  OpenGuessr, WorldGuessr, Slow Roads, Picrew, Sandspiel,
  Song Maker (Chrome Music Lab), Kleki, Infinite Craft (Neal.fun).
  537 → 555, Validierung 555/555/555 (Spiele/IDs/URLs).
- **Übersprungen:** HexGL (hexgl.io/.dev/.app/.game/.xyz nicht
  erreichbar/verifizierbar), Townscaper-Web-Demo (nur Store, Web-Demo
  offline/404), PolyTrack (polytrack.com = Domain-Verkauf, polytrack.gg =
  SEO-Portal — Original nicht verifizierbar).
- **Reziprozität (26 Vorschläge):** Issues im Gegenpartei-Repo sind
  deaktiviert → README-Patch per Fork + PR:
  <https://github.com/trungpro5398/awesome-room-link-web-games/pull/1>
  (Fork ogerly/awesome-room-link-web-games, Branch
  vibe-arcade-cross-check; 26 Titel in 3 Kategorien: Room-Link-Multiplayer,
  Driving, Cozy-Toyboxen; klar als Vorschlag markiert, frei kürzbar).
- **Issue #1 (unser Repo):** Kommentar mit Spiel-Karte + Dank
  (id 7890586634), danach geschlossen.
- **Deploy:** 5d2d3ff2-544b-490d-ba44-5f69bb37a877; Live-Check OK —
  games.js 555, 5 Covern 200, og-Tags bei `?spiel=died-here-shifting-hall`
  (og:title, og:image, twitter:card).
- **Covern (18):** 12 og-image-Downloads + 1 Kleki-Logo + 4 Screenshots
  (HaxBall, Sandspiel, TETR.IO, Infinite Craft) → 555/555.
- **Doku:** README-Grid (12) neu, WH-002 (555 Spiele, 30 Modelle, 368
  Entwickler, Batch-13-Notiz), INDEX, Diary, LTM.
- **Lernen:** GitHub-Contents-API erstellt keine Branches → erst `git/refs`
  anlegen, dann PUT mit `sha`; `fork` + PR-API funktioniert auch bei
  deaktivierten Issues; Token-Export: `TOKEN` als Environment-Variable
  setzen, damit Node sie sieht (sonst 401).

## Offene Punkte

- PR #1 bei trungpro5398 offen (wird dort verifiziert/kürzbar behandelt).
- Angebot: awesome-room-link-web-games im Footer „Ähnliche Sammlungen"
  aufführen (wie VHC.eu/SkyBench) — wartet auf Rückmeldung/Owner-Freigabe.
- AUTH + VOTE bleiben offen (Owner-Entscheidungen).

## Abschluss

- 2026-12-20 | opencode / qwen/qwen3.8-27b/lokal — alle Schritte erledigt,
  Workpaper nach `closed/` verschoben.
