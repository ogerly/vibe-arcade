# WP-2026-12-17-MKT-DOCU-readme-sammlung-issues — README auf Sammlung zuschneiden, Issue-Workflow, Cover-Grid

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** MKT
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. Die GitHub-README ist „sehr technisch für das bisschen App" — sie soll
     auf **die Sammlung der Spiele** und auf **die Einreichung neuer Spiele**
     zuschneiden.
  2. Einreichungs-Workflow: Issue mit dem Tag/Label **`new`** anlegen →
     danach „vielleicht nur noch die Daten eingetragen werden müssen"
     (Recherche + `games.js` + Cover + Build + Deploy).
  3. **Issue-Template** — prüfen/anpassen (existiert bereits).
  4. **Vorschaubilder der Spiele als Grid-Block mit Blickfang** und
     **Link zur Demo** pro Spiel — gern mit CSS-animierten SVGs, so dass die
     README „an die Webseite rankommt". Anspiellösung:
     [Robertwlt03/markdown-graphics](https://github.com/Robertwlt03/markdown-graphics).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger-Session 2026-12-16: fünf Spiel-Batches (88→93→96→98→100),
  alle Workpapers closed; Deployment- und Doku-Ketten (WH-002/WH-003) aktuell.
- Keine widersprechenden früheren Entscheidungen gefunden.

## Ist-Zustand (belegt)

- **Covers:** 4 fehlende Cover vom Owner ergänzt (fayfa-rush, revelation,
  royal-letter, wishcraft) → **100/100 Spiele mit Cover**; Build + Deploy +
  Live-Check in dieser Session erledigt (Version `5097f5eb`, alle 4 WebP 200).
  Commit `6f738e8`.
- **README.md (EN, 230 Zeilen):** technisch — Features, Local Setup, Data
  Format, i18n, Deploy, Project Structure. Die Sammlung selbst und das
  Einreichen kommen spät und klein vor. **README.de.md** spiegelt das.
- **Issue-Template:** `.github/ISSUE_TEMPLATE/spiel-einreichen.yml` existiert
  und ist gut (Name, Genre, URL, Entwickler, Socials, Modell, Code,
  Beschreibung, Videos, Consent). Verweist auf Label **`einreichung`**.
- **Labels im Repo:** Standard-Labels vorhanden, aber **weder `einreichung`
  noch `new` existieren als Label** (API-Abfrage 2026-12-17). Ein Template,
  das ein fehlendes Label referenziert, ist ein Risiko (Issue-Erstellung
  kann fehlschlagen oder ohne Label durchgehen).
- **Offene Issues:** 0.
- **markdown-graphics (Robertwlt03):** Python-Tool (≥ 3.13, AGPL-3.0),
  zeichnet SVGs im eigenen Stil — Banner, Sektions-Icons, „Pictures"
  (grid/chips/terminal/flow/layers/slideshow) aus JSON, Light + Dark,
  Animationen per SVG-SMIL (spielt GitHub ab).
  **Einschränkung:** SVGs werden per `<img>` eingebettet → **keine
  klickbaren Links** in solchen Bildern. Für ein Grid mit Demo-Links pro
  Zelle ist das ungeeignet.
- **GitHub-README-Einschränkungen (bekannt):** kein `<style>`-Block, keine
  externen CSS-Dateien, kein JS. Animationsfähige SVGs per `<img>`/`<picture>`
  gehen (SMIL/internes CSS), Interaktion (Hover, Klick) nicht.

## Zielbild

README = Visitenkarte der **Sammlung**, nicht der App:

1. **Kopf:** Name, Einzeiler („Eine kuratierte Sammlung KI-gebauter Spiele,
   die im Browser laufen"), Live-Link, X-Link.
2. **Blickfang: Cover-Grid** — Tabelle mit ~8–12 Covern, **jede Zelle
   linkt zur Demo** des Spiels + CTA-Button „→ Vollständige Sammlung
   (100 Spiele)" auf die Live-Seite.
3. **Zahlen:** 100 Spiele · 29 Genres · 69 Entwickler (statisch,
   bei jedem Batch mitgepflegt).
4. **Neue Spiele einreichen:** die drei Kanäle (X-DM, #vibearcade,
   GitHub-Issue mit Template) + Erklärung des Flows:
   **Issue mit Label `new`** → Maintainer/Agent macht Recherche,
   Datenpflege (`games.js`), Cover, Build, Deploy → Issue wird
   kommentiert und geschlossen.
5. **Kurz „Wie es funktioniert":** 2–3 Sätze (statische Seite, kein
   Account, kein Download).
6. **Technik (kompakt, `<details>`-Block):** Local Setup, Deploy,
   Datenformat, Projektstruktur — für Entwickler, eingeklappt.
7. **Lizenz & Inhalte + Social-Templates:** bleiben, nach hinten.

## Plan (Schritte)

1. **Label `new` anlegen** (GitHub API mit Token aus `.env` oder im
   Browser) und Template `spiel-einreichen.yml` umstellen:
   `labels: ["new"]` (statt `einreichung`). Ggf. Beschreibung des Labels
   ergänzen: „Neues Spiel zur Aufnahme — Datenpflege offen."
2. **Cover-Grid-Generator:** kleines Skript `tools/readme-grid.mjs`
   (Node, keine Abhängigkeiten), liest `games.js` und schreibt einen
   Markdown-Tabelle-Block (Zelle = `![Name](public/images/{id}.png)`
   → Link `url`) nach `docs/readme-grid.md` (einzubinden via
   `<!-- include -->`? Nein: GitHub kennt keine Includes → Generator
   schreibt den Block **direkt in beide READMEs** zwischen
   Marker-Kommentare `<!-- grid:start -->` / `<!-- grid:end -->`).
   Auswahl: neueste N Spiele (oder kuratierte Liste), N = 12.
3. **README.md (EN) + README.de.md (DE) neu ordnen** nach dem Zielbild;
   technischen Inhalt in `<details>`; Zahlen aktuell halten.
4. **Animierter SVG-Hero (optional, Eigenbau statt markdown-graphics):**
   eigenes `assets/readme-hero.svg` (Bühne/Arcade-Stil, SMIL-Animation
   z. B. schwebende Pixel/Score-Blinker), Light + Dark per
   `<picture>`/`prefers-color-scheme`. Kein Hover nötig.
   *Entscheidung offen: markdown-graphics als Tool nutzen (Python, AGPL,
   fremder Stil) oder Eigenbau (Vollkontrolle, eigener Stil).*
   Hinweis: markdown-graphics ist AGPL — die erzeugten SVGs sind normale
   Dateien im Repo, aber das Tool wäre eine zusätzliche Abhängigkeit.
5. **Doku-Abgleich:** WH-003 (Community-Workflow) um Label `new` +
   Template ergänzen; Diary; INDEX.
6. **Commit + Push** (READMEs, Template, Label-Doku, Hero/Generator),
   **Live-Check** der README auf GitHub, Workpaper schließen.

## Offene Fragen (an den Owner)

- **Grid-Größe:** 8, 12 oder mehr Covern? Auswahl: neueste Spiele oder
  kuratierte Auswahl (z. B. eine pro Genre)?
- **Label:** `new` ersetzen `einreichung` (empfohlen) — oder beides behalten?
- **SVG-Hero:** Eigenbau (empfohlen, eigener Stil, keine Abhängigkeit) oder
  markdown-graphics (fremder Stil, Python/AGPL-Tool)?
- **README-Sprachen:** Grid + neue Struktur in EN und DE identisch, oder
  README.de.md kürzer halten?

## Offene Punkte

- Umsetzung der Schritte 1–6 nach Freigabe der offenen Fragen.

## Abschluss

- (am Session-Ende)
