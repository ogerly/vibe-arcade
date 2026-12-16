# WP-2026-12-16-FLD-DATA-strada-wishcraft — Strada + Wishcraft ergänzen

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** FLD
- **Datum:** 2026-12-16
- **Auftrag:** Neue Spiele in `games.js` aufnehmen (Strada: Passo Sera,
  Wishcraft), bauen und auf Cloudflare Workers ausliefern, Doku-Zahlen
  aktualisieren.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Auftraggeber listet `strada-passo-sera.lexn8.chatgpt.site` **doppelt**
  → gleiche normalisierte URL = Duplikat, nur ein Eintrag.
- Duplikat-Check in `games.js` (Stand 98): keine der beiden URLs vorhanden.
- Vorgänger am selben Tag: …-5spiele (93), …-3spiele (96), …-2spiele (98),
  alle closed.

## Recherche (belegbare Angaben)

| Feld | Strada: Passo Sera | Wishcraft |
|---|---|---|
| Quelle | Site-Meta + Seitentext | Seitentext + Menüs |
| Name | STRADA — Passo Sera (Titel) | Wishcraft (Titel) |
| Entwickler | lexn8 (Domain-Handle, wie n200n bei fayfa-rush) | keine Angabe → leer (UI „Unbekannt") |
| Modell | ChatGPT (chatgpt.site-Plattform, wie fayfa-rush) | keine Modellnennung (KI-Building, kein Name) → leer |
| Code | — | — |
| Cover | /strada.png (1440×810) | kein Bild; icon.svg (512×512, Logo) per sharp auf 600×600 gerastert |
| Gameplay | 24 km, 3 Sportwagen, 6 Etappen, Zeitfahren + Rennen | Sandbox-Builder mit KI-Wünschen, WASD/T, Wetter, Tiere, Weltkarte, Save-Slots |

Nichts erfunden: unbekannte Felder bleiben leer (UI zeigt „Unbekannt").

## Umgesetzt

1. Zwei Einträge ans Ende des `games.js`-Arrays gesetzt (`added: "2026-12-16"`):
   `strada-passo-sera`, `wishcraft`.
2. Zwei Cover nach `public/images/` (Dateiname = id): strada.png (1440×810)
   direkt übernommen; wishcraft icon.svg (512×512) per sharp auf 600×600
   gerastert (kein echtes Cover-Bild auf der Seite).
3. Verifikation: 100 Spiele, 100 eindeutige IDs, 100 eindeutige URLs;
   29 Genres (keine neuen), 69 Entwickler (neu: lexn8; Wishcraft ohne Namen),
   46/100 ohne Modell, 7/100 mit Code-Link.
4. `npm run build` + `npm run deploy` (Cloudflare Workers, Version
   3ae438c1-b228-47b7-83f4-d6a4a6357cdd).
5. Live-Verifikation: games.js 100, beide Cover 200 image/webp.
6. Doku: WH-002-Zahlen (100/29/69), social.md, Diary, WORKPAPER/INDEX.
7. Commit und Push.

## Offene Punkte

- Keine. (Workpaper wird am Session-Ende geschlossen.)

## Abschluss (2026-12-16)

- Status auf `closed` gesetzt, nach `closed/` verschoben, INDEX aktualisiert.
