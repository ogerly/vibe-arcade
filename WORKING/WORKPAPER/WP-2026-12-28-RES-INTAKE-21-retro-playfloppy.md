# WP-2026-12-28-RES-INTAKE-21-retro-playfloppy — Retro-Spiele (playfloppy)

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-28
- **Auftrag (User):** `https://playfloppy.vercel.app/` als extra Workpaper
  ablegen und abarbeiten. Explizit keine KI-Spiele, sondern Retro-Spiele.
  Falls Übernahme einfach geht, dann als extra Datei (z. B. `retrogames.js`).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand

- `games.js` / `index.html` / `tools/build.mjs` laden ausschließlich
  `games.js` (`window.GAMES`); `build.mjs` kopiert eine feste Whitelist
  (`index.html`, `i18n.js`, `games.js`, `public`) und erzeugt
  `games-data.mjs` nur aus `games.js`.
- Eine zweite Datendatei `retrogames.js` wäre daher kein reiner
  Daten-Anhang: Build-Whitelist, Worker-OG-Daten, Seed/Autosave/Export
  und die Karten-UI müssten angepasst werden.

## Plan

1. Ziel-Seite abrufen: Ist es ein einzelnes Spiel, eine Sammlung
   oder ein Portal? Wie viele Titel, welche Herkunft (Originale, Emulatoren)?
2. Prüfen, ob `retrogames.js` einfach integrierbar ist (Aufwand, UI-Trennung
   von den KI-Spielen, Duplikate).
3. Entscheidung dokumentieren: Übernahme nur mit expliziter Freigabe
   durch den Owner; bis dahin **kein** Eintrag in `games.js`.

## Ergebnis (Recherche + Machbarkeitsprüfung, 2026-12-28)

**Befund:** `https://playfloppy.vercel.app/` („Floppy") ist kein
einzelnes Spiel und kein KI-Spiel, sondern ein Retro-Portal: 1.251
Klassiker (DOOM, Quake, Wolfenstein 3D, Duke Nukem u. a.), Shareware- und
Free-Releases, per js-dos-Emulator im Browser, mit `games.json`-Katalog
und Suche. Ein Eintrag in `games.js` wäre falsch (kein KI-Spiel,
kein einzelnes Spiel, Rechte/Herkunft der Klassiker nicht prüfbar).

**Machbarkeit `retrogames.js`:** Nicht einfach. Der Build
(`tools/build.mjs`) kopiert eine feste Whitelist und erzeugt
`games-data.mjs` nur aus `games.js`; `index.html` lädt nur `games.js`,
Seed/Autosave/Export und die Karten-UI sind auf eine Datenquelle
ausgelegt. Eine zweite Datei bräuchte Build-Whitelist, Worker-OG-Daten,
eine eigene Seed-/Filter-Logik und eine UI-Trennung (z. B. eigener
Reiter/Filter „Retro"), plus Entscheidung, ob das Portal als ein Link
oder je Klassiker als Eintrag geführt wird.

**Entscheidung:** Nicht in Batch 27 übernommen und kein
`retrogames.js` angelegt. Dieses Workpaper bleibt offen, bis der Owner
entscheidet, ob Retro-Spiele aufgenommen werden und in welcher Form
(ein Portal-Link als Sammel-Eintrag in einer eigenen Datei oder eine
eigene Sektion). Bis dahin kein Eintrag in `games.js`.
