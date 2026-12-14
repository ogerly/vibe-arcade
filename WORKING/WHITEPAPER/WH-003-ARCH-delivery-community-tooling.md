# WH-003 — ARCH — Auslieferung, Community & Tooling

- **Status:** abgenommen (2026-12-14)
- **Stand:** 2026-12-14 (überarbeitet, Deployment/Lizenz korrigiert)
- **Gültig für:** `.github/`, `README.md`, `.env`, `WORKING/`, Repo-Setup

## Auslieferung (Deployment)

- **Hosting: Cloudflare Workers.** Live-URL:
  **https://vibe-arcade.onlinedemo44.workers.dev/**
- **Deployment manuell:** `index.html` und `games.js` wurden vom Maintainer
  selbst in Cloudflare hochgeladen (kein automatischer Deploy, keine CI/CD).
- **Deployment via Wrangler (neu, optional):** `npm run deploy` baut `dist/`
  (nur `index.html` + `games.js`) und deployt über `wrangler.toml`
  (`[assets] directory = "./dist"`). Details: WH-004.
- **GitHub:** dient **nur als Code-Ablage** — Quellcode plus optional ein Build,
  falls einer nötig wird. GitHub liefert die Seite nicht aus.
- **Build:** nur bei Bedarf; ein Build setzt ebenfalls **Cloudflare** voraus.
- **Aktuell kein Build:** Ausgeliefert werden `index.html`, `games.js` und ggf.
  Assets direkt — kein Bundler im Repo.
- **Laufzeit-Abhängigkeiten extern:** three.js r128 (cdnjs), YouTube-Embeds
  (nocookie, lazy), GitHub (Issues). Kein sonstiger Netzwerkzugriff im Code.
- **`.github/workflows/`:** nicht vorhanden → keine CI/CD-Pipeline.

> ✅ **README angepasst (2026-12-14, auf Human-Freigabe):** Abschnitt
> „Veröffentlichen mit GitHub Pages" wurde durch „Veröffentlichen (Cloudflare)"
> ersetzt; Lizenz-Abschnitt um Inhalt/Haftung ergänzt.

## Repository-Inventar

```
index.html                     Seite (HTML + CSS + JS inline, ~36 KB)
games.js                       Spieldaten (window.GAMES, 12 Einträge)
README.md                      Doku (Deployment Cloudflare, Lizenz/Haftung)
.env                           4 Secrets — NICHT versionieren (per .gitignore ausgeschlossen)
.gitignore                     AAMS-Ergänzung 2026-12-14 (schützt .env)
.github/
  ISSUE_TEMPLATE/
    spiel-einreichen.yml       Issue-Formular für Community-Einreichungen
WORKING/                       AAMS-Arbeitsbereich
```

**Git-Status (2026-12-14):** Repo initialisiert und **veröffentlicht** unter
`github.com/ogerly/vibe-arcade` (Branch `master`, Initial-Commit, Remote `origin`).
`.gitignore` greift (`.env` erscheint nicht in `git status` und ist nicht auf GitHub).

## Lizenz & Inhalt

- **Keine Lizenz für die gesammelten Werke.** Die Spiele sind fremde Werke
  (der jeweiligen Entwickler:innen); der Maintainer kann dafür keine Lizenz
  vergeben.
- Eine Lizenz würde **nur die Website selbst** (Code/Struktur dieses Repos)
  betreffen, **nicht den gesammelten Inhalt**.
- **Keine Garantie:** es werden keinerlei Garantien übernommen; es wird keine
  Fehlerfreiheit der Quellen zugesichert. Vibe Arcade ist **rein eine Sammlung**
  und verweist auf externe Spiele.

> Damit ist der README-Punkt „Lizenz noch nicht festgelegt" teilweise beantwortet:
> Für den **Inhalt** ist keine Lizenz möglich; eine Repo-Lizenz (falls gewünscht)
> gilt ausschließlich für den Website-Code.

## Secrets (`.env`)

Enthält die **Namen**: `HUGGINGFACE_API_KEY`, `GITHUB_API_TOKEN`,
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

**Verifiziert:** Weder `index.html` noch `games.js` referenzieren diese Keys —
der Code macht außer three.js-CDN und YouTube-Embeds keine Netzwerkaufrufe.
Die Secrets dienen externem Tooling/Deployment (u. a. Cloudflare). Werte werden
nirgends dokumentiert.

## Community-Workflow

Issue-Formular `.github/ISSUE_TEMPLATE/spiel-einreichen.yml`:

- Titel-Präfix `[Spiel] `, Label `einreichung`
- Felder: `name`*, `genre`, `url`*, `developer`, `socials`, `model`, `code`,
  `description`, `videos`, `consent`* („Ich bin der Entwickler oder darf das Spiel
  einreichen.")

Ablauf: Issue → Prüfung durch Maintainer → Übernahme → Commit/Push → Cloudflare
liefert neu aus.

## Tooling im Repo (vorgefunden, nicht von AAMS)

- `WORKING/LOGS/watcher.log`: Protokoll eines passiven opencode-Kontext-Watchers
  („watcher v1.0 … PASSIVE — log-only, KEINE Injektion/Trigger").
  Erfasst Session-ID, Modell, Kontextfenster-Füllstand, lokal/cloud-Zuordnung.
  **Rein loggend.** Bleibt unverändert (per `.gitignore` ausgenommen).

## Risiken / Hinweise

- **Secrets:** durch `.gitignore` geschützt. Bei versehentlichem Commit: Keys rotieren.
- **Datenqualität:** viele leere Genre-/Modell-/Beschreibungsfelder (siehe WH-002).
- **Kein Test-/CI-Setup:** Änderungen an `index.html`/`games.js` werden vor dem
  Deploy nicht automatisch geprüft.
- **Offline:** three.js kommt vom CDN; Repo enthält es nicht.
