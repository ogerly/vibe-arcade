# WP-2027-01-02-GOV-STATUS-zwischenstand-2027-01-02 — AAMS-Zwischenstand 2027-01-02

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2027-01-02)
- **TOPIC:** GOV
- **Datum:** 2027-01-02
- **Auftrag (User):** Alles sauber zwischen dokumentieren und einen
  AAMS-Zwischenstand anlegen — auch aus den anderen Sessions, damit
  eine saubere Doku vorhanden ist.
- **Vorgänger-Zwischenstand:** Commit `e6b0ee4` (2026-12-28, „Indexe und
  TEAM auf Batch 26 aktualisiert").

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; AAMS/2.7.0 stimmt mit `.aams-version` überein (2026-12-06) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Methode / Quellen (alle 2027-01-02 verifiziert)

- `git log` (master, `origin/master` synchron), `git status`.
- `WORKING/WORKPAPER/`: 53 geschlossene, 3 offene Workpapers,
  `observe/` leer; `WORKING/WORKPAPER/INDEX.md`.
- `WORKING/DIARY/`: `2026-12.md` (88 Zeilen), `2027-01.md` (9 Zeilen).
- `WORKING/MEMORY/ltm-index.md`: 51 Einträge.
- `WORKING/WHITEPAPER/`: 4 Whitepapers + Index.
- `games.js` per Node geladen (1327 Einträge), Live-Seite
  (`https://vibe-arcade.onlinedemo44.workers.dev/games.js`) → 1327.
- Keine Secrets gelesen oder dokumentiert (`.env` nur als Name bekannt).

## 1. Ist-Stand des Projekts

**Was:** Statische Single-Page-Sammlung KI-gebauter Spiele. Kein Backend,
kein Framework. Drei Anwendungsdateien: `index.html` (HTML+CSS+JS inline),
`i18n.js` (de/en), `games.js` (`window.GAMES`). Live:
https://vibe-arcade.onlinedemo44.workers.dev/ (Cloudflare Workers,
`npm run deploy` = Build + `wrangler deploy`; GitHub nur Code-Ablage).

**Datenbestand (verifiziert):** 1327 Spiele, 877 Entwickler
(eindeutig, case-insensitiv), 32 Genres, 30 Modelle, 516 ohne Modell,
2 ohne Genre, 7 ohne Beschreibung, 8 mit Video, 140 mit Code-Link.
1312 mit Cover, 15 ohne Cover: `police-chase`, `three-nutsketeers`,
`rally`, `breakline-speedball`, `the-far-eye`, `pacific-126`,
`axc-fight-night`, `arrakeen`, `level-minus-two`, `loupe`,
`straits-rush`, `qingming-scroll`, `skyward`, `toy-car`,
`extreme-paintball`. Neueste Einträge: Batch 39 (`added: "2027-01-02"`).

**Git:** Branch `master`, sauber, nur `NEUESPIELE.txt` uncommittet
(Arbeitsliste, wird je Batch abgeholt und nicht versioniert).
Letzter Commit `c95dac3` (Batch 39, 1316 → 1327).

**Betriebsmodi:** lokal Dev-Server (`tools/dev-server.mjs`, nur
`127.0.0.1`) mit Autosave per `PUT /api/games` in `games.js` + `localStorage`;
live read-only, Englisch als Standard. Details: WH-004 (Entwurf).

## 2. Historie in Phasen (aus allen Sessions)

| Phase | Zeitraum | Ergebnis |
|---|---|---|
| Erstzugang (BOOT) | 2026-12-14 | AAMS-Struktur angelegt, WH-001–003, Abnahme durch Owner. Repo hatte damals nur 12 Spiele. |
| Erste Intake-Welle | 2026-12-16 bis 12-20 | FLD-Batches (2–5 Spiele) + RES-Intake aus X-Feed, awesome-Liste, PatchGG, Chiro Studio, SkyBench, webiswild. Dynamic OG-Tags (`worker.js`). |
| NEUESPIELE-Batches | 2026-12-20 bis 2027-01-02 | Batches 1–39, durchgängig mit Cover-Prüfung, Deploy und Live-Check. Batch 25: 754 → 1178 (382 Astra-Spiele aus Awesome-Liste). Batch 26: NoGame Studio. Batch 27: PlayFloppy → Retro-Workpaper (offen). Batch 29: 6 Übersprungene dokumentiert. Batch 39: 11 neue Spiele + 5 Owner-Bilder. |
| Wartung | 2026-12-24, 12-30, 12-31 | Tote Spiele entfernt (u. a. Starline, Netlify 503), Owner-Cover (12 + 5), README-Wahrheit (12-29, GOV). |
| Zwischenstand | 2026-12-28 | Nur Indexe + TEAM auf Batch 26 aktualisiert (Commit `e6b0ee4`). Dieser Zwischenstand führt die Doku auf Batch 39 fort. |

**Regelwerk, das alle Batches einhalten:** Recherche vor Eintrag,
Duplikat per normalisierter `url`, Owner-Bilder nach ID-Konvention
(`public/images/{id}.png`), og:image-Cover inhaltlich prüfen,
Node-Check (Anzahl = eindeutige IDs = eindeutige URLs), Build,
Deploy, Live-Prüfung, WH-002 + Diary + LTM + README aktualisieren.
Ablauf steht in `READ-AGENT.md` → „Neue Spiele aufnehmen".

## 3. Sessions und Akteure (aus LTM, 51 Einträge)

| Tool / Modell | LTM-Einträge | Zeitraum / Schwerpunkt |
|---|---|---|
| `opencode/deepseek-v4.1-flash-free` | 2 | 2026-12-14: AAMS-Initialisierung, System-Check, Whitepaper-Review. |
| `opencode/qwen/qwen3.8-27b` | 26 | 2026-12-17 bis 2026-12-31: Intake-Batches, GOV-Repo-Push, Owner-Cover. |
| `opencode/meta/muse-glimmer-1.5` | 23 | 2026-12-26 bis 2027-01-02: Intake-Batches 21–27 und 36–39, Owner-Cover, dieser Zwischenstand. |

`WORKING/TEAM.md` war auf den Stand 2026-12-28 eingefroren (3 Zeilen)
und wurde mit diesem Zwischenstand ergänzt (qwen-Sessions,
muse-glimmer Batches 27 + 36–39). Der Owner ist im Roster als
`human / —` geführt; Name bleibt unbekannt.

## 4. Whitepapers (Status aus den Dateiköpfen, nicht aus dem Index)

| ID | Titel | Status (Dateikopf) | Stand |
|---|---|---|---|
| WH-001 | Statische Einzelseiten-Architektur | abgenommen (2026-12-14) | 2026-12-14 |
| WH-002 | Datenmodell `games.js` | abgenommen (2026-12-14) | Datenbestand-Abschnitte laufend bis 2027-01-02 (Batch 39) |
| WH-003 | Auslieferung, Community & Tooling | **Entwurf — Abnahme offen** | 2026-12-15 |
| WH-004 | Lokaler Dev-Server, Autosave & Wrangler | **Entwurf — Abnahme offen** | 2026-12-15 |

**Widerspruch, hier festgehalten (nicht stillschweigend behoben):**
`WORKING/WHITEPAPER/INDEX.md` führte WH-003 als „abgenommen" und
WH-002 mit Stand 2026-12-28. Die Dateiköpfe sind neuer und spezifischer:
WH-003 ist Entwurf, WH-002s Datenbestand ist auf Batch 39 fortgeschrieben.
Der Index wurde mit diesem Zwischenstand an die Dateiköpfe angeglichen.
Inhaltlich veraltet ist WH-003 teilweise (nennt noch three.js r128,
88 Einträge, „Pages liefert neu aus"; `tools/readme-grid.mjs` fehlt
darin). WH-001s three.js-Hinweis ist bereits korrigiert. Nachpflege
von WH-001/WH-003 und Abnahme von WH-003/WH-004: offen (siehe §6).

## 5. Offene Workpapers (3, alle warten auf Owner-Entscheidung)

| Workpaper | Seit | Kernaussage |
|---|---|---|
| `WP-2026-12-17-ARCH-AUTH-login-x-google-ohne-abo.md` | 2026-12-17 | Login X/Google **ohne Abo-Kosten** (Empfehlung: eigene OAuth im Worker + signiertes Cookie + D1). Wartet auf: X-/Google-Registrierung, GitHub-Button?, Passkey-Fallback?, Cookie-Domain. |
| `WP-2026-12-17-ARCH-VOTE-voting-rangliste.md` | 2026-12-17 | Voting + Rangliste als Progressive Enhancement auf AUTH aufbauend (D1 `votes`, 4 API-Routen, Herz-Button). Wartet auf: Like vs. Sterne, Stimmen öffentlich?, Rangliste als Abschnitt oder Reiter. |
| `WP-2026-12-28-RES-INTAKE-21-retro-playfloppy.md` | 2026-12-28 | PlayFloppy (1.251 Retro-Klassiker, js-dos) ist kein KI-Spiel und kein Einzelspiel → kein Eintrag, kein `retrogames.js` angelegt. Wartet auf: Retro-Spiele ja/nein und in welcher Form. |

`observe/` ist leer; Max-5-Regel für offene Workpapers eingehalten.

## 6. Offene Punkte und Risiken (konsolidiert)

1. **Owner-Entscheidungen zuerst:** AUTH (Login), VOTE (Voting-Form),
   PlayFloppy/Retro. Ohne Freigabe keine Umsetzung.
2. **Whitepaper-Nachpflege:** WH-003 inhaltlich auffrischen
   (three.js entfernt seit 2026-12-18, Einträge, readme-grid,
   Deploy-Wahrheit) und mit WH-004 zur Abnahme vorlegen.
3. **Keine Tests, keine CI:** `.github/workflows/` fehlt; Änderungen
   werden manuell geprüft (Node-Check + Build + Live-Check).
4. **Secrets-Hygiene:** `.env` ist per `.gitignore` geschützt und wird
   vom App-Code nicht referenziert. Ob die Keys nach dem Initial-Commit
   rotiert wurden, ist im System-Check vermerkt, aber nicht als
   erledigt zurückgemeldet — offen.
5. **Lizenz:** Für den Website-Code noch keine `LICENSE` gesetzt
   (Inhalte fremde Werke: unlizenziert, keine Garantie — festgelegt).
6. **Datenqualität:** 516/1327 ohne Modell, 15 ohne Cover,
   2 ohne Genre, 7 ohne Beschreibung — bekannte Lücken, kein
   automatischer Abgleich.
7. **Stale Doku außerhalb von WORKING/:** `social.md` (Stand 16.12.,
   nennt 100 Spiele), `WH-003`-Inventar (siehe §4). `PROJEKT-READ.md`
   verweist noch auf den System-Check; mit diesem Zwischenstand auf
   die aktuellen offenen Punkte umgestellt.
8. **Kein Headless-Browser in dieser Umgebung:** Cover-Screenshots
   nur per og:image oder Owner-Bild; WebGL-Seiten zeigen oft nur
   Schwarzbild. Owner-Bilder sind deshalb der bevorzugte Weg.

## 7. Fallstricke und Learnings (aus den Sessions)

- **Duplikate in beide Richtungen prüfen:** Gleiche URL ≠ gleiches
  Spiel und gleiche ID ≠ gleiches Spiel. Batch 39: Capitol City
  Game = `city-limit` (andere Domain, gleiche Seite); `cinderwake`
  (Wyrm-Rennen) ≠ `cinderwake-arpg`.
- **Owner-Bilder immer inhaltlich prüfen**, nicht per Liste zuordnen
  (Listen können verrutschen, z. B. image7/image8/image9 am 31.12.).
- **Bildinhalt ≠ Dateiname:** og:image kann JPEG sein, obwohl die
  Datei `.png` heißt (chess-roulette) — Extension angleichen.
- **Showcase-/Hub-Seiten nicht eintragen:** Listen-URL mit
  Query-Parametern (`kobahub.dev/drive`, `/wa`, `/aa`) auflösen,
  saubere Spiel-URL verwenden; passwortgeschützte Testversionen
  überspringen.
- **itch.io ist hinter Cloudflare:** keine Metadaten per curl;
  nur Listenbeschreibung verwenden, ohne Cover.
- **Headless-Screenshot:** `--virtual-time-budget` hängt bei
  WebGL-Loops; `--timeout` + `--enable-unsafe-swiftshader`
  funktioniert (Straits Rush trotzdem nur Schwarzbild).
- **Wrangler-Deploy kann „No updated asset files" melden**, obwohl
  `dist/` neu gebaut wurde — immer live per HTTP-Status und
  Dateigröße gegen `dist/` prüfen (Batch 39).
- **Modell-Vokabular:** Nur Modelle aus der WH-002-Liste verwenden;
  „Grok 5" aus einer Liste wird als „Grok" eingetragen, bis die
  Seite es belegt.

## 8. Datei- und Index-Hygiene (mit diesem Zwischenstand erledigt)

- `WORKING/WORKPAPER/INDEX.md`: Duplikat-Kopfzeile im
  Geschlossen-Tabellenblock entfernt; Eintrag für dieses WP ergänzt.
- `WORKING/WHITEPAPER/INDEX.md`: Status/Stände an die Dateiköpfe
  angeglichen (WH-002 → 2027-01-02, WH-003 → Entwurf/Abnahme offen).
- `WORKING/TEAM.md`: qwen-Sessions und muse-glimmer Batches
  27 + 36–39 ergänzt.
- `PROJEKT-READ.md`: „Offene Punkte" auf diesen Zwischenstand und die
  drei offenen Workpapers umgestellt.
- `WORKING/DIARY/2027-01.md` und `WORKING/MEMORY/ltm-index.md`:
  Eintrag #52 für dieses Workpaper.

## 9. Nächste Schritte (in dieser Reihenfolge)

1. Owner: Entscheidungen zu AUTH, VOTE und Retro (PlayFloppy).
2. Nächster Intake-Batch aus neuer `NEUESPIELE.txt` nach
   `READ-AGENT.md` → „Neue Spiele aufnehmen" (Batch 40).
3. WH-003/WH-004 auffrischen und zur Abnahme vorlegen;
   `social.md` aktualisieren.
4. Optional: Cover für die 15 coverlosen Spiele (Owner-Bilder
   bevorzugt), `.env`-Key-Rotation bestätigen.

## Ergebnis

Zwischenstand angelegt und Doku konsolidiert: Ist-Stand (1327
Spiele, live), Historie aller Sessions (Batches 1–39), Akteure
(LTM 51 Einträge), Whitepaper-Status mit festgehaltenem
Index-/Dateikopf-Widerspruch, 3 offene Workpapers, 8 offene
Punkte/Risiken und Learnings aus 19 Tagen Projektarbeit.
Indexe, TEAM und PROJEKT-READ auf den Stand 2027-01-02 gebracht.
Keine Projektdateien (außer `PROJEKT-READ.md`) verändert, keine
Whitepaper-Änderungen. Workpaper geschlossen, nach `closed/`
verschoben, Diary + LTM aktualisiert.
