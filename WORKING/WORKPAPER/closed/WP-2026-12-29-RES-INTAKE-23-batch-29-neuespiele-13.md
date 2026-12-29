# WP-2026-12-29-RES-INTAKE-23-batch-29-neuespiele-13 — NEUESPIELE.txt abarbeiten

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (2026-12-29)
- **TOPIC:** RES
- **Datum:** 2026-12-29
- **Auftrag (User):** Neue Spiele, Liste `NEUESPIELE.txt` abarbeiten.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-29)

- `games.js`: 1209 Spiele, 1209 eindeutige IDs, 1209 eindeutige URLs.
- Letzter Commit: `b56023b` (Workpaper GOV: Push-Ergebnis + .env-Zeilen-Trennung).
- `NEUESPIELE.txt` ist uncommittet (`??`), 24 Einträge (Bullet-Zeilen).
- Duplikate per normalisierter URL / bekannte Spiele: `mud-wheels.mindblown.ai`
  (exakte URL des Eintrags `mud-wheels`) und `kudowa-zdroj.kotrys.dev/en`
  (gleiches Spiel wie `kudowa-zdroj-144-km2-of-my-home`, nur `/en` statt
  `?lang=en`). Websearch liefert HTTP 402 — Recherche nur per direktem Abruf.

## Plan

1. Jede Ziel-Seite abrufen und belegbare Angaben sammeln
   (Name, Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links).
   Nichts erfinden — unbekannte Felder bleiben leer.
2. Duplikat prüfen (normalisierte `url`, ID, bekannte gleiche Spiele).
3. Neue Einträge ans Ende von `games.js` anhängen (Schema WH-002,
   `added: "2026-12-29"`), Cover nach `public/images/{id}.png`
   (og:image / Screenshot, falls beschaffbar).
4. Prüfen (Node-Validierung, Duplikate), `npm run build`, `npm run deploy`,
   live gegenprüfen.
5. WH-002-Datenbestand, DIARY-Zeile und LTM-Index aktualisieren,
   Workpaper abschließen und nach `closed/` verschieben, committen.

## Ergebnis

**Übernommen (18, 1209 → 1227):** Spider Simulator, WHOLEHOG (AIVideoGaming,
Claude Code), urbn3d (prabhat-gp, 8 indische Städte, Code-Link), Alhambra
(David Lázaro), Akcja Zima: Warszawa (egekorkmaaz), Slop New York (mrdoob,
Claude Code, WebGPU, Code-Link), Запоріжжя (vltansky, Code-Link), Spoorboek
(SossieNL), Fortress (B-17, 11 Einsätze 1943–1945), Drive (colooooors),
Project Backdoor, Travelers (freudix.games), Asshole Magpie (Claude),
QUICKSLOPE (zachpogrob), MOON RALLY (Komew), A Day in Tang Chang'an
(KeWai386772, GPT Astra 6.3 + Claude Opus 5.6), Bread and Bolts
(Dmytro Krasun) und One Bowl (Todd Goldberg) — alle mit DE/EN-Beschreibung
aus den Ziel-Seiten bzw. Listen-Angaben, `added: "2026-12-29"`. Modelle nur,
wo belegt (WHOLEHOG/Slop New York: Claude; Magpie: Claude; Chang'an:
Astra 6.3 + Opus 5.6). Entwickler nur aus Seite/Liste/GitHub-API; sonst leer.

**Übersprungen (6):** Claude-Artifact (Cloudflare-Verifikation, kein Titel
identifizierbar), `woodxbt.xyz` (TLS-Handshake schlägt fehl; schon Batch 27
als reiner Post-Link-Hub übersprungen), `karta.opensverige.se` (kein Spiel:
offenes Verzeichnis von 382 schwedischen AI-Organisationen),
`mud-wheels.mindblown.ai` (Duplikat), `kudowa-zdroj.kotrys.dev/en` (Duplikat,
gleiches Spiel wie `kudowa-zdroj-144-km2-of-my-home`) und `simoelation.at`
(TLS-Handshake schlägt fehl, nicht verifizierbar).

**Cover:** 17/18 (14 og:images; 3 Screenshots per Headless-Chromium:
Zaporizhzhia, Asshole Magpie Titelbildschirm, QUICKSLOPE). Ohne Cover:
Slop New York (WebGPU im Headless-Browser nicht zu Ende ladbar, auch mit
`--enable-unsafe-webgpu` nur Ladebildschirm).

**Prüfung/Deploy:** Node-Validierung 1227/1227/1227, `npm run build`
(1207 Bilder optimiert), `npm run deploy` Version `f8c1b937`; live
`games.js` = 1227 Einträge, 31× `added: "2026-12-29"` (Batch 28 + 29),
alle 17 Covern 200 (3 Covern zunächst 404, nach Ausbreitung 200).

**Dateien:** `games.js` (+18 Einträge), 17 Cover in `public/images/`,
`README.md` + `README.de.md` (Kopfzeile 1227/32/828, Grid neu),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`, dieses
Workpaper (→ `closed/`).
