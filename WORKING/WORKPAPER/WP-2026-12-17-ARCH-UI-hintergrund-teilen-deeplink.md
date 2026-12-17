# WP-2026-12-17-ARCH-UI-hintergrund-teilen-deeplink — Hintergrund ohne three.js + X-Teilen-Button + Spiel-Deep-Link (Planung)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open (Planung, wartet auf Owner-Freigabe)
- **TOPIC:** ARCH
- **Datum:** 2026-12-17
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

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | nur Planung — Umsetzung nach Freigabe |

## Ist-Zustand (belegt)

- `index.html` lädt **three.js r128 vom CDN** (cdnjs, Zeile 371) — genutzt
  **ausschließlich** für den Hintergrund (`scene3d()`): 34 schwebende
  Neon-Formen, 500 Sternpunkte, Fog, Maus-Parallaxe,
  `prefers-reduced-motion` wird bereits respektiert. Die Spiele selbst
  laufen in iframes und sind nicht betroffen.
- X-Intents existieren schon zweimal (Header-Banner, Footer):
  `https://x.com/intent/post?text=%23vibearcade…` — Hashtag dort
  `#vibearcade`.
- Spiele tragen `id` (Slug), `genre`, `models`, `developer.socials` (X-Links
  erkennbar an `x.com`/`twitter.com`), `code` — alle Bausteine für
  Share-Text und Deep-Link sind also vorhanden.

## Teil 1 — Hintergrund ohne three.js

| Variante | Beschreibung | Bewertung |
|---|---|---|
| **A. CSS-Neon-Hintergrund (Empfehlung)** | Gleiche Bildsprache in reinem CSS: Farbverlauf (Nachtblau), 2–3 „Nebel“-Radialgradienten in Pink/Cyan, dezentes Sternfeld als `box-shadow`-Streuen oder zwei animierte Gradient-Layer; optional langsame Drift per CSS-Keyframes (`prefers-reduced-motion` weiter respektiert) | 0 KB Bibliothek, kein CDN, schnellerer First Paint, gleiche Farbwelt |
| B. Statisch flach | Nur Verlauf, keine Animation | am sparsamsten, wirkt stiller |
| C. SVG-Animation | Ein leichtes Inline-SVG mit 2–3 animierten Formen | hübsch, aber mehr Pflege |

**Umsetzung:** `<script src="…three.min.js">` entfernen, `scene3d()` und
`#bg`-Canvas entfernen, CSS-Layer einbauen (Variable `--bg-layers`),
`prefers-reduced-motion` beibehalten. **Nebenwirkung positiv:** ca. 600 KB
CDN-Ladung und eine externe Abhängigkeit weniger; die Seite lädt dann
komplett ohne Dritt-Ressourcen.

## Teil 2 — Teilen-Button je Spiel (X)

**Vorlage (DE):**
`Spielt „{name}“ — {genre} · {model} — von @{dev} {code-url}`
**Vorlage (EN):**
`Play "{name}" — {genre} · {model} — by @{dev} {code-url}`

- **Intent-URL:** `https://x.com/intent/post?text={text}&url={deep-link}`
  (Deep-Link per `url`-Parameter → X hängt die Vibe-Arcade-Adresse an und
  baut die Link-Card; der Spiel-Link steht zusätzlich im Text).
- **Bausteine mit Priorität** (X-Limit 280 Zeichen, donc):
  1. pflichtig: Spielname + Deep-Link (`url`-Param) + **#VibeArcade**
  2. dann: `@{dev}` (X-Handle aus `developer.socials`, erkennt
     `x.com/<handle>` / `twitter.com/<handle>`; Entwickler ohne X-Handle
     fallen stillschweigend weg)
  3. dann: Genres + Modell (Komma-Liste)
  4. dann: Code-Link (falls `code` gesetzt — als eigene URL im Text)
- **Platzierung:** Icon-Button (X-Logo) auf jeder Karte (stopptPropagation
  gegen Karten-Klick) und ein voller „Auf X teilen“-Button im Detail-Modal.
- **i18n:** `shareAria` / `shareTitle` (de/en), `shareBy` („von“/„by“).
- **Hinweis Hashtag:** Auftrag schrieb „#VibeAcrade“ — im Bestand steht
  `#vibearcade` (Header/Footer). **Empfehlung: einmalig auf `#VibeArcade`
  vereinheitlichen** (lesbar, gleiche Marke) — Header-Banner, Footer,
  Share-Buttons und Doku gemeinsam umstellen. Entscheidung offen.
- `target="_blank" rel="noopener"` wie überall; Share-Button auch im
  PROD-Modus aktiv (read-only der Seite bleibt unberührt).

## Teil 3 — Spiel-Deep-Link mit Auto-Modal

- **Format:** `https://vibe-arcade.onlinedemo44.workers.dev/?spiel={id}`
  (Query, einfach teilbar; `id` = Slug aus `games.js`).
- **Verhalten beim Laden:** `URLSearchParams` → Spiel per `id` suchen →
  existiert es, Scroll zur Karte + **Modal öffnet automatisch** (wie
  Klick auf die Karte); existiert es nicht (gelöscht/Tippfehler) → stille
  Fallback-Ansicht ohne Fehler.
- **URL-Aufräumen:** `history.replaceState` behält `?spiel=` bei (Weiter-
  teilen bleibt möglich); nur leere Parameter werden entfernt.
- **Mehrsprachigkeit:** Modal öffnet in aktiver Sprache
  (`descriptionEn`/`description` wie gehabt).
- **Ausbau-Stufe 2 (optional):** Der Worker kann bei `?spiel=`-Aufrufen die
  `og:`-Meta-Tags des HTML dynamisch ersetzen (Titel + Cover-Bild des
  Spiels) — dann zeigt X eine echte Spiel-Karte statt der Seiten-Card.
  Aufwand mittel (HTML-Rewrite + Edge-Cache beachten); erst abstimmen.

## Aufwand

| Schritt | Umfang |
|---|---|
| three.js raus + CSS-Hintergrund | klein (ein Script-Tag, eine Funktion, CSS-Layer) |
| Share-Button (Karte + Modal, Text-Builder, i18n) | mittel |
| Deep-Link + Auto-Modal | klein |
| Konsistenz #VibeArcade (Header/Footer/Doku) | klein |

## Offene Fragen (an den Owner)

1. Hintergrund: Variante A (CSS-Neon, animiert) oder B (statisch flach)?
2. Hashtag endgültig `#VibeArcade` (statt `#vibearcade`) — überall?
3. Ausbau-Stufe 2 (dynamische OG-Tags für X-Cards) mit umsetzen oder später?
4. Code-Link in den Share-Text (verbraucht Zeichen) oder nur Deep-Link +
   Entwickler-Hinweis?
