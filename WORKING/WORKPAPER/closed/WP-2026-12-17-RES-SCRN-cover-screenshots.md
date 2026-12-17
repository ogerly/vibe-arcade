# WP-2026-12-17-RES-SCRN-cover-screenshots — Screenshots für Einträge ohne Vorschaubild

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):** „Zu Links, wo uns das Vorschaubild fehlt: bitte einen
  Screenshot von der Startseite machen." — eigenes Workpaper.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## Verfahren

1. Lückenliste: Einträge in `games.js`, deren `id` keine Datei in
   `public/images/` hat.
2. Headless-Chrome-Screenshot der Startseite (1280×800, Wartezeit für
   Lade-/Intro-Phasen), Ablage als `public/images/{id}.png`
   (Konvention laut READ-AGENT, Build macht daraus 600×600 WebP).
3. Fehlschläge (Login-Wände, 401/403/404, reine Download-Seiten, WebGPU-
   only-Sperrseiten) werden protokolliert und übersprungen — für diese
   bleibt der Emoji-Platzhalter.

## Ergebnis

- Lückenliste: **103 Einträge ohne Cover** (nach Batch 1–3, Stand 307 + Batch 3
  in Arbeit — 103 Lücken zum Start der Aktion).
- Werkzeug: Windows-Chrome headless aus WSL
  (`chrome.exe --headless=new --window-size=1280,800 --virtual-time-budget`),
  Konvertierung per sharp zu 800×800 JPEG (`public/images/{id}.jpg`, Qualität
  80); der Build macht daraus die 600×600-WebP-Kacheln.
- **Erster Durchlauf: 96/103 OK.** Fehlschläge (Timeout/Sperrseiten):
  midtown-mayhem, dead-signal, chronicle-of-conquest, tiger-mountain-flight,
  the-arcade, mengto-room-07, castle-ravenloft.
- **Retry (20 s Wartezeit): 7/7 OK** — alle 103 Lücken geschlossen.
- Auffällige kleine Dateien (< 15 KB) erneut geprüft (Bildvarianz via sharp
  stats): 3 Bilder ersetzt (inkwave, quarantine, turbo-kart-rally), Rest
  behalten — dunkle Seiten sind bei Horror-Spielen plausibel.
- patch.gg-Demos rendern teils erst nach Interaktion; ihre Covers zeigen die
  Laden-/Menü-Ansicht der Startseite.

## Deckung

- Danach: **340/340 Einträge mit Cover** (340 Dateien in `public/images/`),
  Deploy (Version `80e22d5c`) und Live-Check erfolgreich.

## Abschluss

- Auftragsziel erfüllt; Workpaper nach `closed/`.
