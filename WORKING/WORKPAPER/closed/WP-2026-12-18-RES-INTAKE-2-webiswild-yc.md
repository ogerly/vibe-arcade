# WP-2026-12-18-RES-INTAKE-2-webiswild-yc — Batch 9: Einzelspiele + Abgleich webiswild & astra-games

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-18
- **Auftrag (User):**
  1. Einzelspiele: opengame.io/g/u3bmuyb2ti, opengame.io/g/cc6fn92z9z
     (zweimal genannt), voyage-gamma-seven.vercel.app,
     aloft.aryaajitnair.chatgpt.site, Salmon Run (+ Code-Repo + Cover-Pfad),
     Kandy 3D (keshan_07, Astra 6.3, three.js + OpenStreetMap)
  2. **webiswild.com** prüfen: Abgleich mit unserer Liste, fehlende
     übernehmen, Links prüfen.
  3. **astra-games.ycombinator.com**: Abgleich, fehlende übernehmen.
  4. Bereits im Bestand: `open-racer` (open-racer.com/sim) — kein neuer Eintrag.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Batches 1–8 (100 → 418) alle closed. Abgleichs-Workflow wie bei
  awesome-list (INTAKE-1) und SkyBench (INTAKE-6). Kein Konflikt.

## Recherche

**Einzelspiele (6):** Farline und Windwing (OpenGame), Voyage (Flight,
fünf Welten), Aloft (Papierflieger, ChatGPT), Kandy: City in 3D
(keshan_07, Astra 6.3, three.js + OpenStreetMap), Salmon Run (petergpt,
Astra 6.3, WebGPU, Code-Repo, Cover aus Repo-Media).

**webiswild.com (geprüft):** Kuratoren-Seite von Thomas Geelens („AI
Projects, Browser Games & Creative Tools", 52 Play-Seiten, Sitemap +
MCP). Aus den 52: 21 **Spiele/Erlebnisse** übernommen (URLs je aus der
Play-Seite extrahiert); ausgeschlossen: Filme/Tracking-Shots (Edinburgh,
Texas, Wakeboard), Tools/Bibliotheken (Airglide, Polyfork, Babylon-
Playground, Teardown — nur Repo-Link, keine spielbare URL, Trillion3D,
TRELLIS.2, Lune, MCP for Blender, Free UI Resources, Engine-Verweise),
Trail Running Game (keine verifizierbare Spiel-URL, Spline-Embed);
bereits im Bestand: Afterlight, Hushwater, Reykjavik, Farline, Abyssal
Garden, Golden Line, Koenji, Sprite Stacking. Übrig: 52 − 8 vorhanden −
9 nicht passend − 21 neu − … = 21 neue Einträge.

**astra-games.ycombinator.com (geprüft):** HN-Kurator-Seite („The best 3D
games, worlds and videos made with Astra 6.3", 198 gelistet, Daten als
JSON im HTML; Sortierung Most-liked, Initial-Payload 24 Einträge).
24 Einträge: 9 bereits im Bestand (Afterlight, Strada, Blackrain-Post u.
a.), 2 nur X-Post/Video ohne spielbare URL (übersprungen, samt Titel im
Workpaper), **13 mit echten URLs übernommen** — alle mit
`models: ["GPT Astra 6.3"]` (Kuratorium nur für Astra 6.3). „Night
Shift" (Krankenhaus-ICU) bekam zur Unterscheidung von unserem „Night
Shift" (Chiro) den Anzeigenamen „Night Shift: ICU".

## Umsetzungs-Schritte

1. [x] Einzelspiele recherchieren (6).
2. [x] webiswild-Katalog abgleichen (21 Übernahmen, Ausschlüsse begründet).
3. [x] HN-Katalog abgleichen (13 Übernahmen, X-only-Einträge übersprungen).
4. [x] Einträge in `games.js` (DE + EN) → **458 Spiele**, IDs/URLs eindeutig.
5. [x] Cover: Salmon-Run-WebP aus Repo + 38 Chrome-Screenshots (nativer
   Playwright-Chromium, Parallelität 5, Timeout 35 s) + 7 webiswild-Sozial-
   Thumbnails als Fallback für headless-blockende Seiten (jasonmichalas-
   GitHub-Pages, rocketbuilder, cheers-virtual-set, open-grand, umarell-fm).
   **458/458 Spiele mit Cover.**
6. [x] Validierung, Deploy (Version `756f01b3`), Live-Check: 458 Spiele,
   Cover 200.
7. [x] WH-002, Diary, INDEX, LTM; Commit + Push.

## Offene Punkte

- 130 Einträge ohne Modell-Angabe (Engine-only-Welten, webiswild- und
  HN-Nebenfunde ohne Modell-Aussage).
- HN-Katalog: nur 24 von 198 Einträgen im Initial-Payload — ein erneuter
  Abgleich (weitere Seiten/Filter) lohnt sich später.

## Abschluss

- Datenbestand 418 → 458 Spiele; Deploy live geprüft (Version `756f01b3`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
