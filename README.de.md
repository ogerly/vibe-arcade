# Vibe Arcade

<a href="https://vibe-arcade.onlinedemo44.workers.dev/"><img src="assets/readme-hero.svg" alt="Vibe Arcade — KI-gebaute Spiele, direkt im Browser spielen" width="100%"></a>

**Eine kuratierte Sammlung von Spielen, die mit KI gebaut wurden — alle direkt
im Browser spielbar. Kein Download, kein Account, keine Bezahlschranke.**

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/ ·
**X:** [@online_dem51647](https://x.com/online_dem51647) ·
**Hashtag:** #VibeArcade

*English: [README.md](./README.md)*

## Die Sammlung

**1227 Spiele · 32 Genres · 828 Entwickler** (Stand 2026-12-29).
Die neuesten Aufnahmen — jede Kachel öffnet das Spiel direkt auf der
Live-Seite:

<!-- grid:start -->
| [![One Bowl](https://github.com/ogerly/vibe-arcade/raw/master/public/images/one-bowl.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=one-bowl) | [![Bread and Bolts](https://github.com/ogerly/vibe-arcade/raw/master/public/images/bread-and-bolts.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=bread-and-bolts) | [![A Day in Tang Chang'an](https://github.com/ogerly/vibe-arcade/raw/master/public/images/a-day-in-changan.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=a-day-in-changan) | [![MOON RALLY](https://github.com/ogerly/vibe-arcade/raw/master/public/images/moon-rally.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=moon-rally) |
| [![QUICKSLOPE](https://github.com/ogerly/vibe-arcade/raw/master/public/images/quickslope.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=quickslope) | [![Asshole Magpie](https://github.com/ogerly/vibe-arcade/raw/master/public/images/asshole-magpie.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=asshole-magpie) | [![Travelers](https://github.com/ogerly/vibe-arcade/raw/master/public/images/travelers.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=travelers) | [![Project Backdoor](https://github.com/ogerly/vibe-arcade/raw/master/public/images/project-backdoor.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=project-backdoor) |
| [![Drive](https://github.com/ogerly/vibe-arcade/raw/master/public/images/drive-colooooors.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=drive-colooooors) | [![Fortress: A B-17 Air Battle, 1943–1945](https://github.com/ogerly/vibe-arcade/raw/master/public/images/b17-fortress.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=b17-fortress) | [![Spoorboek](https://github.com/ogerly/vibe-arcade/raw/master/public/images/spoorboek.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=spoorboek) | [![Запоріжжя](https://github.com/ogerly/vibe-arcade/raw/master/public/images/zaporizhzhia.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=zaporizhzhia) |

➡️ **[All 1227 games](https://vibe-arcade.onlinedemo44.workers.dev)**
<!-- grid:end -->

## Wie es funktioniert

Eine statische Seite, kein Backend: die Spieldaten liegen in
[`games.js`](./games.js), die Oberfläche in [`index.html`](./index.html).
Karten durchstöbern, nach Genre, KI-Modell, Entwickler oder Monat filtern,
suchen — und spielen, das Spiel öffnet sich in einem neuen Tab. Jedes Spiel
hat einen **Teilen-Button für X**: er verlinkt das Spiel, markiert den
Entwickler (`@handle`) und trägt immer **#VibeArcade**. Deep-Links wie
[`?spiel=mad-steez`](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=mad-steez)
öffnen die Spielseite automatisch.

## Spiel einreichen

1. **X-DM** an [@online_dem51647](https://x.com/online_dem51647) — ein Link genügt
2. **X-Post mit #VibeArcade** — der Teilen-Button auf der Seite öffnet den Composer
3. **GitHub-Issue** mit dem
   [Einreichungs-Formular](https://github.com/ogerly/vibe-arcade/issues/new?template=spiel-einreichen.yml)
   (Label `new`)

Danach übernimmt der Maintainer: Recherche, Eintrag in `games.js` mit
Cover und deutscher/englischer Beschreibung, Build und Deploy. Das Issue
wird geschlossen, sobald das Spiel live ist.

## Die Seite im Detail

<details>
<summary><b>Funktionen</b></summary>

- Kartenraster mit Vorschaubildern (600×600 WebP, beim Build automatisch optimiert)
- Filter: Suche, Genre, KI-Modell, Entwickler, Aufnahmemonat, „Mit Code",
  „Mit Video" — jeder Chip setzt den passenden Filter
- Sortierung: neueste, älteste, Name, Entwickler
- Detailansicht mit Beschreibung, Social-Links und YouTube-Einbettung
  (erst nach Klick geladen, via `youtube-nocookie.com`)
- Teilen-Button je Spiel (X-Intent mit vorbefülltem Text und Deep-Link)
- Deep-Links `?spiel={id}` öffnen die Spielseite automatisch
- Zweisprachige Oberfläche (i18n): Live-Seite startet auf Englisch, Deutsch
  wählbar — UI-Texte in `i18n.js`, Beschreibungen in `games.js`
  (`description` deutsch, `descriptionEn` englisch)
- Sektion „Ähnliche Sammlungen": andere Kuratoren, die KI-Spiele sammeln
  (z. B. [VHC.eu](https://vhc.eu/), [SkyBench](https://skybench.advancedsuperintelligence.workers.dev/))
- Lokale Aufnahme only: Modal „Spiel aufnehmen", Bearbeiten/Löschen,
  Export/Import und Reset gibt es nur in der lokalen Entwicklung; die
  Live-Seite ist rein lesend

</details>

<details>
<summary><b>Datenformat (<code>games.js</code>)</b></summary>

```js
window.GAMES = [{
  id: "breakwater",                 // eindeutiger Slug = Bilddateiname
  name: "Breakwater",
  genre: ["Shooter"],               // leer = „Unsortiert"
  url: "https://…",                 // Spiel-Link (Pflicht)
  developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
  models: ["GPT Astra 6.3"],        // leer = „Unbekannt"
  code: "https://github.com/…",     // optional
  description: "…",                 // deutsche Beschreibung (optional)
  descriptionEn: "…",               // englische Beschreibung (optional)
  videos: ["https://www.youtube.com/watch?v=…"],
  added: "2026-12-14"               // Aufnahmedatum
}];
```

Covers folgen der Konvention `public/images/{id}.png|jpg|webp`
(Dateiname = ID); der Build macht daraus 600×600-WebP-Kacheln.

</details>

<details>
<summary><b>Betrieb & Deployment (für Entwickler)</b></summary>

Benötigt Node.js ≥ 18.

```bash
npm install     # einmal (wrangler als devDependency)
npm run dev     # -> http://127.0.0.1:8000, Autosave schreibt games.js
npm run deploy  # baut dist/ und deployed auf Cloudflare Workers
```

- Der Dev-Server schreibt Änderungen direkt in `games.js`
  (`PUT /api/games`, atomar). Ohne Node läuft `python3 -m http.server`,
  aber ohne Autosave — dann **⬇ Export games.js** nutzen.
- Die Live-Seite ist read-only (`vibe-arcade-mode=prod`-Meta-Tag, vom Build
  gesetzt): keine Formulare, kein localStorage, direkt aus `games.js`.
- Deployment: Cloudflare Workers (`wrangler.toml` → `dist/`); GitHub ist
  Code-Ablage. Secrets liegen in `.env` (nicht committet).
- Cover-Grid oben neu erzeugen: `node tools/readme-grid.mjs`
  (optionale Anzahl, Standard 12).
- Projektstruktur: `index.html` (Seite), `i18n.js` (Übersetzungen),
  `games.js` (Daten), `tools/` (Dev-Server, Build, Grid), `public/images/`
  (Covers), `WORKING/` (AAMS-Dokumentation).

</details>

## Ähnliche Sammlungen

- **[VHC.eu](https://vhc.eu/)** — Retro-Spiele-Sammlung von Michael Hirsing,
  meist mit Claude Opus gebaut, dazu Tool- und Lifehack-Bereich.
  Kontakt: [KI-Pionier-Community (Skool)](https://www.skool.com/@michael-hirsing-5530?g=ki-pionier-community)
- **[SkyBench](https://skybench.advancedsuperintelligence.workers.dev/)** —
  Benchmark für KI-3D-Welten: über 70 lebendige Welten, Blind-Battles und
  Elo-Rangliste. Gleichgesinnt, kein offizieller Partner.
- **[NoGame Studio](https://nogamestudio.xyz/)** — Verzeichnis von 300
  Open-Source-Repos zum Spielebau (Engines, Godot, Unity, Unreal,
  KI-Agenten-Skills, Pixel-Art, Physik, Netcode) — mit 22 spielbaren
  Referenzspielen und Starter-Packs. Gleichgesinnt, kein offizieller
  Partner. Kontakt: [X (@defileo)](https://x.com/defileo)

## Lizenz & Inhalte

Die gesammelten Spiele sind Werke ihrer jeweiligen Entwickler. **Keine
Lizenz** wird für diese Inhalte vergeben. Eine Lizenz für dieses Repository
würde nur die Website selbst (Code/Struktur) abdecken, nicht die
gesammelten Inhalte.

**Keine Garantie** für fehlerfreie Quellen — Vibe Arcade ist rein eine
Sammlung.
