# Vibe Arcade — Blogartikel

_Stand: 16. Dezember 2026 · Für Blog, Newsletter oder X-Thread gedacht._

## Eine Sammlung für Spiele, die es ohne KI nicht geben würde

Es gibt inzwischen mehr Spiele, als irgendjemand spielen kann. Aber nur wenige
Orte, an denen man das Neue, Schräge und Unfertige auf einen Blick findet.
**Vibe Arcade** ist so ein Ort: eine kuratierte Sammlung von Spielen, die mit
KI gebaut wurden und direkt im Browser laufen.

Kein Launcher, kein Account, keine Installation. Ein Link, ein Klick, ein
Spiel. Genau das ist der Reiz — und genau deshalb ist die Sammlung so
aufgebaut: schnell, visuell, ehrlich.

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/

## Was die Sammlung zeigt

Aktuell versammelt Vibe Arcade **100 Spiele** von **69 Entwicklern**, quer durch
**29 Genres** — von Shooter und Racing über Puzzle und Simulation bis zu
Tech-Demos und Experimenten, für die es noch keinen Genre-Namen gibt.

Was dabei auffällt: Es sind keine Klone. Es sind Ideen, die jemand an einem
Abend gebaut hat, weil sie ihm im Kopf herumgingen.

- **Aftershock** — Demolition ohne Fünf-Minuten-Reset, mit M60, Timber 9 und
  Rempart durch Sweet Hollow und Meridian.
- **Paper Falls** — eine Erste-Person-Papierjagd mit Konfetti-Kanone und
  Tinten-Railgun gegen den Folded Mantis.
- **Sunwind** — mit dem Rad durch das Aurelia-Tal, im Cruise-Modus oder als
  Kino-Fahrt durch Windmill Rise und Cloudfall Meadow.
- **Counter-Strike AI Arena** — 15 Runden Counter-Strike 1.6, 1 gegen 1 gegen
  ein selbst trainiertes Modell, das nur den Bildschirm sieht.
- **ASTRA VICE** — ein Heist in Miami, zwischen restaurierten Art-Deco-Fassaden
  und LED-Türmen im Dunst nach dem Regen.
- **Fernlight 2** — ein kleiner Farn sucht das Licht, vom Waldboden bis ins
  Herz der Galaxis.

Dazu kommen Rennspiele auf Pappkarton, Flugsimulationen über der alten Werft,
ein Krabbenfang in den Florida Keys, ein Modell-Roguelike im überfluteten
Hafen und mehr. Ein großer Teil der neueren Einträge stammt aus dem
[OpenAI Showcase](https://developers.openai.com/showcase/games) — inklusive
Cover-Bildern und Angaben zu Modell und Autor. Die Liste wächst jede Woche.

## Welche Modelle dahinterstecken

Die Sammlung erfasst, womit gebaut wurde — soweit die Seite es hergibt:
ChatGPT, Claude, einzelne Modellvarianten wie Claude Fable 5.2 oder GPT Astra
6.3, dazu Eigenentwicklungen wie ein per Reinforcement Learning trainiertes
Spielmodell. Bei vielen Einträgen bleibt das Feld leer, weil die Quelle kein
Modell nennt. Dann steht dort „Unbekannt" — lieber ehrlich als geraten.

Genauso bei Entwicklern, Genres und Beschreibungen: Was belegbar ist, wird
eingetragen. Was fehlt, bleibt sichtbar leer.

## Wie man sich durchklickt

Die Seite ist bewusst einfach gehalten:

- **Filter** nach Genre, KI-Modell, Entwickler und Aufnahmemonat
- **Suche** mit Tastaturkürzel `/`
- **Sortierung** nach Neuheit, Name oder Entwickler
- **Detailansicht** mit Beschreibung, Social- und Code-Links, Videos
- **Vorschaubilder** für jede Karte, quadratisch und automatisch optimiert
- **„NEU"-Markierung** für alles aus den letzten sieben Tagen

Dazu ein Partikelhintergrund, 3D-Tilt auf den Karten und ein Look, der eher an
eine Spielhalle als an ein Archiv erinnert. Die Sammlung soll sich nicht wie
eine Datenbank anfühlen, sondern wie ein Automat, an dem man eine Münze
einwirft.

Wichtig für alle, die selbst etwas eintragen wollen: **Bearbeiten und
Aufnehmen funktioniert nur lokal.** In der veröffentlichten Version sind die
Formularfelder gesperrt und verweisen direkt auf X und GitHub — die Sammlung
ist bewusst schreibgeschützt, damit niemand versehentlich fremde Einträge
verändert.

## Wie die Spiele hier landen

Vibe Arcade ist keine automatische Crawler-Sammlung. Jeder Eintrag wird
angeschaut, geprüft und von Hand aufgenommen — per DM, Post oder Issue:

1. **X-DM** an [@online_dem51647](https://x.com/online_dem51647) — der Link
   zum Spiel genügt.
2. **X-Post mit #vibearcade** — dafür gibt es auf der Seite einen Button, der
   den Post-Editor schon vorbefüllt öffnet.
3. **GitHub-Issue** über das Einreichungsformular im Repository.

Duplikate werden über die URL erkannt und nicht doppelt aufgenommen. Wer ein
Spiel einreicht, kann Genre, Modell, Code-Link und Beschreibung gleich
mitliefern — das spart Rückfragen und macht den Eintrag besser.

## Warum das Ganze existiert

KI-gemachte Spiele haben ein Sichtbarkeitsproblem. Sie entstehen in großer Zahl
auf Plattformen, in Chats und in Timelines, und verschwinden dort auch wieder.
Was fehlt, ist ein Ort, an dem man sie in Ruhe ansehen kann — ohne Algorithmus,
ohne Werbung, ohne Download.

Vibe Arcade ist dieser Ort. Eine einzige statische Seite, ausgeliefert über
Cloudflare Workers, die Daten in einer Datei (`games.js`), die Bilder als
automatisch optimiertes WebP. Kein Backend, kein Tracking, keine Konten. Der
Browser merkt sich lokale Änderungen, alles andere kommt aus dem Repository.

Das ist absichtlich klein gehalten. Die Sammlung soll schnell laden, leicht zu
lesen sein und sich weiterentwickeln, ohne dass daraus ein Produkt werden muss.

## Mitmachen

- **Spiel vorschlagen:** Link per DM an
  [@online_dem51647](https://x.com/online_dem51647) oder mit **#vibearcade**
- **Vorbeischauen:** https://vibe-arcade.onlinedemo44.workers.dev/
- **Code und Daten:** https://github.com/ogerly/vibe-arcade

Wenn dir ein Spiel gefällt, schreib es dem Entwickler. Das ist der ganze
Gegenwert: ein Klick mehr für jemanden, der etwas gebaut hat, das es ohne KI
nicht geben würde.

---

### Kurzfassung für X

> **Vibe Arcade** ist eine kuratierte Sammlung KI-gebauter Spiele, die direkt im
> Browser laufen. 100 Spiele, 69 Entwickler, 29 Genres — ohne Account, ohne
> Installation. Spiel-Links per DM an @online_dem51647 oder mit #vibearcade.
> https://vibe-arcade.onlinedemo44.workers.dev/
