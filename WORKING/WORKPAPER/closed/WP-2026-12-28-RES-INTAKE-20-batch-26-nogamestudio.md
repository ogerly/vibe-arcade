# WP-2026-12-28-RES-INTAKE-20-batch-26-nogamestudio — Plattform-Abgleich NoGame Studio

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-28)
- **TOPIC:** RES
- **Datum:** 2026-12-28
- **Auftrag (User):** Plattform https://nogamestudio.xyz/#games prüfen und die Spiele
  sowie das Repo in die Liste übernehmen.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; Version AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-28)

- `games.js`: 1178 Spiele, 1178 eindeutige IDs, 1178 eindeutige URLs
  (Node-Prüfung aus READ-AGENT.md), 30 Modelle, 790 Entwickler.
- `public/images/`: 1162 Dateien (16 Spiele ohne Cover, u. a. aus Batch 25).
- Letzter Commit: `f58b69c Batch 25 (754 → 1178)`.
- Offene Workpapers vorher: AUTH + VOTE (Planung, warten auf Owner).

## Plan

1. Plattform `https://nogamestudio.xyz/#games` abrufen (HTML/API/JSON),
   Spiele + Repo (GitHub) identifizieren.
2. Jedes Spiel gegen `games.js` auf Duplikat (normalisierte `url`, ID) prüfen;
   Ziel-Seite öffnen und belegbare Angaben sammeln (Name, Beschreibung,
   Entwickler, KI-Modell, Genre, Code-/Social-Links). Nichts erfinden.
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-28"`), Cover nach `public/images/{id}.png` (falls
   beschaffbar: og:image / Screenshot), sonst Emoji-Platzhalter.
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen.

## Ergebnis

**Plattform-Befund:** `nogamestudio.xyz` ist kein Spieleportal. Die Seite
ist ein Verzeichnis von 300 Open-Source-Repos zum Spielebau (Daten in
`repos.js`: `window.DATA` mit `repos` + `games`). Die `#games`-Wand zeigt
22 kuratierte Referenzspiele; alle Links führen per `url()` in `app.js`
nur auf `https://github.com/{owner}/{repo}` — keine Play-URLs. Kategorien:
engines 23, web2d 25, code 14, agents 18, art 19, **games 48**,
worlds 16, net 16, audio 10, shaders 13, npc 14, unity 22, learn 10,
physics 17, godot 23, unreal 12. Von den 300 Repos sind also nur 48
Spiele; der Rest sind Engines/Tools/Skills.

**Übernommen (5, alle verifiziert browser-spielbar, 1178 → 1183):**

| id | Name | Play-URL | Entwickler | Cover |
|---|---|---|---|---|
| `2048` | 2048 | https://play2048.co | Gabriele Cirulli | og:image |
| `youre-the-os` | You're the OS! | https://plbrault.github.io/youre-the-os/ | plbrault | GitHub-Vorschau |
| `hexgl` | HexGL | https://hexgl.bkcore.com | BKcore | NoGame `img/games/hexgl.webp` |
| `sandspiel` | Sandspiel | https://sandspiel.club | Max Bittker | NoGame `img/games/sandspiel.webp` |
| `folio-2025` | Folio 2025 | https://bruno-simon.com | Bruno Simon | NoGame `img/games/folio-2025.webp` |

Alle mit `code` = GitHub-Repo, `models: []` (nicht KI-gebaut),
DE/EN-Beschreibung aus NoGame-Kurztext + GitHub-Repo-Beschreibung,
`added: "2026-12-28"`. Sandspiel ist eine Wiederaufnahme: bei der
Bereinigung am 2026-12-24 war `sandspiel.club` noch eine Parkseite;
jetzt liefert die Seite 200 mit Canvas (Fallendes-Sand-Spiel, HTTP 200
verifiziert). HexGL war in Batch 13 (2026-12-20) noch als nicht
verifizierbar übersprungen — jetzt live.

**Plattform selbst:** NoGame Studio in die Footer-Sektion „Ähnliche
Sammlungen" eingetragen (index.html + i18n.js de/en, Schlüssel `colNg` /
`colNgContact`, Kontakt X/@defileo) — wie SkyBench/VHC.eu.

**Übersprungen (begründet):** Desktop-/Download-only-Titel der Kategorie
`games` (Mindustry, Veloren, Unciv, OpenTTD, Cataclysm-DDA, Shattered
Pixel Dungeon, Tabletop Club, Endless Sky u. a. — Homepages sind
Download-/Store-Hubs, keine Browser-Spiele); Engines/Tools
(Godot, three.js, LittleJS …); `shapez.io` (Homepage leitet auf den
Steam-Store um); `jynew` und `cdogs-sdl` (nur Download-Seiten);
Geographical Adventures (itch.io liefert per curl 403/Cloudflare,
Spielbarkeit nicht verifizierbar); Folio 2019 (gleiche URL wie
Folio 2025, ältere Fassung). Kein Titel war ein Duplikat
(1178 IDs/URLs vorher, 0 Treffer).

**Prüfung/Deploy:** Node-Validierung 1183/1183/1183, keine verwaisten
Bilder, 5/5 Cover vorhanden; `npm run build` (1167 Bilder optimiert);
`npm run deploy` Version `7de1776f` → 2. Deploy `400b89eb` nötig
(Cover `2048`/`youre-the-os`/`sandspiel` zunächst 404, danach alle 5
per Live-Check 200); live `games.js` = 1183 Einträge, `index.html`
enthält NoGame Studio, `i18n.js` enthält `colNg`.

**Hinweis:** Das `GITHUB_API_TOKEN` aus `.env` liefert bei
`api.github.com` HTTP 401 (abgelaufen/ungültig) — die Repo-Homepages
wurden deshalb unauthentifiziert per API abgerufen. Token ggf. erneuern.

**Dateien:** `games.js` (+5 Einträge), `public/images/{2048.jpg,hexgl.webp,
sandspiel.webp,folio-2025.webp,youre-the-os.png}`,
`index.html`, `i18n.js`, `WORKING/WHITEPAPER/WH-002…md`,
`WORKING/DIARY/2026-12.md`, `WORKING/MEMORY/ltm-index.md`, dieses
Workpaper (→ `closed/`).
