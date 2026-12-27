# WP-2026-12-27-RES-INTAKE-19-batch-25-neuespiele-10 — Batch 25: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-27

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 24: Duplikat-Check (normalisierte URL + ID +
  Host-/Produkt-Check), Recherche je Spiel (Meta/og/JSON-LD, nichts
  erfinden), Eintrag ans Ende von `games.js` (DE + EN), Validierung,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push. `NEUESPIELE.txt` nicht committen.
- Besondere Anweisung in der Liste: Gesamte Liste
  `https://astra-games.ycombinator.com/?kind=games` durchgehen und nur
  Spiele aufnehmen, deren Folgeseiten einen echten Play-Button haben
  (keine reinen X-Links).
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).

## Ergebnis (754 → 1178, 424 neue Einträge)

- **Direkt (42):** aus 49 URLs in `NEUESPIELE.txt`, 7 Duplikate
  (`1300rally`, `tel-aviv-alive`, `strada-passo-sera`,
  `tokyo-subway-simulator`, `back-door`, `quarantine`, `parallax`).
  Übersprungen: 2 anonyme Claude-Artifacts (Cloudflare-Wand, wie Batch 18),
  Apple-App-Store-Eintrag, CK-My-Apps-Substack-Infoseite.
- **Astra (382):** vollständige Liste per API
  `/items?kind=games&before=<nextBefore>` (per CDP-Netzwerk-Capture
  gefunden): 432 Einträge, 401 mit `playUrl`, 31 X-only ausgeschlossen.
  Duplikat-Abgleich: 15 Play-URLs + 3 über Astra-Seiten-URL
  (`hold-my-hand`, `lampblack`, `fluffdown`). YouTube-only
  (`The Broken Sky`, `youtu.be/q_KPwp2OXBM`) ausgenommen. Alle mit
  Modell `GPT Astra 6.3`, DE-Beschreibung übersetzt, Genres per
  Heuristik + 80 manuelle Zuordnungen, 65 mit Code-Link.
- **Cover:** 412/424 — 381 Astra-`thumbnailFallbackUrl` + 27 og-Images
  + 4 Screenshots. Ohne Cover: `starline` (Thumbnail 404),
  `the-far-eye`, `pacific-126`, `axc-fight-night`,
  `spider-man-istanbul`, `yuanmingyuan-walk`, `arrakeen`, `dust`,
  `schoeppingen`, `kran-kirana`, `jeep-pass`, `silent-ward`.
- **Validierung:** 1178 Einträge, 1178 eindeutige IDs/URLs, keine
  ungültigen Genres, keine leeren Beschreibungen im Batch.
- **Deploy:** `be80d7a9`, live geprüft (1178, Covern als WebP 200).
- **Doku:** WH-002 (1178/790 Entwickler/30 Modelle), Diary, LTM #34.

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check (normalisierte URLs + IDs + Host-/Produkt-Check).
3. [x] Recherche je Kandidat (Meta/og/JSON-LD + Body).
4. [x] Neue Spiele in `games.js` übernehmen (DE + EN, unbekannte Felder leer).
5. [x] Validierung + Cover.
6. [x] `npm run deploy` + Live-Check.
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.
