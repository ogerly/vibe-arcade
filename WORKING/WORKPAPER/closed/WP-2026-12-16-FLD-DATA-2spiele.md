# WP-2026-12-16-FLD-DATA-2spiele — 2 neue Spiele ergänzen

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** FLD
- **Datum:** 2026-12-16
- **Auftrag:** Zwei neue Spiele in `games.js` aufnehmen (Revelation: The
  Seven Seals, Koharu Village), bauen und auf Cloudflare Workers ausliefern,
  Doku-Zahlen aktualisieren.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Duplikat-Check: weder `play-revelation.pages.dev` noch
  `playkoharu.online` existiert in `games.js` (Stand 96).
- Vorgänger-Sessions am selben Tag: WP-…-FLD-DATA-5spiele (93) und
  WP-…-FLD-DATA-3spiele (96), beide closed.

## Recherche (belegbare Angaben)

| Feld | Revelation: The Seven Seals | Koharu Village |
|---|---|---|
| Quelle | Site (Text, game.js-Strings, Donate-Link) | Site-Meta + JSON-LD (author) |
| Name | Revelation • The Seven Seals (Titel) | Koharu Village (og:title) |
| Entwickler | stcgames (buymeacoffee.com/stcgames) | Paarangat (JSON-LD, x.com/paarangatrai, youtube.com/@paarangatrai) |
| Modell | keine Angabe → leer | keine Angabe → leer |
| Code | — | — |
| Cover | kein Bild (nur art/qr-code.png; alle anderen 200er = SPA-Fallback auf HTML) → Emoji-Platzhalter | /koharu-village-river-v1.png (1200×630) |

Nichts erfunden: unbekannte Felder bleiben leer (UI zeigt „Unbekannt").
Revelation: Gameplay-Strings aus game.js (WASD/Space, Dash, Shield of Faith,
flasks, relics, Great Red Dragon, Visions) — Windows-Download (Revelation.exe)
auf der Landing-Page vermerkt.

## Umgesetzt

1. Zwei Einträge ans Ende des `games.js`-Arrays gesetzt (`added: "2026-12-16"`):
   `revelation`, `koharu-village`.
2. Ein Cover nach `public/images/` geladen (Dateiname = id `koharu-village`,
   1200×630 PNG → 600×600 WebP im Build); Revelation ohne Cover →
   Emoji-Platzhalter.
3. Verifikation: 98 Spiele, 98 eindeutige IDs, 98 eindeutige URLs;
   29 Genres (keine neuen), 68 Entwickler (neu: stcgames, Paarangat),
   45/98 ohne Modell, 7/98 mit Code-Link.
4. `npm run build` + `npm run deploy` (Cloudflare Workers, Version
   20d67834-0cf5-4881-9fde-52a466b03cb3).
5. Live-Verifikation: games.js 98, koharu-village.webp 200 image/webp.
6. Doku: WH-002-Zahlen (98/29/68), social.md, Diary, WORKPAPER/INDEX.
7. Commit und Push.

## Offene Punkte

- Keine. (Workpaper wird am Session-Ende geschlossen.)

## Abschluss (2026-12-16)

- Status auf `closed` gesetzt, nach `closed/` verschoben, INDEX aktualisiert.
