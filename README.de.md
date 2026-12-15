# Vibe Arcade

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/

Eine verspielte Sammlung von Spielen, die mit KI gebaut wurden. Eine einzige
statische Seite mit three.js-Hintergrund, Filtern und einem Modal zum Aufnehmen
neuer Spiele (nur lokal). Kein Backend, keine Frameworks.

*English: [README.md](./README.md)*

## Features

- Kartenansicht aller Spiele mit 3D-Tilt und three.js-Hintergrund
- Filter im Kopfbereich: Suche, Genre, KI-Modell, Entwickler, Aufnahmemonat,
  „Mit Code", „Mit Video"
- Sortierung: neueste, älteste, Name, Entwickler
- Klick auf ein Genre-, Modell- oder Entwickler-Label setzt den passenden Filter
- Detailansicht mit Beschreibung, Social Links und YouTube-Einbettung
  (erst nach Klick geladen, über `youtube-nocookie.com`)
- **Zweisprachige Oberfläche (i18n):** Die veröffentlichte Seite startet auf
  Englisch, Deutsch lässt sich über den Sprachschalter (`DE` / `EN`) wählen.
  Lokal startet die Seite auf Deutsch. UI-Texte liegen in `i18n.js`;
  Spielbeschreibungen stehen in `games.js` als `description` (Deutsch) und
  `descriptionEn` (Englisch).
- **X-Auftritt:** Follow-Button im Kopf und Social-Block im Footer;
  Einreichungen per DM an [@online_dem51647](https://x.com/online_dem51647)
  oder als Post mit **#vibearcade** (vorbefüllter Post-Button)
- **Aufnehmen nur lokal:** Modal „Spiel aufnehmen", Bearbeiten/Löschen,
  Export/Import und Zurücksetzen gibt es nur in der lokalen Entwicklung. Die
  veröffentlichte Cloudflare-Seite hat kein Formular und liest direkt aus
  `games.js`.

## Lokal starten

Voraussetzung: Node.js ≥ 18.

```bash
npm install     # einmalig (wrangler als devDependency)
npm run dev     # -> http://localhost:8000
```

Der Dev-Server (`tools/dev-server.mjs`) liefert die Seite aus und **speichert
Änderungen direkt in `games.js`** über `PUT /api/games` (atomar:
`games.js.tmp` → `games.js`). Die Statuszeile im Footer zeigt
`In games.js gespeichert`. Es wird nicht automatisch committet; das übernimmt
der Maintainer bewusst selbst.

Ohne Node geht auch `python3 -m http.server 8000` — die Seite funktioniert,
aber **Autosave ist aus** (kein Schreib-Endpunkt). In diesem Fall über
**⬇ Export games.js** speichern und die Datei manuell ersetzen.

**Veröffentlichte Version (`npm run build` / `deploy`):** Der Build setzt
`<meta name="vibe-arcade-mode" content="prod">`. Auf der Live-Seite werden
lokale Werkzeuge entfernt, `localStorage` ignoriert und jeder Besuch zeigt den
aktuellen Stand aus `games.js`. Die Seite startet auf Englisch und lässt sich
auf Deutsch umstellen.

Die Seite lädt three.js (r128) von `cdnjs.cloudflare.com`. Für eine komplett
offline lauffähige Version die Datei `three.min.js` herunterladen, ins Projekt
legen und den `<script>`-Tag in `index.html` anpassen. Ohne three.js
funktioniert die Seite weiterhin, nur der Hintergrund fehlt.

## Neues Spiel aufnehmen (lokal)

1. **＋ Spiel aufnehmen** klicken und das Modal ausfüllen. Pflichtfelder sind
   Name und Link zum Spiel. Die englische Beschreibung ist optional
   (`descriptionEn`) und wird auf der englischen Seite verwendet.
2. **Lokal (Dev-Server):** `games.js` wird automatisch aktualisiert — kein
   Export nötig, danach nur noch committen.
3. Ohne Dev-Server: **⬇ Export games.js**, Datei ins Projekt legen, committen.
4. **Veröffentlichte Seite:** keine Aufnahme-Oberfläche. Besucher schlagen
   Spiele über
   [GitHub-Issues](https://github.com/ogerly/vibe-arcade/issues/new?template=spiel-einreichen.yml)
   oder [X @online_dem51647](https://x.com/online_dem51647) vor.

Hinweise:

- Doppelte Spiele (gleicher Link) werden abgelehnt.
- **⬆ Import** ergänzt nur Spiele, deren Link noch nicht vorhanden ist.
- **↺ Auf games.js zurücksetzen** verwirft lokale Browser-Änderungen und lädt
  die Liste neu aus `games.js`.
- Der Dev-Server bindet nur an `127.0.0.1` und liefert weder `.env` noch
  `WORKING/` oder `tools/` aus.
- Nach Änderungen an `games.js` werden neue Spiele beim nächsten Laden
  automatisch in vorhandene Browser-Stände übernommen (Seed-Signatur).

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
- **Optimierung:** `npm run build` erzeugt aus jedem Bild ein `{id}.webp` mit
  600×600 px (Cover-Zuschnitt, Qualität 82) und legt nur dieses in `dist/` ab.
  Die Originale bleiben unverändert im Repo.
- Ladereihenfolge im Browser: `.webp` → `.png` → `.jpg` → `.jpeg`
  (im Dev-Modus greifen die Originale, live das optimierte WebP).
- Fehlt die Datei, bleibt der Emoji-Platzhalter. Es ist **keine** Änderung an
  `games.js` nötig — die Zuordnung läuft ausschließlich über die ID.

## Datenformat

`games.js` setzt `window.GAMES` auf eine Liste von Objekten:

```js
{
  id: "breakwater",                 // eindeutiger Slug, = Bilddateiname
  name: "Breakwater",
  genre: ["Puzzle"],                // leer = "Unsortiert"
  url: "https://…",                 // Link zum Spiel (Pflicht)
  developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
  models: ["Claude Fable 5.2"],     // leer = "Unbekannt"
  code: "https://github.com/…",     // optional
  description: "…",                 // deutsche Beschreibung (optional)
  descriptionEn: "…",               // englische Beschreibung (optional)
  videos: ["https://www.youtube.com/watch?v=…"],
  added: "2026-12-14"               // Aufnahmedatum
}
```

## Internationalisierung (i18n)

- `i18n.js` enthält alle UI-Texte für `de` und `en` sowie Anzeige-Zuordnungen
  für Begriffe wie `Strategie` → `Strategy`.
- `index.html` nutzt `data-i18n*`-Attribute für statisches Markup und den
  Helfer `t()` für dynamische Texte. Die gewählte Sprache liegt in
  `localStorage['vibearcade.lang']`.
- Standardsprache: `en` im Produktions-Build, `de` lokal.
- Spielbeschreibungen: `description` (Deutsch) und `descriptionEn` (Englisch);
  die englische Seite fällt auf den deutschen Text zurück, wenn keine
  englische Beschreibung existiert.
- README: Englisch (`README.md`) und Deutsch (`README.de.md`).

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

Eingereichte Spiele werden vom Maintainer geprüft und in `games.js` übernommen.
Auf der Seite sind diese Wege oben (Banner) und unten (Footer) sichtbar verlinkt.

## Veröffentlichen (Cloudflare Workers)

Live: **https://vibe-arcade.onlinedemo44.workers.dev/**

Ausgeliefert wird über **Cloudflare Workers**, nicht über GitHub Pages. GitHub
dient nur als Code-Ablage.

### Manuell

`index.html`, `i18n.js`, `games.js` und `public/` in Cloudflare hochladen. Nach
jeder Änderung erneut.

### Mit Wrangler (empfohlen)

```bash
npx wrangler login          # einmalig, oder CLOUDFLARE_API_TOKEN setzen
npm run deploy              # baut dist/ und deployt
npm run preview             # lokale Vorschau über wrangler dev
```

`npm run deploy` führt zuerst `tools/build.mjs` aus. Der Build kopiert
**nur** `index.html`, `i18n.js`, `games.js` und `public/` nach `dist/`;
`wrangler.toml` zeigt mit `[assets] directory = "./dist"` genau dorthin.
Dadurch können `.env`, `WORKING/` oder `tools/` nie versehentlich mit
hochgeladen werden.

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
i18n.js                       UI-Übersetzungen (de/en)
games.js                      Spieledaten (description + descriptionEn)
tools/dev-server.mjs          lokaler Server + Autosave (schreibt games.js)
tools/build.mjs               Build -> dist/ (nur Auslieferungsdateien)
public/images/                Vorschaubilder, Dateiname = id (z. B. shuto-edenfall.png)
wrangler.toml                 Cloudflare-Workers-Konfiguration
package.json                  Scripts: dev, build, deploy, preview
dist/                         Build-Ausgabe (nicht versioniert)
.github/ISSUE_TEMPLATE/       Formular für Einreichungen
WORKING/                      AAMS-Dokumentation
README.md / README.de.md      Englische / deutsche Doku
```

## Lizenz & Inhalt

Die gesammelten Spiele sind Werke ihrer jeweiligen Entwickler. Für diese
Inhalte wird **keine Lizenz** vergeben. Eine Lizenz für dieses Repository würde
ausschließlich die Website selbst (Code/Struktur) betreffen, nicht die
gesammelten Inhalte.

Es werden **keine Garantien** übernommen; die Fehlerfreiheit der Quellen wird
nicht zugesichert. Vibe Arcade ist ausschließlich eine Sammlung.
