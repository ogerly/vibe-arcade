# WH-002 — SPEC — Datenmodell `games.js`

- **Status:** abgenommen (2026-12-14)
- **Stand:** 2026-12-14 (überarbeitet)
- **Gültig für:** `games.js`, `index.html` (`normalize`, Formular, Export/Import)

## Struktur

`games.js` ist kein JSON, sondern ein ausführbares JS-Assignment:

```js
window.GAMES = [ { … }, { … } ];
```

Beim Laden wird `normalize()` auf jeden Datensatz angewandt; Datensätze ohne
(gültigen) `name` und `url` werden verworfen (`seed()`: `.filter(g => g.name && g.url)`).

## Pflege (Human-Hinweis)

`index.html` wird vom Maintainer **von Hand** bearbeitet (Code/UI) — nicht
generiert. Die Whitepaper beschreiben den Stand nach diesen manuellen Änderungen
(verifiziert am 2026-12-14). Spieldaten werden in `games.js` geführt; die
UI-Pflege läuft über `localStorage` + Export.

## Datensatz-Schema (verifiziert gegen `normalize()`)

| Feld | Typ | Pflicht | Verhalten |
|---|---|---|---|
| `id` | string (Slug) | **nein** | fehlt → aus `name` abgeleitet (`slug()`, Fallback `spiel`); Kollision beim Import → Suffix `-2`, `-3`, … |
| `name` | string | **ja** | getrimmt; Formular `maxlength=80`; leer → Datensatz verworfen |
| `genre` | `string[]` **oder** Komma-String | nein | `splitComma` + `uniq`; leer → UI „Unsortiert" |
| `url` | http(s)-URL | **ja** | `safeUrl`: nur `http:`/`https:`; ungültig/anders → leer → **Datensatz verworfen** |
| `developer.name` | string | nein | getrimmt; Formular `maxlength=60` |
| `developer.socials` | `string[]` | nein | `safeUrl`-gefiltert; Host wird gelabelt (`socLabel`) |
| `models` | `string[]` **oder** Komma-String | nein | wie `genre`; leer → UI „Unbekannt" |
| `code` | http(s)-URL | nein | `safeUrl` |
| `description` | string | nein | getrimmt; Formular `maxlength=1500` (keine Kürzung in `normalize`) |
| `videos` | `string[]` | nein | `safeUrl`; YouTube-Erkennung via `ytId` (`youtu.be`, `/watch?v=`, `/shorts|embed|live/`) |
| `added` | `YYYY-MM-DD` | nein | ungültiges/fehlendes Format → **heutiges Datum** (`today()`) |

**Pflicht im engeren Sinn:** nur `name` + gültige `url` — alles andere ist optional
und wird normalisiert. `developer` darf fehlen oder ein String sein (wird zu `{}`).

## Persistenz & Vorrang

- `localStorage`-Key: `vibearcade.v1`.
- `load()`: ist der Key vorhanden und ein Array → daraus; sonst `seed()` aus `window.GAMES`.
- `save()`: schreibt `games` als JSON in `localStorage`.
- **Browser-Stand hat Vorrang** vor `games.js`, bis „Auf games.js zurücksetzen"
  (entfernt nur den Key) gedrückt wird.
- **Lokal (Dev-Server):** `persist()` schreibt zusätzlich per `PUT /api/games`
  nach `games.js` (siehe WH-004) — die Datei bleibt dann automatisch aktuell.
- **Live:** es wird nur `localStorage` geschrieben; dauerhafte Aufnahme läuft
  über GitHub-Issue oder X (siehe WH-004).
- **Auto-Merge:** Beim Laden wird die Signatur von `games.js` (id+url) mit
  `localStorage['vibearcade.seed']` verglichen. Ändert sie sich, werden **neue**
  Datensätze aus `games.js` ergänzt (per `url` dedupliziert), lokale Einträge
  bleiben erhalten; lokale Löschungen können dadurch wieder auftauchen. „Reset"
  setzt die Signatur neu.

## Export / Import (verifiziert)

- **Export** erzeugt Datei `games.js`:
  ```
  // Vibe Arcade – exportiert am YYYY-MM-DD
  // Diese Datei als games.js ins Projekt legen und committen.
  window.GAMES = [ … ];
  ```
  (`JSON.stringify(games, null, 2)`, Blob-Download).
- **Import** akzeptiert `.js` **oder** `.json`: führende `//`-Kommentarzeilen,
  Präfix `window.GAMES =` und abschließendes `;` werden entfernt, danach `JSON.parse`.
  Nur echtes Array wird akzeptiert.
- **Import-Regel:** nur Datensätze mit `name` + `url`, deren `url` **nicht**
  bereits existiert, werden ergänzt (Duplikat = exakte, normalisierte `url`).
- **Reset:** `localStorage.removeItem(KEY)` → `seed()` → Neu-Rendern.

## Aktueller Datenbestand (Stand 2026-12-15)

- **80 Spiele**
- **Genres (26):** Action, Adventure, Arcade, Arena-Brawler, Builder, Cozy,
  Fighting, Heist, Horror, MMO, Open World, Pirate, Platformer, Puzzle, RPG,
  Racing, Rhythm, Roguelike, Sandbox, Sea, Shooter, Simulation, Sport,
  Strategie, Tech-Demo, Zombie
- **Modelle (10):** ChatGPT, Claude, Claude Fable 5.2, Eigenes RL-Modell (PPO),
  GPT Astra 6.2, GPT Astra 6.3, GPT-5.4, GPT-5.5, GPT-5.6, GPT-6
- **Entwickler (55):** u. a. RezAIT00, SamG-Coder, klumsy, ododo1981, openai,
  realcodebear, toastydish, tokengremlin, yanjieze, ryben, gaba, aianddesign,
  moistjewel16, OMG AI Games, Dhaiwat10, miralst, Anderson Mancini, BloatMonster,
  someshfengade, georgevibing, ameeet, vraserx, 117, j, jure, retro sowie die
  OpenAI-Showcase-Autoren (u. a. Peter Vidani, Thomas Ricouard, Eric Provencher,
  Katia Gil Guzman, VB Srivastav, Gabriel Chua, OVRFLO, mossmere, mesq, jav, cheekycress64, wybaby168, lovisdotio, Max Liebscher, Sam Aoteman, AMIX, Pradeep Kapoor, Max7, Morax, charlsyang, metalturtle)
- **Datenqualität:** 0/80 ohne Genre, 30/80 ohne Modell, 7/80 ohne Beschreibung,
  1/80 mit Video, 6/80 mit Code-Link

> Quelle der 32 OpenAI-Showcase-Einträge: <https://developers.openai.com/showcase/games>
> (Stand 2026-12-15). Sechs Einträge ohne eigene Spiel-URL verlinken auf die
> Showcase-Detailseite.

> Hinweis aus `games.js`: Entwickler, Modelle und Genres der ersten 12 Einträge
> sind aus URLs abgeleitet bzw. geschätzt und sollten geprüft werden.

## Abgeleitete UI-Semantik

- `genre` leer → „Unsortiert"; `models` leer → „Unbekannt";
  `developer.name` leer → „Unbekannt".
- `added` steuert „Neu"-Badge (< 7 Tage, `isNew`) und Monatsfilter/-sortierung.
- Emoji je Karte aus Genre-Keywords (`emojiFor`, z. B. „puzzle" → 🧩), sonst 🎮.

## Herkunft der Daten (3 Wege)

1. UI-Modal → `localStorage` → Export → `games.js` (Hauptweg)
2. GitHub-Issue „Spiel einreichen" → manuelle Übernahme durch Maintainer
3. Manuelle Bearbeitung von `games.js` → danach „Auf games.js zurücksetzen"
