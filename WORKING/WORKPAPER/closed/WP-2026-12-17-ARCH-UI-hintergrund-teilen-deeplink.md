# WP-2026-12-17-ARCH-UI-hintergrund-teilen-deeplink — Hintergrund ohne three.js + X-Teilen-Button + Spiel-Deep-Link

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (umgesetzt 2026-12-18)
- **TOPIC:** ARCH
- **Datum:** 2026-12-17 (Umsetzung 2026-12-18)
- **Auftrag (User):**
  1. Hintergrund der Seite ändern und **three.js rauswerfen**.
  2. Jedes Spiel bekommt einen **Teilen-Button zu X** — mit Link zu Vibe
     Arcade und dem Spiel, dem Code-Link (falls vorhanden) und dem
     X-Namen des Entwicklers (die Entwickler supporten und damit Vibe
     Arcade bekannter machen). **#VibeArcade** immer als Hashtag, sonst
     Genre und Modell.
  3. Prüfen: für jedes gelistete Spiel einen **URL-Tag**, damit sich beim
     Besuchen des über X geteilten Links das Modal des Spiels automatisch
     öffnet (Deep-Link).

## Entscheidungen (Umsetzung 2026-12-18)

- Hintergrund: **Variante A** — reines CSS-Neon-Layer-Set (Farbverlauf +
  Sternfeld aus Radialgradients + langsame Drift-Keyframes;
  `prefers-reduced-motion` greift über die bestehende global-Regel).
- Hashtag: **#VibeArcade** überall (Header-Banner, Footer, Share-Buttons,
  i18n-Texte — #vibearcade restlos ersetzt).
- OG-Ausbau (Stufe 2, dynamische X-Cards): **offen**, als bekannter Punkt
  in WH-001 dokumentiert.
- Code-Link: im Share-Text enthalten, wenn `code` gesetzt ist.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen |
| `workpaper_open` | ✅ dieses Workpaper (open → closed) |
| `authorship_present` | ✅ BY-Header |
| `tools_gated` | erfüllt |

## Umgesetzt

1. **three.js raus:** `<script src="…three.min.js">`, `scene3d()` und
   `#bg`-Canvas entfernt (~3,7 kB Code + ca. 600 kB CDN-Ladung); die Seite
   lädt jetzt **ohne Dritt-Ressourcen** (nur YouTube-Embeds nach Klick).
2. **CSS-Hintergrund:** `.bg-fx` — festes Layer mit Neon-Sternfeld
   (Radialgradients) + driftende Nebel-Layer (`bgdrift`, 26 s, alternate).
3. **Teilen-Button:** `shareUrl(g)` baut die X-Intent-URL
   (`text` + `url`-Parameter): Name, Genre · Modell, `@handle` aus
   `socials` (x.com/twitter.com erkannt), `#VibeArcade`, Code-Link falls
   vorhanden — auf 275 Zeichen inkl. Deep-Link gekürzt (…). Buttons auf
   jeder Karte (X-Icon) und im Detail-Modal („Auf X teilen"), i18n
   `shareBy`/`shareBtn`/`shareAria`.
4. **Deep-Link:** `?spiel={id}` — beim Laden Spiel suchen, Detail-Modal
   automatisch öffnen, Karte in die Mitte scrollen; unbekannte IDs fallen
   still zurück. Boot-Aufrufe (`applyI18n(); render();`) beim Entfernen
   von scene3d versehentlich mitgelöscht und direkt wiederhergestellt.
5. **#VibeArcade-Konsistenz:** 2 Intent-Links in index.html + 6 i18n-Texte
   umgestellt.
6. **Validierung:** Inline-Scripts syntax-geprüft (2/2 OK), Build + Deploy
   (Version `531d4986`), Live-Check: three.js weg, bg-fx/Share/Deep-Link
   live, 418 Spiele unverändert.

## Offene Punkte

- Ausbau-Stufe 2: dynamische `og:`-Tags für echte X-Cards
  (Worker-HTML-Rewrite) — siehe WH-001 „Bekannte Grenzen".
- Die acht i18n-Begriffe der Sektion „Ähnliche Sammlungen" bleiben
  unberührt; share-Keys ergänzt.

## Abschluss

- Umgesetzt und live geprüft (Version `531d4986`); WH-001 aktualisiert
  (Struktur, Netzwerk, Funktionen, Designentscheidungen, Grenzen);
  Workpaper nach `closed/`.
