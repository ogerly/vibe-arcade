# Vibe Arcade

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/

Eine verspielte Sammlung von Spielen, die mit KI gebaut wurden. Eine einzige statische Seite mit three.js-Hintergrund, Filtern und einem Modal zum Aufnehmen neuer Spiele. Kein Build, kein Backend, keine Frameworks.

## Features

- Kartenansicht aller Spiele mit 3D-Tilt und three.js-Hintergrund
- Filter im Kopfbereich: Suche, Genre, KI-Modell, Entwickler, Aufnahmemonat, „Mit Code", „Mit Video"
- Sortierung: neueste, älteste, Name, Entwickler
- Klick auf ein Genre-, Modell- oder Entwickler-Label setzt den passenden Filter
- Modal zum Aufnehmen und Bearbeiten (alle Felder siehe unten)
- Detailansicht mit Beschreibung, Social Links und YouTube-Einbettung (erst nach Klick geladen, über `youtube-nocookie.com`)
- Export und Import der Daten als `games.js`
- X-Auftritt sichtbar: Follow-Button im Kopf und Social-Block im Footer;
  Einreichungen per DM an [@online_dem51647](https://x.com/online_dem51647)
  oder als Post mit **#vibearcade** (vorbefüllter Post-Button)

## Lokal starten

Voraussetzung: Node.js ≥ 18.

```bash
npm install     # einmalig (wrangler als devDependency)
npm run dev     # -> http://localhost:8000
```

Der Dev-Server (`tools/dev-server.mjs`) liefert die Seite aus **und schreibt
Änderungen automatisch in `games.js`**. Ein Hinweisbalken unter dem Kopf zeigt
den Modus an (grün = lokal, Autosave aktiv) inklusive Speicherstatus.

Ohne Node geht auch `python3 -m http.server 8000` — dann funktioniert die Seite,
aber **Autosave ist aus** (kein Schreib-Endpunkt). In diesem Fall wie bisher über
**⬇ Export games.js** speichern.

**Veröffentlichte Version (`npm run build`/`deploy`):** Der Build setzt
`<meta name="vibe-arcade-mode" content="prod">`. Dadurch ist das
Aufnehmen-/Bearbeiten-Formular **gesperrt** und zeigt einen Hinweis mit
Verweis auf X-DM, `#vibearcade` und das GitHub-Issue. Nur lokal (Dev-Server
oder direktes Öffnen der Repo-Datei) bleiben die Felder editierbar.

Die Seite lädt three.js (r128) von `cdnjs.cloudflare.com`. Für eine komplett offline lauffähige Version die Datei `three.min.js` herunterladen, ins Projekt legen und den `<script>`-Tag in `index.html` anpassen. Ohne three.js funktioniert die Seite weiterhin, nur der Hintergrund fehlt.

## Neues Spiel aufnehmen

1. **＋ Spiel aufnehmen** klicken und das Modal ausfüllen. Pflichtfelder sind Name und Link zum Spiel.
2. **Lokal (Dev-Server):** `games.js` wird automatisch aktualisiert — kein Export nötig, danach nur noch committen.
3. **Live (Cloudflare):** Änderungen bleiben nur im Browser. Dauerhaft aufnehmen über
   [GitHub-Issues](https://github.com/ogerly/vibe-arcade/issues/new?template=spiel-einreichen.yml)
   oder [X @online_dem51647](https://x.com/online_dem51647).
4. Fallback ohne Dev-Server: **⬇ Export games.js**, Datei ins Projekt legen, committen.

Hinweise:

- Doppelte Spiele (gleicher Link) werden abgelehnt.
- **⬆ Import** ergänzt nur Spiele, deren Link noch nicht vorhanden ist.
- **↺ Auf games.js zurücksetzen** verwirft lokale Änderungen und lädt die Liste neu aus `games.js`.
- Die Daten im Browser haben Vorrang vor `games.js`. Wer `games.js` von Hand ändert, setzt danach einmal zurück.
- Der Autosave schreibt **atomar** (`games.js.tmp` → `games.js`), es entsteht keine halbe Datei.
- Der Dev-Server bindet nur an `127.0.0.1` und liefert weder `.env` noch `WORKING/` aus.
- Nach Änderungen an `games.js` werden neue Spiele beim nächsten Laden automatisch ergänzt (auch bei altem Browser-Stand).

## Vorschaubilder

Karten und Detailansicht zeigen automatisch ein Bild, wenn es hier liegt:

```
public/images/{id}.png
```

`{id}` ist die `id` aus `games.js` — z. B. `shuto-edenfall` →
`public/images/shuto-edenfall.png`.

- Darstellung: **quadratisch** (`aspect-ratio: 1/1`) auf Karte und in der
  Detailansicht (dort auf `max-height: 340px` begrenzt); Kartenraster ab
  300 px Spaltenbreite.
- **Optimierung:** `npm run build` erzeugt aus jedem Bild ein
  `{id}.webp` mit 600×600 px (Cover-Zuschnitt, Qualität 82) und legt nur
  dieses in `dist/` ab. Beispiel: 19,5 MB Originale → ~0,45 MB im Deploy.
  Die Originale bleiben unverändert im Repo.
- Ladereihenfolge im Browser: `.webp` → `.png` → `.jpg` → `.jpeg`
  (im Dev-Modus greifen die Originale, live das optimierte WebP).
- Reihenfolge: `.png` → `.jpg` → `.jpeg` → `.webp` (die erste vorhandene Datei gewinnt).
- Fehlt die Datei, bleibt der Emoji-Platzhalter. Es ist **keine** Änderung an
  `games.js` nötig — die Zuordnung läuft ausschließlich über die ID.
- Die Bilder werden beim Build nach `dist/` übernommen und mit deployt.

## Datenformat

`games.js` setzt `window.GAMES` auf eine Liste von Objekten:

```js
{
  id: "breakwater",                 // eindeutiger Slug
  name: "Breakwater",
  genre: ["Puzzle"],                // leer = "Unsortiert"
  url: "https://…",                 // Link zum Spiel
  developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
  models: ["Claude Fable 5.2"],     // leer = "Unbekannt"
  code: "https://github.com/…",     // optional
  description: "…",                 // optional
  videos: ["https://www.youtube.com/watch?v=…"],
  added: "2026-12-14"               // Aufnahmedatum
}
```

## Blog & Social

- [`social.md`](./social.md) — Blogartikel über die Sammlung inklusive
  X-Kurzfassung, nutzbar für Blog, Newsletter oder Thread.
- [`PROJEKTE.md`](./PROJEKTE.md) — nicht-spielbare KI-Projekte (z. B. Filme,
  Rendering-Experimente), bewusst außerhalb von `games.js`.

## Spiele einreichen (Community)

Drei Wege, ein Spiel vorzuschlagen:

1. **X-DM** an [@online_dem51647](https://x.com/online_dem51647) — Link zum Spiel genügt.
2. **X-Post mit #vibearcade** — der Button auf der Seite öffnet den Post-Editor vorbefüllt.
3. **GitHub-Issue**: Unter **Issues → New issue → Spiel einreichen** gibt es ein
   Formular mit denselben Feldern wie das Modal.

Eingereichte Spiele werden vom Maintainer geprüft und übernommen. Auf der Seite
sind diese Wege oben (Banner) und unten (Footer) sichtbar verlinkt.

## Veröffentlichen (Cloudflare Workers)

Live: **https://vibe-arcade.onlinedemo44.workers.dev/**

Ausgeliefert wird über **Cloudflare Workers**, nicht über GitHub Pages. GitHub
dient nur als Code-Ablage.

### Manuell

`index.html` und `games.js` in Cloudflare hochladen. Nach jeder Änderung erneut.

### Mit Wrangler (empfohlen)

```bash
npx wrangler login          # einmalig, oder CLOUDFLARE_API_TOKEN setzen
npm run deploy              # baut dist/ und deployt
npm run preview             # lokale Vorschau über wrangler dev
```

`npm run deploy` führt zuerst `tools/build.mjs` aus. Der Build kopiert
**nur** `index.html` und `games.js` nach `dist/`; `wrangler.toml` zeigt mit
`[assets] directory = "./dist"` genau dorthin. Dadurch können `.env`, `WORKING/`
oder `tools/` nie versehentlich mit hochgeladen werden.

Benötigte Umgebungsvariablen (liegen in `.env`, nicht im Repo):
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## Social Media

Hashtag-Vorschläge (Verfügbarkeit vor der Verwendung prüfen):

- `#VibeArcade` (Hauptlabel)
- `#MadeWithAI`, `#AIGames`, `#VibeCoding` (Reichweite)

Vorlage für einen Post über ein neu aufgenommenes Spiel:

```
🕹️ Neu im Vibe Arcade: <Spielname>
von <@entwickler> · gebaut mit <Modell>
<Link zum Spiel>
#VibeArcade #VibeCoding
```

Vorlage für den Aufruf an die Community:

```
Du hast ein Spiel mit KI gebaut? Schick uns den Link.
Name, Genre, Link, Modell und ein kurzer Text reichen.
Antworte mit #VibeArcade oder öffne ein Issue: <Repo-Link>
```

## Projektstruktur

```
index.html                    Seite (HTML, CSS, JS in einer Datei)
games.js                      Spieledaten
tools/dev-server.mjs          lokaler Server + Autosave (schreibt games.js)
tools/build.mjs               Build -> dist/ (nur Auslieferungsdateien)
public/images/                Vorschaubilder, Dateiname = id (z. B. shuto-edenfall.png)
wrangler.toml                 Cloudflare-Workers-Konfiguration
package.json                  Scripts: dev, build, deploy, preview
dist/                         Build-Ausgabe (nicht versioniert)
.github/ISSUE_TEMPLATE/       Formular für Einreichungen
WORKING/                      AAMS-Dokumentation
```

## Lizenz & Inhalt

Die gesammelten Spiele sind Werke ihrer jeweiligen Entwickler. Für diese
Inhalte wird **keine Lizenz** vergeben. Eine Lizenz für dieses Repository würde
ausschließlich die Website selbst (Code/Struktur) betreffen, nicht die
gesammelten Inhalte.

Es werden **keine Garantien** übernommen; die Fehlerfreiheit der Quellen wird
nicht zugesichert. Vibe Arcade ist ausschließlich eine Sammlung.
