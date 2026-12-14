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

## Starten

```bash
# Variante 1: Datei direkt im Browser öffnen
open index.html

# Variante 2: lokaler Server
python3 -m http.server 8000
# dann http://localhost:8000
```

Die Seite lädt three.js (r128) von `cdnjs.cloudflare.com`. Für eine komplett offline lauffähige Version die Datei `three.min.js` herunterladen, ins Projekt legen und den `<script>`-Tag in `index.html` anpassen. Ohne three.js funktioniert die Seite weiterhin, nur der Hintergrund fehlt.

## Neues Spiel aufnehmen

1. **＋ Spiel aufnehmen** klicken und das Modal ausfüllen. Pflichtfelder sind Name und Link zum Spiel.
2. Gespeichert wird zunächst im Browser (`localStorage`).
3. Unten auf **⬇ Export games.js** klicken.
4. Die exportierte Datei ersetzt `games.js` im Projekt, dann committen und pushen.

Hinweise:

- Doppelte Spiele (gleicher Link) werden abgelehnt.
- **⬆ Import** ergänzt nur Spiele, deren Link noch nicht vorhanden ist.
- **↺ Auf games.js zurücksetzen** verwirft lokale Änderungen und lädt die Liste neu aus `games.js`.
- Die Daten im Browser haben Vorrang vor `games.js`. Wer `games.js` von Hand ändert, setzt danach einmal zurück.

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

## Spiele einreichen (Community)

Unter **Issues → New issue → Spiel einreichen** gibt es ein Formular mit denselben Feldern wie das Modal. Eingereichte Spiele werden vom Maintainer geprüft und übernommen.

## Veröffentlichen (Cloudflare)

Live: **https://vibe-arcade.onlinedemo44.workers.dev/**

Ausgeliefert wird über **Cloudflare Workers**, nicht über GitHub Pages. Das
Deployment erfolgt derzeit manuell: `index.html` und `games.js` werden in
Cloudflare hochgeladen. GitHub dient nur als Code-Ablage (plus ggf. ein Build).
Ein separater Build ist aktuell nicht nötig; falls doch, setzt er Cloudflare voraus.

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
.github/ISSUE_TEMPLATE/       Formular für Einreichungen
```

## Lizenz & Inhalt

Die gesammelten Spiele sind Werke ihrer jeweiligen Entwickler:innen. Für diese
Inhalte wird **keine Lizenz** vergeben. Eine Lizenz für dieses Repository würde
ausschließlich die Website selbst (Code/Struktur) betreffen, nicht die
gesammelten Inhalte.

Es werden **keine Garantien** übernommen; die Fehlerfreiheit der Quellen wird
nicht zugesichert. Vibe Arcade ist ausschließlich eine Sammlung.
