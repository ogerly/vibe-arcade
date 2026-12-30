# WP-2026-12-30-RES-MAINT-owner-screenshots-starline — Owner-Screenshots übernehmen, tote Seite prüfen

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (2026-12-30)
- **TOPIC:** RES
- **Datum:** 2026-12-30
- **Auftrag (User):** Screenshots für fünf Links liegen vor
  (`simatlas.png`, `real-tenjin-walk.png`, `typo-toys.png`,
  `slop-newyork.png`, `turbo-kart-rally.png`); `starline-mecha.netlify.app`
  scheint tot / „Site not available".

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen (Session-Protokoll, Batch 29); AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-30)

- `games.js`: 1227 Spiele. Alle fünf Links sind bereits im Bestand:
  `simatlas`, `real-tenjin-walk`, `kite-city` (`https://typo.toys/city`,
  ohne Trailing Slash), `slop-newyork`, `turbo-kart-rally` (hat schon ein
  kleines `turbo-kart-rally.jpg` von 10.666 Bytes).
- `starline`: URL ist ein MP4-Trailer (`/assets/flight98.mp4`), kein Cover.
- Neue PNG-Dateien liegen uncommittet in `public/images/`.

## Plan

1. Screenshots ansehen (Inhalt, Ladebildschirm vs. Spielbild) und mit den
   Einträgen abgleichen; Dateinamen auf die ID-Konvention bringen
   (u. a. `typo-toys.png` → `kite-city.png` prüfen).
2. Bei `turbo-kart-rally`: neues PNG gegen altes JPG abwägen, ggf. JPG
   ersetzen (nur eine Cover-Datei je ID).
3. `starline-mecha.netlify.app` Erreichbarkeit prüfen (Root + MP4);
   bei bestätigter Toten: Eintrag entfernen (Präzedenz Bereinigung 24.12.).
4. Prüfen, `npm run build`, `npm run deploy`, live gegenprüfen.
5. WH-002, DIARY, LTM-Index, Workpaper-INDEX aktualisieren, committen und
   pushen.

## Ergebnis

**Cover übernommen (5):**
- `simatlas.png` — Menübild mit Eiffelturm, direkt übernommen.
- `real-tenjin-walk.png` — Ladeschirm (9/10 MB). Headless-Chromium mit
  60-s-Budget zeigt ebenfalls nur den Ladeschirm; kein besseres Bild
  beschaffbar, daher Owner-Version genommen (besser als Emoji-Platzhalter).
- `typo-toys.png` → `kite-city.png` umbenannt: das Bild zeigt Kite City
  (Spielbild mit Toolbar), der Eintrag heißt `kite-city` und hatte bisher
  kein Cover.
- `slop-newyork.png` — Taxi-Fahrt durch Manhattan, ersetzt das in
  Batch 29 fehlende Cover (WebGPU-Problem erledigt).
- `turbo-kart-rally.png` — Titelbildschirm; ersetzt das alte
  `turbo-kart-rally.jpg` (Ladebildschirm), JPG gelöscht (nur eine
  Cover-Datei je ID).

**Entfernt (1):** `starline` — Startseite und `/assets/flight98.mp4`
antworten mit HTTP 503 „Usage exceeded" (Netlify, `server: Netlify`).
Eintrag war nur ein 96-s-Trailer ohne Cover; Präzedenz Bereinigung
24.12. (Sandspiel/The Garage/Cloudburst). Keine Cover-Datei vorhanden.

**Prüfung/Deploy:** Node-Validierung 1226/1226/1226 (1227 − 1),
alle fünf Cover vorhanden, `npm run build` (1211 Bilder optimiert),
`npm run deploy` Version `f7bae1d5`; live `games.js` = 1226,
`starline` nicht mehr enthalten, alle 5 Covern 200.

**Dateien:** `games.js` (−1 Eintrag), 5 neue PNGs in `public/images/`
(`typo-toys.png` → `kite-city.png`, `turbo-kart-rally.jpg` gelöscht),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`). `NEUESPIELE.txt` bleibt uncommittet.
