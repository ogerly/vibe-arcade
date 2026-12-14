# WP-2026-12-14-BOOT-INIT — System Check (AAMS Erstzugang)

- **BY:** — / opencode / opencode/deepseek-v4.1-flash-free / frontier
- **Status:** closed (abgenommen 2026-12-14)
- **TOPIC:** BOOT / INIT
- **Datum:** 2026-12-14
- **Auftrag:** AAMS-Struktur sauber im Projekt anlegen (`on_first_entry`)
- **PRE-CHECK:** `WORKING/WORKPAPER/` enthielt keine Workpapers → Erstzugang bestätigt.
- **OBERSTE REGEL eingehalten:** Keine bestehende Projektdatei verändert oder gelöscht.
  Angelegt wurden ausschließlich AAMS-eigene Dateien/Verzeichnisse plus die aus
  `curl` geladene `.agent.json`.

---

## setup_status

| Punkt | Status |
|---|---|
| `.agent.json` (AAMS/2.7.0) im Repo | ✅ angelegt |
| `WORKING/`-Struktur (alle Pfade) | ✅ angelegt |
| `READ-AGENT.md` (AAMS-Kern) | ✅ angelegt |
| `PROJEKT-READ.md` (projektspezifisch) | ✅ angelegt (Template, aus Scan befüllt) |
| `AGENTS.md` (Cross-Tool-Bridge) | ✅ angelegt |
| `WORKING/TEAM.md` | ✅ angelegt |
| Whitepapers + `WHITEPAPER/INDEX.md` | ✅ 3 WH + Index |
| `MEMORY/ltm-index.md` (INIT-Block) | ✅ angelegt |
| `DIARY/2026-12.md` | ✅ angelegt |
| `WORKPAPER/INDEX.md` | ✅ angelegt |
| `.aams-version` | ✅ gesetzt (AAMS/2.7.0, 2026-12-06) |
| Guard `manifest_read` | ✅ `.agent.json` + `READ-AGENT.md` gelesen/erstellt |
| Guard `workpaper_open` | ✅ dieses Workpaper |
| Guard `authorship_present` | ✅ BY-Header oben |

## repository_inventory

| Datei / Ordner | Größe/Inhalt | Rolle |
|---|---|---|
| `index.html` | ~36 KB | komplette App (HTML+CSS+JS inline) |
| `games.js` | ~4,5 KB, 12 Spiele | Datenquelle `window.GAMES` |
| `README.md` | Doku | Features, Start, Datenformat, Deployment |
| `.env` | 4 Keys | **Secrets — nicht versionieren** |
| `.github/ISSUE_TEMPLATE/spiel-einreichen.yml` | Issue-Formular | Community-Einreichung |
| `WORKING/LOGS/watcher.log` | Log | passiver Kontext-Watcher (vorgefunden) |
| `.git/` | seit 2026-12-14 | Git-Repo: Branch `master`, keine Commits, kein Remote |

## discovered_errors_problems_inconsistencies

1. **Secrets:** `.env` (HUGGINGFACE_API_KEY, GITHUB_API_TOKEN,
   CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID) — jetzt durch `.gitignore`
   geschützt. (Bei Commit: Keys rotieren.)
2. **Git-Repo ohne Historie:** `git init` erfolgt, aber **keine Commits und kein
   Remote** → keine Commit-/Branch-Auswertung möglich; Initial-Commit offen.
3. **Datenqualität `games.js`:** 7/12 ohne Genre, 3/12 ohne Modell, 0/12 mit
   Beschreibung/Video, nur 2/12 mit Code-Link. Datei-Kommentar bestätigt, dass
   Angaben geschätzt/abgeleitet sind.
4. **„Single Source of Truth" unklar:** `localStorage` hat Vorrang vor `games.js`;
   ohne Export+Commit driftet der Repo-Stand vom Browser-Stand.
5. **Lizenz/Haftung:** README nennt „Lizenz noch nicht festgelegt". Klarstellung:
   für die **gesammelten fremden Werke** ist keine Lizenz möglich; eine Repo-Lizenz
   gälte nur für den Website-Code. **Keine Garantie / kein Anspruch auf
   Fehlerfreiheit** der Quellen (reine Sammlung).
6. **Kein Test-/Lint-/CI-Setup** — Änderungen an `index.html` bleiben ungeprüft.
7. **Externe CDN-Abhängigkeit** (three.js r128) — kein Offline-Fallback im Repo.
8. ~~README-Widerspruch: beschreibt GitHub Pages, tatsächlich Cloudflare.~~
   → ✅ behoben (README 2026-12-14 auf Cloudflare + Lizenz/Haftung umgestellt).

## open_questions

- GitHub-Remote-URL (Repo) und Cloudflare-Projekt/Domain für PROJEKT-READ.md?
- Wie genau läuft das Cloudflare-Deployment (Pages vs. Workers, Build-Kommando)?
- Werden `.env`-Keys produktiv gebraucht oder sind sie nur lokal für Deploy/Sync?
- Sollen Genre/Modell/Beschreibung der 12 Spiele kuratiert nachgezogen werden?
- Repo-Lizenz für den Website-Code gewünscht? (Inhalte bleiben unlizenziert.)
- Soll `WORKING/` versioniert oder ignoriert werden? (AAMS empfiehlt: `MEMORY/`
  und `WORKPAPER/` versionieren, nur `LOGS/*` und Binärartefakte ignorieren.)

## file_protocol

- **Erstellt (AAMS-eigen):**
  - `.agent.json`, `.aams-version`, `READ-AGENT.md`, `PROJEKT-READ.md`, `AGENTS.md`
  - `WORKING/{WHITEPAPER,WORKPAPER,WORKPAPER/closed,WORKPAPER/observe,MEMORY,AGENT-MEMORY,DIARY,LOGS,GUIDELINES,TOOLS}/`
  - `WORKING/TEAM.md`, `WORKING/MEMORY/ltm-index.md`, `WORKING/DIARY/2026-12.md`
  - `WORKING/WHITEPAPER/WH-001..003` + `INDEX.md`, `WORKING/WORKPAPER/INDEX.md`
  - dieses Workpaper
- **Neu angelegt auf ausdrücklichen Human-Wunsch:** `.gitignore` (schützt `.env`,
  ignoriert `WORKING/LOGS/*`, `WORKING/AGENT-MEMORY/*`, OS-/Editor-Artefakte;
  `.gitkeep` bleiben trackbar).
- **Geändert (nur auf ausdrückliche Freigabe):** `README.md` — GitHub-Pages-
  Abschnitt → Cloudflare; Lizenz-Abschnitt → Inhalt/Haftung. Sonst keine
  bestehenden Projektdateien verändert.
- **Gelöscht:** nichts.
- **Unberührt:** `.env` (Inhalt nicht in Doku übernommen), `watcher.log`, alle Root-Dateien.

## next_steps

1. **Menschliche Abnahme der Whitepapers WH-001–003** (siehe Abschnitt unten).
2. ~~`.gitignore` anlegen~~ → ✅ erledigt (2026-12-14).
3. ~~Git-Repo initialisieren~~ → ✅ `git init` durch Human (2026-12-14); offen:
   Initial-Commit + Remote.
4. Optional: Datenpflege-Session (`TOPIC: SPEC`) für die 12 Spiele.
5. ~~Lizenz festlegen~~ → geklärt: keine Lizenz für fremde Inhalte, keine Garantie;
   optional Repo-Lizenz nur für Website-Code.
6. Bei nächster Session: `on_session_start` (RFL, neues Workpaper).

---

## Review-Korrekturen (2026-12-14, nach Human-Feedback)

Human wählte „Korrekturen nötig" für WH-002 und WH-003. Beide gegen `index.html`
neu verifiziert und überarbeitet:

- **WH-002:** `id` ist **optional** (Slug aus `name`, Kollisions-Suffix `-2`);
  `genre`/`models` akzeptieren Array **oder** Komma-String; `url` nur http(s),
  sonst wird der Datensatz **verworfen**; `added` ungültig → heutiges Datum;
  Export-/Import-Format präzisiert; Emoji-/Label-Semantik ergänzt.
- **WH-003:** `.env`-Keys werden **vom App-Code nicht referenziert** (nur
  externes Tooling/Deployment); `.github/workflows/` fehlt → keine CI/CD;
  Issue-Formular-Felder und Pflichtfelder exakt aufgeführt; `.gitignore` vermerkt.

### Review-Runde 2 (2026-12-14)

- **WH-003 Deployment korrigiert:** **Cloudflare** statt GitHub Pages. GitHub ist
  nur Code-Ablage (+ Build bei Bedarf); ein Build setzt Cloudflare voraus.
  README-Widerspruch (nennt GitHub Pages) als offener Punkt vermerkt.
- **WH-003 Lizenz/Haftung korrigiert:** keine Lizenz für fremde gesammelte Werke;
  eine Repo-Lizenz gälte nur für die Website selbst; **keine Garantie**, keine
  Zusicherung fehlerfreier Quellen — reine Sammlung.
- **Git-Status aktualisiert:** `git init` wurde ausgeführt (Branch `master`,
  keine Commits, kein Remote); `.gitignore` greift (`.env` nicht in `git status`).
- **WH-002:** Human-Hinweis „habe ich per Hand in der index.html" → geklärt:
  `index.html` wird vom Maintainer manuell bearbeitet; Whitepaper-Stand entspricht
  dieser Handfassung. Abschnitt „Pflege (Human-Hinweis)" ergänzt.
- **README (auf Freigabe):** GitHub-Pages-Abschnitt → Cloudflare; Lizenz-Abschnitt
  → Inhalte unlizenziert, keine Garantie.
- **Datei-Änderung dokumentiert:** `README.md` ist die einzige bestehende
  Projektdatei, die auf ausdrückliche Human-Freigabe geändert wurde.

## Abnahme (Human-in-the-loop)

Die Whitepapers gelten erst nach ausdrücklicher Abnahme als stabile Wahrheit:

- [x] **WH-001** Statische Einzelseiten-Architektur — abgenommen
- [x] **WH-002** Datenmodell `games.js` — abgenommen
- [x] **WH-003** Auslieferung, Community & Tooling — abgenommen

Abnahme am 2026-12-14 durch den Projekt-Owner. Whitepaper-Status auf
„abgenommen" gesetzt; dieses Workpaper nach `closed/` verschoben.
