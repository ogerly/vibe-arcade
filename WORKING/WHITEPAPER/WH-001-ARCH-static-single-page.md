# WH-001 — ARCH — Statische Einzelseiten-Architektur

- **Status:** abgenommen (2026-12-14)
- **Stand:** 2026-12-14
- **Gültig für:** `index.html`, `i18n.js`, `games.js`

## Zweck

Vibe Arcade ist eine kuratierte Sammlung von Spielen, die mit KI gebaut wurden.
Die Anwendung ist eine einzige statische HTML-Seite ohne Build-Schritt, ohne
Backend und ohne Framework. Ausgeliefert wird sie über **Cloudflare** (GitHub
dient nur als Code-Ablage — Details in WH-003).

## Technischer Aufbau

Eine Datei `index.html` (≈ 36 KB) enthält HTML, CSS und JavaScript:

1. **Markup (ca. Zeile 1–281)**
   - `<canvas id="bg">` als Hintergrundfläche
   - `<header class="hero">` mit Titel und Button „＋ Spiel aufnehmen"
   - `<section class="filters">` mit Suche (`#fq`), Selektoren für Genre/Modell/
     Entwickler/Monat, Checkboxen „Mit Code"/„Mit Video", Sortierung, Reset
   - `<main class="grid" id="grid">` als Kartenraster
   - `<footer>` mit „Ähnliche Sammlungen" (Vorstellung ähnlicher Plattformen,
     erster Eintrag VHC.eu mit Kontakt) sowie Export / Import /
     „Auf games.js zurücksetzen"
   - `<dialog id="formDlg">` Erfassungs-/Bearbeitungsmodal
   - `<dialog id="detailDlg">` Detailansicht
   - `<datalist>`-Elemente als Autovervollständigung für Genre/Modell/Entwickler

2. **Fremd-Skripte (Stand 2026-12-18)**
   - `games.js` — setzt `window.GAMES` (three.js wurde entfernt; der
     Hintergrund ist jetzt ein reines CSS-Layer-Set, siehe unten).
   - YouTube-Embeds (`youtube-nocookie.com`, erst nach Klick geladen).

3. **Anwendungs-Skript (ab Zeile 284)** — klassisches IIFE-Skript, kein Modul.

## Laufzeitmodell

```
window.GAMES (games.js)
        │  load(): localStorage['vibearcade.v1'] hat Vorrang
        ▼
   games[] im Speicher
        │  render() → cardHtml()
        ▼
   #grid (DOM)
```

- **Persistenz:** `localStorage`-Key `vibearcade.v1`. Beim Start liest `load()`
  zuerst `localStorage`, fällt sonst auf `window.GAMES` zurück. `normalize()`
  bereinigt jeden Datensatz und verwirft Einträge ohne `name` und `url`.
- **Kein Backend, kein Netzwerk außer:** YouTube-Embeds
  (`youtube-nocookie.com`, erst nach Klick geladen). Die Seite lädt seit
  2026-12-18 ohne Dritt-Ressourcen (three.js-CDN entfernt).
- **Export/Import:** Export erzeugt `games.js`-Quelltext aus dem Speicher;
  Import ergänzt nur Einträge mit unbekanntem Link; Reset löscht den
  `localStorage`-Key und lädt `games.js` neu.

## Vorschaubilder

Karten und Detailansicht laden ein Bild nach Konvention, ohne Datenfeld:

```
public/images/{id}.png   (Fallback: .jpg, .jpeg, .webp)
```

- `coverImg(id)` erzeugt ein `<img class="thumb">`; Reihenfolge
  `.webp` → `.png` → `.jpg` → `.jpeg` (WebP ist das Build-Format).
- Beim Build werden alle Bilder aus `public/images/` per `sharp` auf
  600×600 px zugeschnitten und als WebP (Qualität 82) nach
  `dist/public/images/` geschrieben; die Originale bleiben im Repo.
- Ein globaler `error`-Listener (Capture-Phase) schaltet auf die nächste Endung
  weiter; ist keine Datei vorhanden, wird das `<img>` entfernt und der
  Emoji-Platzhalter bleibt sichtbar.
- Das Bild liegt absolut im Cover (`object-fit: cover`, `z-index: 2`), Emoji
  darunter, „NEU"-Badge darüber (`z-index: 3`). Cover ist **quadratisch**
  (`aspect-ratio: 1/1`); Kartenraster ab 300 px Spaltenbreite. In der
  Detailansicht ebenfalls quadratisch, aber auf `max-height: 340px` begrenzt.
- Die Datei wird beim Build mit nach `dist/` kopiert (Whitelist in
  `tools/build.mjs`).

## Funktionen (Funktionsübersicht aus `index.html`)
| Funktion | Aufgabe |
|---|---|
| `ytId(u)` | YouTube-ID aus URL extrahieren |
| `normalize(g)` | Datensatz vereinheitlichen, Pflichtfelder prüfen |
| `load()` / `save()` | localStorage lesen/schreiben |
| `refreshFilters()` / `fillSelect()` | Filteroptionen aus Datenbestand füllen |
| `visible()` | Filter- und Sortierlogik anwenden |
| `isNew(g)` | „Neu"-Markierung (< 7 Tage) |
| `cardHtml(g,i)` / `render()` | Kartenraster erzeugen |
| `openDetail(id)` | Detaildialog inkl. lazy YouTube-Embed |
| `openForm(id)` | Erfassungs-/Bearbeitungsdialog |
| `setFilter()` / `resetFilters()` | Filterzustand setzen/zurücksetzen |
| `toast(msg)` | Kurzmeldung |
| `shareUrl(g)` | X-Intent-URL je Spiel (Deep-Link, #VibeArcade, @Entwickler, Genre/Modell, Code-Link; 280-Zeichen-Kürzung) |
| `xHandle(g)` | X-Handle aus `developer.socials` extrahieren |
| `deepLink(g)` | `?spiel={id}`-Adresse eines Spiels |
| `coverImg(id)` | Vorschaubild per ID-Konvention (WebP-first) |

Produktionsmodus: `tools/build.mjs` setzt im Meta-Tag
`vibe-arcade-mode` den Wert `prod`. Dann entfernt `index.html` alle
`.local-only`-Elemente (Aufnahme-Button, Formular-Modal, Edit-Button,
Export/Import/Reset) und liest nur `games.js` (kein `localStorage`). Im
Repo/Dev-Server bleibt der Wert `dev`, dort ist alles editierbar und Autosave
schreibt über `PUT /api/games` in `games.js`.

i18n: `i18n.js` enthält die UI-Texte für Deutsch/Englisch. Die veröffentlichte
Seite startet auf Englisch (`en`), lokal auf Deutsch (`de`); Umschalter im Kopf.
Spielbeschreibungen: `description` (deutsch) und `descriptionEn` (englisch).

X-Auftritt (statisches Markup, kein JS): Follow-Button im Header, Einreichungs-
Banner unter dem Header, Social-Block im Footer. Ziele: Profil
`https://x.com/online_dem51647`, DMs `https://x.com/messages`, Post-Editor
`https://x.com/intent/post?text=%23VibeArcade%20Mein%20Spiel%3A%20`.

## Designentscheidungen / Constraints

- **Zero-Build:** direkte Auslieferung der Quelldateien, kein Bundler.
- **Progressive Degradation:** ohne CSS-Hintergrund (`.bg-fx`) bleibt die
  Seite funktionsfähig; der Hintergrund ist seit 2026-12-18 ein reines
  CSS-Layer-Set (keine Bibliothek, keine externe Datei).
- **Teilen + Deep-Link:** jeder Spiel-Link `?spiel={id}` öffnet das
  Detail-Modal automatisch; der X-Teilen-Button verlinkt Entwickler
  (`@handle` aus `socials`) und immer `#VibeArcade`.
- **X-Cards mit Spiel-Cover (dynamische og:-Tags):** Der Cloudflare Worker
  (`worker.js`) läuft vor den statischen Assets (`run_worker_first`) und
  injiziert bei `?spiel={id}` per-Spiel-`og:`/`twitter:`-Tags in das
  `<head>` der Startseite (Titel, Beschreibung, `og:image` = Cover).
  Spieldaten liefert `games-data.mjs` (vom Build generiert). Unbekannte
  IDs und Pfade ohne `?spiel=` bleiben unverändert.
- **Single-File-Frontend:** CSS und JS sind bewusst inline, um Deployment
  auf statisches Hosting zu vereinfachen.
- **Lokale Datenhoheit:** Im Dev-Modus hat `localStorage` Vorrang, wird aber
  per Autosave direkt mit `games.js` synchronisiert; die Live-Seite ist
  read-only aus `games.js`.

## Bekannte Grenzen

- Kein automatisiertes Test-/Build-Setup, keine Lint-/Formatkonfiguration.
- Manueller Export-Schritt: `games.js` kann von `localStorage` abweichen,
  bis exportiert und committet wurde.
