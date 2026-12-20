# WH-003 — ARCH — Auslieferung, Community & Tooling

- **Status:** Entwurf — Korrektur nach Review, Abnahme offen
- **Stand:** 2026-12-15 (überarbeitet)
- **Gültig für:** `.github/`, `README.md`, `.env`, `WORKING/`, Repo-Setup

## Auslieferung (Deployment)

- **Hosting:** Cloudflare Workers, live unter
  https://vibe-arcade.onlinedemo44.workers.dev/ ; GitHub nur Code-Ablage.
  Statische Assets aus `dist/` + Worker-Skript `worker.js` (dynamische
  `og:`/`twitter:`-Tags bei `?spiel={id}` für X-Cards; `run_worker_first`,
  Spieldaten aus dem Build generiertem `games-data.mjs`).
- **Build:** `npm run build` (`tools/build.mjs`) mit Whitelist `index.html`,
  `i18n.js`, `games.js`, `public/`; Bilder werden zu 600×600-WebP optimiert;
  zusätzlich `games-data.mjs` generiert (Build-Artefakt, gitignored).
  `npm run deploy` = Build + `wrangler deploy`.
- **Laufzeit-Abhängigkeiten extern:** three.js r128 (cdnjs), YouTube-Embeds
  (nocookie, lazy), GitHub (Issues). Kein sonstiger Netzwerkzugriff im Code.
- **`.github/workflows/`:** nicht vorhanden → **keine CI/CD-Pipeline**.
  Deployment erfolgt rein über Cloudflare.

## Repository-Inventar

```
index.html                     Seite (HTML + CSS + JS inline), lokal mit Aufnahme-UI
i18n.js                        UI-Texte de/en + Begriffs-Zuordnung
games.js                       Spieldaten (window.GAMES, 88 Einträge, description + descriptionEn)
README.md                      Englische Doku: Features, Start, Datenformat, Deployment
README.de.md                   Deutsche Doku (Spiegelung)
.env                           4 Secrets (siehe „Secrets") — NICHT versionieren
.gitignore                     (AAMS-Ergänzung 2026-12-14, schützt .env)
.github/
  ISSUE_TEMPLATE/
    spiel-einreichen.yml       Issue-Formular für Community-Einreichungen
WORKING/                       AAMS-Arbeitsbereich
public/images/                 Vorschaubilder, Dateiname = Spiel-ID
```

**Git-Status (2026-12-14):** Repo veröffentlicht unter
`github.com/ogerly/vibe-arcade`, Branch `master`, Remote `origin`.
`.gitignore` greift (`.env` nicht getrackt).

## Secrets (`.env`)

Enthält die **Namen**: `HUGGINGFACE_API_KEY`, `GITHUB_API_TOKEN`,
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

**Wichtig (verifiziert):** Weder `index.html` noch `games.js` referenzieren diese
Keys — der Code macht außer three.js-CDN und YouTube-Embeds keine Netzwerkaufrufe.
Die Secrets dienen also **externem Tooling/Deployment**, nicht der App. Werte
werden nirgends dokumentiert.

## Community-Workflow

Sichtbare Einreichungswege auf der Seite (Kopf-Banner + Footer):

- **X-DM** an `@online_dem51647` → `https://x.com/messages`
- **X-Post** mit `#vibearcade` → `https://x.com/intent/post?text=%23vibearcade%20Mein%20Spiel%3A%20`
- **GitHub-Issue** (siehe unten)

X-Profil: https://x.com/online_dem51647

Issue-Formular `.github/ISSUE_TEMPLATE/spiel-einreichen.yml`:

- Titel-Präfix `[Spiel] `, Label `einreichung`
- Felder: `name`*, `genre`, `url`*, `developer`, `socials`, `model`, `code`,
  `description`, `videos`, `consent`* (Checkbox „Ich bin der Entwickler oder darf
  das Spiel einreichen.")
- `*` = Pflichtfeld

Ablauf: Issue → Prüfung durch Maintainer → Übernahme (Modal oder `games.js`) →
Export/Commit → Pages liefert neu aus.

## Tooling im Repo (vorgefunden, nicht von AAMS)

- `WORKING/LOGS/watcher.log`: Protokoll eines passiven opencode-Kontext-Watchers
  (Logzeile: „watcher v1.0 … PASSIVE — log-only, KEINE Injektion/Trigger").
  Erfasst Session-ID, Modell, genutztes Kontextfenster (`used`/`window`/`fill`),
  lokal/cloud-Zuordnung und Hinweise auf nicht erreichbare lokale Endpunkte.
  **Rein loggend.** Bleibt unverändert (Laufzeit-Artefakt, per `.gitignore` ausgenommen).

## Risiken / Hinweise

- **Secrets:** `.gitignore` schützt `.env`, `node_modules/`, `dist/` und
  `.wrangler/`. Bei versehentlichem Commit Keys rotieren.
- **Lizenz:** noch nicht festgelegt (README). Vor Veröffentlichung `LICENSE` ergänzen.
- **Datenqualität:** viele leere Genre-/Modell-/Beschreibungsfelder (siehe WH-002).
- **Kein Test-/CI-Setup:** Änderungen an `index.html`/`games.js` werden vor dem
  Deploy manuell geprüft; keine automatische Pipeline.
- **Offline:** three.js kommt vom CDN; für Offline-Betrieb müsste es lokal
  eingebunden werden (README beschreibt den Weg, Repo enthält es nicht).
