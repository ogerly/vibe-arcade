# WP-2026-12-30-RES-INTAKE-26-batch-32-neuespiele-16 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (2026-12-30)
- **TOPIC:** RES
- **Datum:** 2026-12-30
- **Auftrag (User):** `NEUESPIELE.txt` — neue Liste für unsere Spiele, check.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-30)

- `games.js`: 1245 Spiele, 1245 eindeutige IDs, 1245 eindeutige URLs.
- `NEUESPIELE.txt` ist uncommittet (`??`), 16 Einträge.
- Erste Duplikat-Prüfung per `grep` über die Domains: keine Treffer in `games.js`
  (normalisierte URL-Prüfung folgt nach der Recherche; `ovzicht.app` vs.
  vorhandenes `ovnl` besonders prüfen).

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, bekannte gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-30"`), Cover nach `public/images/{id}` (og:image,
   falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen und pushen.

## Ergebnis

**Übernommen (15, 1245 → 1260):** Silent Warfare (Sniper-Duell 1v1/3v3),
Spokane in Time (sechs Epochen am Spokane River), Volta (jcllobet, ganze
Barcelona, Code-Link), Ixelles, 1750 (jamonod), OVzicht (live-ÖPNV
Niederlande — eigenständig, kein Duplikat von `ovnl`), 余晖·坠潮 (Rain,
Tsunami-Observatorium), Chess Roulette (Diesol, GPT Astra 6.3, Blender),
Blade Runner: Legacy (Stadt bei Nacht, Beta v0.8), FPV Simulator
(JimmyJiang34), Roji Neko (Katze in japanischer Gasse), Nairobi Expressway
(craigxck, GPT Astra 6.3), Aradaw (Kidus Yohannes, offene Welt Addis
Abeba), Piksel İstanbul (Cemil Altuğ Tola), Paris Sling (Hoverboard an der
Seine, Claude Opus 5.6) und Alpine Viper (F-16 über den Berner Alpen).
Alle mit DE/EN-Beschreibung, `added: "2026-12-30"`.

**Übersprungen (1):** `shahed.fuckifiknow.ai` — nur Zugangsanfrage per
E-Mail, kein Titel, keine Beschreibung und kein Genre verifizierbar.

**Cover:** 11/15 aus og:images (spokane-in-time, volta, ixelles-1750,
ovzicht, afterlight-fall-tide, chess-roulette, blade-runner-legacy,
roji-neko, nairobi-expressway, aradaw, alpine-viper). Ohne Cover:
Silent Warfare, FPV Simulator, Piksel İstanbul, Paris Sling (keine
og:image, kein Headless-Browser in dieser Umgebung) — Emoji-Platzhalter.

**Prüfung/Deploy:** Node-Validierung 1260/1260/1260, `npm run build`
(1239 Bilder optimiert), `npm run deploy` Version `64ed978e`; live
`games.js` = 1260, alle 15 neuen IDs, alle 11 Covern 200.

**Dateien:** `games.js` (+15 Einträge), 11 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1260/32/844, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
