# WP-2026-12-29-GOV-REPO-push-readme-wahrheit — GitHub-Push mit neuem Token + README-Wahrheit

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-29)
- **TOPIC:** GOV
- **Datum:** 2026-12-29
- **Auftrag (User):** Neuer GitHub-Token liegt in `.env` — damit soll wieder
  sauber deployed/pushed werden (letzter Push ist fehlgeschlagen). Außerdem:
  README muss der Wahrheit entsprechen.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json` (AAMS/2.7.0), `READ-AGENT.md`, `PROJEKT-READ.md` gelesen; `.aams-version` stimmt überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-29)

- `games.js`: 1209 Spiele, 1209 eindeutige IDs, 1209 eindeutige URLs.
- Letzter lokaler Commit: `9791cbb Batch 28 (1196 → 1209)` — **nicht gepusht**
  (letzter Push: `fatal: could not read Username`).
- `git remote origin` = `https://github.com/ogerly/vibe-arcade.git`.
- `.env` vorhanden, `GITHUB_API_TOKEN` gesetzt (61 Zeichen, Wert wird nicht
  protokolliert). Cloudflare-Deploy von Batch 28 war bereits erfolgt
  (Version `5913ec4e`), das fehlende Glied ist der GitHub-Push.
- `NEUESPIELE.txt` ist uncommittet (`??`).

## Plan

1. Token nur in der Shell-Umgebung nutzen (nie ausgeben/speichern):
   API-Abruf `whoami`/Repo-Zugriff prüfen, danach Push mit
   `http.extraHeader` (Bearer-Token, kein Token in der URL).
2. `README.md` (EN) und `README.de.md` (DE) gegen den Ist-Stand prüfen:
   Spielanzahl, Cover-Grid der 12 neuesten, Aussagen zu Features/Deploy.
   Bei Abweichung korrigieren und ggf. `tools/readme-grid.mjs` neu laufen
   lassen (12 neueste, ID-Konvention).
3. Korrekturen committen, pushen, Erfolg per `git ls-remote`/Log verifizieren.
   Kein Secret in Doku/Logs/Memory.

## Ergebnis

**Token geprüft:** `GITHUB_API_TOKEN` aus `.env` per Bearer-Header an die
GitHub-API übergeben: `GET /user` → HTTP 200, Login `ogerly`;
`GET /repos/ogerly/vibe-arcade` → HTTP 200. Der Wert wurde in keiner
Ausgabe, Datei oder Log protokolliert.

**README-Wahrheit korrigiert (beide Sprachen):**
- Kopfzeile: „418 Spiele · 31 Genres · 279 Entwickler (Stand 2026-12-18)"
  → **1209 Spiele · 32 Genres · 815 Entwickler (Stand 2026-12-29)**
  (gegen `games.js` nachgerechnet).
- Cover-Grid per `node tools/readme-grid.mjs` neu erzeugt: 12 neueste
  Aufnahmen (Batch 28), „All 754 games" → „All 1209 games"; alle 12
  Bilddateien lokal vorhanden.
- „Ähnliche Sammlungen": **NoGame Studio** ergänzt (seit Batch 26 auf der
  Live-Seite, in der README fehlte) — Wortlaut angelehnt an
  `index.html`/`i18n.js` (`colNg`/`colNgContact`, Kontakt X/@defileo).

**Deploy:** Cloudflare-Deploy von Batch 28 war bereits erfolgt
(Version `5913ec4e`, live geprüft); fehlend war nur der GitHub-Push.
Push mit Token über `http.extraHeader` (kein Token in der URL) — das
reicht für Git nicht aus (Git fragt weiter nach einem Benutzernamen).
Erst ein temporärer Credential-Helper in `/tmp` (nach dem Push gelöscht,
nicht im Repo) hat gepusht: `f58b69c..94bae3a master -> master`,
per `ls-remote` verifiziert. **Ursache des früheren Fehlschlags:**
In `.env` standen `GITHUB_API_TOKEN` und `CLOUDFLARE_API_TOKEN` auf
einer Zeile, durch Leerzeichen getrennt (Sourcen lieferte nur den
40-Zeichen-Token, der API-Check ging, der Credential-Helper scheiterte).
Die Zeile wurde wieder getrennt (4 Secrets, 5 Zeilen inkl. Kommentar
„gültig bis 28.01.2027"); `.env` bleibt gitignored. Remote-README per
API gegengeprüft (1209/32/815, „All 1209 games", NoGame Studio).

**Dateien:** `README.md`, `README.de.md`, dieses Workpaper (→ `closed/`),
`WORKING/WORKPAPER/INDEX.md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`.
