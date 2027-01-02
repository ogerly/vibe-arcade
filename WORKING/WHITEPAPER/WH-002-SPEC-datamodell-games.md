# WH-002 — SPEC — Datenmodell `games.js`

- **Status:** abgenommen (2026-12-14)
- **Stand:** 2026-12-16 (überarbeitet)
- **Gültig für:** `games.js`, `index.html` (`normalize`, Formular, Export/Import), `i18n.js`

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
(verifiziert am 2026-12-15). Spieldaten werden in `games.js` geführt. Lokal
schreibt der Dev-Server Änderungen per Autosave direkt in `games.js` (Fallback:
Export). Die veröffentlichte Seite ist read-only und liest nur `games.js`.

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
| `description` | string | nein | deutsche Beschreibung; getrimmt; Formular `maxlength=1500` (keine Kürzung in `normalize`) |
| `descriptionEn` | string | nein | englische Beschreibung (öffentliche Seite); Fallback auf `description` |
| `videos` | `string[]` | nein | `safeUrl`; YouTube-Erkennung via `ytId` (`youtu.be`, `/watch?v=`, `/shorts|embed|live/`) |
| `added` | `YYYY-MM-DD` | nein | ungültiges/fehlendes Format → **heutiges Datum** (`today()`) |

**Pflicht im engeren Sinn:** nur `name` + gültige `url` — alles andere ist optional
und wird normalisiert. `developer` darf fehlen oder ein String sein (wird zu `{}`).

## Persistenz & Vorrang

- `localStorage`-Key: `vibearcade.v1`; Sprachwahl: `vibearcade.lang`.
- **Live (`PROD`, Build):** `load()` liefert immer `seed()` aus `window.GAMES`
  (kein `localStorage`-Lesen/Schreiben), lokale Werkzeuge/Formular werden nicht
  gerendert.
- **Lokal (Dev):** `load()`: ist der Key vorhanden und ein Array → daraus; sonst
  `seed()` aus `window.GAMES`.
- **Lokal (Dev-Server):** `save()` schreibt `localStorage` und zusätzlich per
  debouncedem `PUT /api/games` (350 ms) nach `games.js` (siehe WH-004), plus
  `pagehide`-Flush mit `keepalive`. Status im Footer (`#saveStatus`).
- **Lokal (file:// oder python http.server):** nur `localStorage`; keine
  automatische Dateischreibung → Export verwenden.
- **Auto-Merge (nur Dev):** Beim Laden wird die Signatur von `games.js` (id+url)
  mit `localStorage['vibearcade.seed']` verglichen. Ändert sie sich, werden
  **neue** Datensätze aus `games.js` ergänzt (per `url` dedupliziert), lokale
  Einträge bleiben erhalten; lokale Löschungen können dadurch wieder auftauchen.
  „Reset" setzt die Signatur neu.

## Export / Import (verifiziert)

- **Export** erzeugt Datei `games.js` (Kopfkommentar sprachabhängig, de/en):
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

## Aktueller Datenbestand (Stand 2027-01-02, nach Batch 41)

- **1360 Spiele**
- **Genres (32):** Action, Adventure, Arcade, Arena-Brawler, Builder, Cozy,
  Exploration, Fighting, Flight, Heist, Horror, MMO, MOBA, Multiplayer,
  Open World, Pirate, Platformer, Puzzle, RPG, Racing, Rhythm, Roguelike,
  Sandbox, Sea, Shooter, Simulation, Sport, Strategie, Strategy, Survival,
  Tech-Demo, Zombie
- **Modelle (30):** ChatGPT, Claude, Claude Fable, Claude Fable 5.2,
  Claude Opus, Claude Opus 5, Claude Opus 5.5, Claude Opus 5.6,
  Claude Sonnet 5.6, DeepSeek V4.1 Flash, Eigenes RL-Modell (PPO),
  Ember 1.1, GPT Astra 6.2, GPT Astra 6.3, GPT-5.4, GPT-5.5, GPT-5.6,
  GPT-6, Gemini, Gemini 3.1 Pro, Gemini 4 Carbon, Gemini 4 Neon, Grok,
  MiniMax M4, OpenAI Codex, Qwen, Sol 6.1, Spark 1.3, Step-5, Tinsel Alpha
- **Entwickler (899):** die volle Liste steckt in `games.js` — sie umfasst
  die bisherigen Einträge (u. a. RezAIT00, SamG-Coder, klumsy, ododo1981,
  openai, realcodebear, toastydish, tokengremlin, yanjieze, ryben, gaba,
  aianddesign, moistjewel16, OMG AI Games, Dhaiwat10, miralst, Anderson
  Mancini, BloatMonster, someshfengade, georgevibing, ameeet, vraserx, 117,
  j, jure, retro, sakidev, johna, izkimar, chucky, medivhus, Thinklet.io,
  n200n, Echohive, talkaboutdesign, nim442, daracloud, stcgames, Paarangat,
  lexn8, die OpenAI-Showcase-Autoren, die Batch-Autoren vom 17.–20.12.,
  Chiro Visuals, Amiro, Matthew Berman, die SkyBench-Bauer sowie die
  webiswild- und HN-Autoren, akua, Levi, Wheeler, Techartist, zavrenn,
  djcows, zicore, Anmol Tukrel, 歸藏, Hayden Bleasel, Aymeric Rabot,
  Maximilian Haskell, Blueprint Bin, adihaya, nateliason, eddietree,
  Lz020316, m4lkxx, Roque Ribeiro, Sam Aoteman, William Liu, vkhrystych,
  Felix Rieseberg, Michael Colson, mernit, OpenSpires, Ben_swk_,
  goldy, nftsasha, Tripo, taylor_sntx, Givros Studio, hhaidar,
  lucashuizinga, ghuntley, daisyblossom575, erenciracioglu,
  SaiManish2004, HodTzdaka, ChrisPirillo, arnz, toltecs101,
  Vlad Cealicu, Ludo, Dan Luu, crackerjax3, rikinshah787,
  creativedash, Matt Timmermans, william-wei-zhu, MaxMusing,
  Ranju and Alps, Astra Studio, yippee, ItsMeTazzDev, freudix.games,
  ZazaG Dev, antonhein, FxLegi57679, jankrom123, gteixeiraa20,
  Geoffrey Huntley, N1coGuevara, Synthetic_Copy, Muhammed Emin Akalan,
  aliscodes, parthgit0, apptor_at, alexmichael, Buraclaude,
  StevenDarlow, prabhat_pgp, dad_was_here, a8hi_b, TamirSPIRITT,
  Sup_rith, hart_igann, garfield_007_, chazrt, KhikmatPulatov,
  div8k, arafo93, R1C4RD098, drcollect, boshenzh, nateparrott,
  gnotnuk, moelsaka01, baktiyargasanov, onlymake_ai, Bro7388,
  bigmikeusax, Moor_Gamma, sukin_s, zhiyaowen999, ChetasLua, midego1,
  Jeka, ebbyamir, augiebarr, elonpunkmars, ArmataGame, VoidSanctionG,
  vivek_naskar, RoqueOS, 0xnickonchain, ektelligence, neogaru,
  heyproject7, dandotdev_, jakey, levelsio, nishiibe, premwomp,
  HHoudini, Outrunner, TheAssassin, RoelofLoots, diegoprozzi,
  zeldariomon, Gabriele Cirulli, plbrault, BKcore, Max Bittker,
  Bruno Simon, Piers Cowburn, Sprue, aydincan, fournar, andrewmichael,
  Kiview, kolife01, bardia_safari, Iñigo Garcia Olaizola, DavidRPrasser,
  kiyeonjeon, Christian Strohmayr, benswk, kamenev.72, Laura Decroix,
  xikhar, rrafols, skirano, ainthropos, palamudin, M00000000net,
  technodromeltd, Sebastiaan Willemsen, LeTyson131994, agrimsingh,
  dsaltaren, Jack Natan, dwaynexcrawford, downrushgame, SkippyFX,
  CP_AILab, Lonely Wolf, jazii, niiya_photo, NekDenis,
  Abraham Menéndez, KHusdal, legendsxi_tw, etienne_mineur,
  anstapnever, satoru_gaming, kinarunote34, Muzaffer Atasoy,
  Kyle Grieder, josegv_, Pablo Stanley, zokko-dev, tama1996,
  jsmithadvisory, Chidi, Halil İbrahim Kalkan, KEIAI, gvrkiran)
- **Datenqualität:** 3/1360 ohne Genre, 543/1360 ohne Modell,
  7/1360 ohne Beschreibung, 8/1360 mit Video, 143/1360 mit Code-Link,
  21/1360 ohne Cover

> Quelle der 32 OpenAI-Showcase-Einträge: <https://developers.openai.com/showcase/games>
> (Stand 2026-12-15). Sechs Einträge ohne eigene Spiel-URL verlinken auf die
> Showcase-Detailseite.

> Quelle des Batch vom 2026-12-17 (+199 Einträge): Abgleich gegen
> <https://github.com/momozi1996/awesome-gpt-6.3-astra-games> (README +
> `games.yaml`, Stand 2026-12-15, CC BY 4.0) — Kurzbeschreibungen der Liste
> übersetzt (DE/EN); dazu 7 Einzel-Zugänge des Owners (Zackson, SlamClay,
> Nekomu, Iso-RPG-Engine, Meng To Room 07, Summit Valley, Northline).
> 137 Covers stammen aus dem Screenshot-Bestand der Liste
> (`assets/screenshots/`). Details: WP-2026-12-17-RES-INTAKE.

> Batch 11 (2026-12-20, +32 Einträge): 8 Einzel-Zugänge des Owners (Senari
> Tide17, Zangeki Tofu, ChronoRush, MELON OPS, Soul Claw, Second Melbourne,
> SLOP Heaven, Panzer Drift Girls — Parkour with Guns bereits vorhanden) plus
> 24 aus dem NeonGameWall-Abgleich (`/new`, Stand 2026-12-27; 18 der 42
> waren bereits im Bestand). Beschreibungen aus den jeweiligen
> Spiele-/Katalogseiten übersetzt (DE/EN). Details:
> WP-2026-12-20-RES-INTAKE-5-batch-11.

> Batch 12 (2026-12-20, +40 Einträge): 8 Einzel-Zugänge (Singularity Quay,
> Botellita de Arena, The OASIS, Another Orb, Cloud Lab, Speedflipple,
> RA2WEB, ClothLab 3D) plus 32 von 34 Spielen des TapTap-Play-Creators
> zkyo (11 Open-Games + 21 Katalog-Spiele, CN-Beschreibungen übersetzt;
> übersprungen: Tidebound und 黑潮决斗 — Name-Kollisionen mit
> „Tidebound: Sunshard Isles" und „Blacktide"). Spiel-URLs:
> `play.taptap.com/g/{slug|u-id}`, Katalog `play.taptap.com/games/index.json`.
> Details: WP-2026-12-20-RES-INTAKE-6-batch-12.

> Batch 13 (2026-12-20, +18 Einträge): Reziprozitäts-Abgleich mit
> trungpro5398 (awesome-room-link-web-games). 18 Titel aus deren Liste +
> „Died Here: The Shifting Hall" aus Issue #1 übernommen (u. a. Skribbl,
> Gartic Phone, TETR.IO, HaxBall, Kleki, Infinite Craft, Slow Roads,
> Song Maker — etablierte Browser-Klassiker, daher ohne Modell-Angabe;
> übersprungen: PolyTrack, HexGL, Townscaper-Web-Demo — verifizierbare
> Original-URL nicht auffindbar). Gegenrichtung: 26 unserer Spiele als
> Vorschlag per PR (Issues im Gegenpartei-Repo deaktiviert) + Site-Hinweis.
> Details: WP-2026-12-20-RES-INTAKE-7-batch-13-trungpro5398.

> Batch 14 (2026-12-22, +10 Einträge): Abgleich der Owner-Liste
> `NEUESPIELE.txt` (12 Kandidaten). 10 übernommen: Virtua.City (3D-Städte,
> San Francisco/Montréal/Casablanca/Kyoto), OUTER SHORE (OpenGame, akua),
> Crystal Mountain (Levi Ski Lines), GNAR (wheeler.build), Plant Transport &
> Photosynthesis (Techartist, 3D-Bio-Lektionen), Blind Crest (zavrenn,
> Ski-Rennen), Ski Simulator (djcows), THEOGONY (RTS, Planet Hauvelo),
> Primordia (zicore, RTS), Ride a bike through New York (Anmol Tukrel,
> Claude Opus 5.6). Übersprungen: Remigrations-Sports (Owner-Entscheid:
> politisches Satirespiel, keine Aufnahme) und der Pixelart-3D-Workshop
> (URL in der Liste abgeschnitten, vollständige Domain nicht auffindbar).
> 10/10 Covern (5 og-Images + 5 Chromium-Screenshots). Details:
> WP-2026-12-22-RES-INTAKE-8-batch-14-neuespiele-liste.

> Batch 15 (2026-12-24, +12 Einträge): Abgleich der neuen Owner-Liste
> `NEUESPIELE.txt` (15 eindeutige URLs). 12 übernommen: INSTAR
> (SamG-Coder, RTS unter Insekten, Rust/WebGPU), 雾隐山门 · 苍梧卷
> (歸藏, 仙侠-Aktions-Roguelike, GPT Astra 6.3), The Sea That Swims
> (Hayden Bleasel, GPT Astra 6.3), Neon Street (Techartist, three.js),
> Roadster Stunt Arena (Aymeric Rabot, Tesla-Arcade-Browserversion),
> OVERDEEP (Maximilian Haskell, Claude Opus 5.6, FPS), T-DAY
> (Blueprint Bin, Schlüpfling über den Strand), Sanatorium
> (Chiro Visuals, Ego-Shooter), Spell Slingers (nateliason, Spawn),
> Christmas Shopping (eddietree, Miniatur-Weihnachtsdorf), The Chime
> Club (Paarangat, Claude Opus 5.6), Powerwash Game (adihaya, 35 Szenen).
> Übersprungen: Blind Crest + Hakawy al-Hara (bereits im Bestand;
> Blind Crest um Modell GPT Astra 6.3 ergänzt) und Hy World 3 (3D-
> Generierungsplattform, kein Spiel). 11/12 Covern (9 og-Images +
> 2 Chromium-Screenshots; Bodycam: TLS-Fehler in curl/Chrome, ohne
> Cover). Details: WP-2026-12-24-RES-INTAKE-9-batch-15-neuespiele.
>
> Bereinigung (2026-12-24, 577 → 574): drei tote Einträge entfernt —
> Sandspiel (Namecheap-Parking-Seite), The Garage
> (rick-and-morty-game-ten.vercel.app, `DEPLOYMENT_DISABLED`/402) und
> Cloudburst (tactile.earth: TLS-Handshake schlägt fehl, Seite nicht
> erreichbar) inkl. ihrer Cover. Dazu Owner-Cover übernommen:
> `sanatorium.png` → `bodycam.png` (Sanatorium) und sechs ausgetauschte
> Cover (ashen-bell-iii, kleki, panzer-drift-girls-vs-zombies,
> slop-heaven-ascension, treeline-downhill, vesper). Danach 574/574
> Spiele/Bilder, 0 verwaiste. Details:
> WP-2026-12-24-RES-MAINT-tote-spiele-entfernen-covers.

> Batch 16 (2026-12-25, +14 Einträge): GitHub-Issue #2 (Sundial Strait,
> Lz020316, Puzzle mit 18 Karten + Daily) übernommen, im Issue beantwortet
> und geschlossen. Dazu 13 von 14 Einträgen der neuen Owner-Liste
> `NEUESPIELE.txt`: Opus 5.6 Motion Studio (m4lkxx), Maré Zero
> (Roque Ribeiro, Opus 5.6), Éclipse (Alex, three.js), Big Soccer
> (Holidays-Beta), Tidetown (Chiro Visuals, Opus 5.6), 55男 (Sam
> Aoteman), Ripple — A living pond, Life Cycle of a Star (Techartist),
> Big Butt Skateboarding (vkhrystych, three.js), Storm Meadow
> (Gaussian Splat Lite, William Liu), Sanki ’90, Otherwake
> (SamG-Coder, Rust/WebGPU) und Ligne Morte Arcade (GPT Astra 6.3,
> WebGPU). Übersprungen: OSIRIS (Duplikat, bereits `osiris`).
> 14/14 Covern (9 og-Images + 5 Screenshots). Details:
> WP-2026-12-25-RES-INTAKE-10-batch-16-issues-neuespiele.

> Batch 17 (2026-12-25, +6 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (6 Kandidaten, alle neu, keine Duplikate;
> GitHub-Issues: 0 offen). Übernommen: Through the Slits
> (Skillbay-Demo, first-person Ritterkampf, three.js, Motion
> Capture), RaySynapse (georgevibing, C++-Renderer für
> Echtzeit-3D, Tech-Demo), Ruhrside Camper (Felix Rieseberg,
> Claude Opus 5.6, Van-Camping in Echtzeit), Hold My Hand:
> Chaos Run (Michael Colson, GPT Astra 6.3, Paris-Run),
> YC Building in 1900 (@mernit, GPT Astra 6.3, 3D-Durchfahrt)
> und Basílica de la Sagrada Família (OpenSpires, 3D-Tour).
> 6/6 Covern (2 og-Images + 4 Screenshots; Ruhrside nur mit
> GPU-Warnungsdialog im Headless-Chromium). Details:
> WP-2026-12-25-RES-INTAKE-11-batch-17-neuespiele-2.

> Batch 18 (2026-12-25, +79 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (23 Einträge, 0 offene Issues). 16 direkte
> Zugänge übernommen (Police Chase, 1300Rally, Yum Cha Rumble,
> The Three Nutsketeers, Christmas Planets, Our Galaxy,
> Night Pines, Le Canal des Tisserands, Toronto, Oosterbeek.town,
> Skyspine, Gangster City, Downhill, Ride Hyderabad, Jerusalem 3D,
> Corellian Freighter) plus 63 von 69 Spielen der Epyk-Worlds-Liste
> (`/games/all?show=72`, z. B. Afterlight, BLACKOUT DISTRICT,
> Cinderwake, Ember Crown in zwei Modell-Bauten, Faultline, Powder,
> TORDAM, World of Claudecraft). Übersprungen: Koharu Village
> (Duplikat), Formula Racer / INSTAR / Sanatorium / Sanki ’90
> (gleiche URLs), Low Sun ×2 (Name-Kollision mit `low-sun`),
> zwei Claude-Artifacts ohne identifizierbaren Titel (Cloudflare-
> Verifikation), playpenisgame.com (expliziter Name/Inhalt).
> 672/673 Covern (63 Epyk-Vorschau-Bilder + 5 og-Images + 10
> Screenshots; ohne Cover: Police Chase und Nutsketeers).
> Details: WP-2026-12-25-RES-INTAKE-12-batch-18-neuespiele-3.

> Batch 19 (2026-12-26, +8 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (9 Kandidaten). 8 übernommen: Rally (creativedash,
> Claude Opus 5.6, Waldstraße im Regen), OVNL (Matt Timmermans, live-3D
> des niederländischen ÖPNV), OpenCities (william-wei-zhu, 100 % Open
> Source, GitHub-Repo verifiziert), Night Service (MaxMusing,
> Zombie-Shooter Toronto), Uptown & Straight Up (Ranju and Alps,
> Roadster über Manhattan), Highwater (Astra Studio, Tal zu Fuß/Bahn/
> Luft), Žuta Smena · Belgrade Taxi (yippee/patch.gg, JSON-LD) und
> Sparrow Palace (ItsMeTazzDev, Opus 5.6). Übersprungen: Ski Simulator
> (Duplikat, `ski-simulator`). 7/8 Covern (6 og-Images + 1 Screenshot
> Titelbildschirm; ohne Cover: Rally — WebGL im Headless-Browser nicht
> rendernbar, Cover wird manuell nachgereicht). Details:
> WP-2026-12-26-RES-INTAKE-13-batch-19-neuespiele-4.

> Batch 20 (2026-12-26, +4 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (5 Kandidaten). 4 übernommen: Gouttière (freudix.games,
> Katze in ganz New York), The Tsunami (ZazaG Dev, Claude Code + Opus 5.6,
> 3,5-minütige Tsunami-Simulation), Mini Schiphol (antonhein, Live-Flüge
> Amsterdam Schiphol in Miniatur) und Megacity (FxLegi57679, Opus 5.6,
> Privatdetektiv in einer Riesenstadt mit sechs Ebenen übereinander). Übersprungen: `virtua.city/`
> (gleiche Website wie der vorhandene Eintrag `virtua-city`, nur
> Startseite statt San-Francisco-Ansicht). 4/4 Covern (og-Images).
> Details: WP-2026-12-26-RES-INTAKE-14-batch-20-neuespiele-5.

> Batch 21 (2026-12-26, +8 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (15 Einträge, 5 bereits in Batch 19/20). 8
> übernommen: Breakline (jankrom123, GPT Astra 6.3, 5v5-Speedball,
> WebGPU/WASM), Mud Wheels (4x4 durch den Wald von Alder Ridge),
> 3700 (gteixeiraa20, Claude Opus 5.6, São João da Madeira in 3D),
> Million Jump (Geoffrey Huntley, schwimmende Skate-Challenge,
> bis zu 8 Skater), Breakwater — Intercept (N1coGuevara, F-16 gegen
> MiG-29), Solo Soul (Synthetic_Copy, Flug durch endlose Stadt),
> Satranç Masası (Muhammed Emin Akalan, 3D-Schach) und Spirefall
> (aliscodes, Downhill-Bike). Übersprungen: `elory.ai` (nur
> Warteliste, kein Spiel) und `madebymodel.com/projects/ruhrside`
> (Showcase-Galerie für dasselbe Projekt wie `ruhrside-camper`).
> 7/8 Covern (6 og-Images + 1 Screenshot; ohne Cover:
> breakline-speedball — WebGPU im Headless-Browser nicht rendernbar,
> wie bei Rally). Details:
> WP-2026-12-26-RES-INTAKE-15-batch-21-neuespiele-6.

> Batch 22 (2026-12-26, +30 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (34 Kandidaten: 12 Einzel-Einträge + 22er-Liste
> „3D cities"). 30 übernommen: Ride Manchester (Opus 5.6), Marine
> Drive (parthgit0), U-Bahn Wien, Guntramsdorf (apptor_at), Furka
> (alexmichael, Porsche 930), Kayıtta (Buraclaude, Bodycam-FPS),
> VibeX World (StevenDarlow, Opus, 5 Epochen), Bengaluru Metro in 3D
> (prabhat_pgp), Normandy (dad_was_here, Opus 5.6, 64 Spieler),
> Emerald City (a8hi_b, Astra 6.3, Seattle), Tel Aviv Alive
> (TamirSPIRITT), Chicago Live (Sup_rith), ScanCities (hart_igann),
> Fly Around SG, Singapore in 3D (chazrt), Tashkent Drive,
> Toronto Explorer, Zaragoza en bici, Lisboa Walk, Bike Lisbon,
> Isometric Shenzhen, New York · Clay Map, Bike Yangon,
> Dubai in Code, Absheron 1:1, World Night Ride, Rothenburg —
> Christmas Night (Bro7388, Plönlein), Rushmap, Metromover live 3D
> (metromonitor.io), PlaceIn3D und Vancouver Trails (zhiyaowen999,
> URL in der Liste abgeschnitten, per GitHub-API rekonstruiert).
> Übersprungen: anonymes Claude-Artifact (kein Titel) und
> Duplikate `danluu.com/game/vancouver` (`off-the-page`),
> `bikearoundnyc.com` → `bikenyc.netlify.app` (`bike-nyc`),
> `ovnl.matttimmermans.com` → `ovnl.app` (`ovnl`), sowie
> `isolatedpc.fun` (ISOLATED nur Warteliste/Concept Art, keine
> spielbare Demo). 30/30 Covern (21 og-Images + 9 Screenshots).
> Details: WP-2026-12-26-RES-INTAKE-16-batch-22-neuespiele-7.

> Batch 23 (2026-12-26, +9 Einträge): Abgleich der 10 neuen Kandidaten in
> `NEUESPIELE.txt` (die ersten 34 Einträge waren bereits Batch 22).
> 9 übernommen: Super Dario (ChetasLua, 3D-Fan-Plattformer, Code-Link),
> Bếp Biển — Pickleball in Đà Nẵng (midego1, 3 Plätze), Tiny Seattle
> (Jeka, Opus 5.6, Adlerflug/Scooter-Rennen), Starry Nightrider
> (ebbyamir, Astra 6.3 + Fable 5.2, Van-Gogh-Reiten), Duke, on foot
> (augiebarr, Opus 5.6, WebGPU-Campus), Mars Roadster (elonpunkmars,
> Astra 6.3, Red Planet Grand Prix), Changthang (Fahren im Tibet-
> Hochebene, three.js, Autor unbekannt), Armata (ArmataGame,
> Combined-Arms-Wargame, auch „Play on web"), Mars (VoidSanctionG,
> ruhiges Sci-Fi auf dem echten Mars). Übersprungen: Alpenglow
> (macOS-Only, `.dmg`/Apple Silicon, kein Browser-Spiel). 9/9 Covern
> (5 og-Images + 4 Screenshots, Pickleball/Mars Roadster erst nach
> realem Warten per CDP geladen). Deploy f8cf1ca7 (zweiter Deploy
> nötig: 2 Covern zunächst 404), live geprüft (733 Spiele, alle
> 9 Covern 200). Details:
> WP-2026-12-26-RES-INTAKE-17-batch-23-neuespiele-8.

> Batch 24 (2026-12-27, +21 Einträge): Abgleich der neuen
> `NEUESPIELE.txt` (25 Einträge). 21 übernommen: Fast & Serious
> (vivek_naskar, 7 Stuntjobs), RoqueCraft (RoqueOS, Voxel-Sandbox,
> Multiplayer), Etna on skis (0xnickonchain, Opus 5.6, Lava-Spur),
> Black Salt (ektelligence, Opus 5.6, Wüsten-Konvoi), Fall Line
> (neogaru, Astra 6.3, 2,4 km Longboard, WebGPU; ID
> `fall-line-longboard`, da `fall-line` belegt), Sweet Roam
> (heyproject7, Seoul spazieren/U-Bahn), Chess (dandotdev_, Astra 6.3,
> 3D-Schachkammer), CLIMB (jakey, Opus 5.6, El Capitan Free Solo),
> fly.pieter.com 2.0 (levelsio, Astra 6.3, MMO-Flugsimulator),
> Les Glaneuses (nishiibe, Milles Ährenleserinnen), The Living Room
> (premwomp, Opus 5.6, Zerstörungs-Sandbox), CRACKDOWN 020
> (Amsterdam-Zombieshooter, Autor unbekannt), Procedural Planet,
> High Speed Pursuit und Ninja Assassin: Veil of Ash (GameFoundry,
> HHoudini/Outrunner/TheAssassin), Cape Town Explorer (RoelofLoots),
> City Limit (diegoprozzi, echtes Austin), Metal Guy (zeldariomon,
> Panzeranzug über Flussstadt), Minefield (ZazaG Dev, hyperreal
> Minesweeper), Sunset Run (Malik Grant, Story + Küste) und
> RUSTBOUND (Dead Horse Pass, Wüste + Rennen). Übersprungen:
> Duplikate `ssoul.studio/solo` (`solo-soul`) und `furka`, NHX
> (nur Android/Windows/Mac, kein Browser-Spiel) und `dp.eray.top`
> (Deep Space, Seite aus dieser Umgebung nicht erreichbar/verifizierbar,
> TLS-Fehler). 21/21 Covern (13 og-Images + 8 Screenshots, Crackdown,
> Living Room und Metal Guy erst nach realem Warten per CDP). Deploy
> 47a28651, live geprüft (754 Spiele, alle 21 Covern 200). Details:
> WP-2026-12-27-RES-INTAKE-18-batch-24-neuespiele-9.

> Batch 25 (2026-12-27, 754 → 1178): NEUESPIELE.txt (49 URLs, 7 Duplikate)
> → 42 direkte Zugänge (NYC Overworld, Isometric NYC, Rapperswil in 3D,
> Descenso, BLADE LAB, Next Stop Lah!, City Estate, VYRO, São Paulo Rush
> Hour, Pacific 126, AXC Fight Night, Murcia Open World, Spider-Man
> City Swing Istanbul, Little Zürich, Formula Slime, Sora Drift, Yuanmingyuan,
> Cañonball, Ride Around Singapore, Orbiseum, Wooster, Bangkok in 3D,
> Cairo rebuilt, Wirtualny Plac Zamkowy, Ishibashi, Riftward, High Pass,
> Warsaw Taxi Driver, ARRAKEEN, DUST, Schöppingen, Kıran Kırana,
> Wrong Way Chicken, airports3d, Bluff City, Martı Gözüyle İstanbul,
> Jeep Pass, THE SILENT WARD, STILLWILD, GARÚA u. a.) plus 382 aus der
> vollständigen Astra-Liste (`/items?kind=games`, nur mit Play-URL,
> 31 X-only-Einträge ausgeschlossen, 1 YouTube-Trailer ausgenommen).
> 412/424 Covern (381 Astra-Thumbnails + 27 og-Images + 4 Screenshots);
> ohne Cover: 12 (u. a. starline, the-far-eye, pacific-126). Deploy
> be80d7a9, live geprüft (1178 Spiele). Details:
> WP-2026-12-27-RES-INTAKE-19-batch-25-neuespiele-10.

> Batch 26 (2026-12-28, 1178 → 1183): Abgleich mit
> <https://nogamestudio.xyz/#games> (NoGame Studio, @defileo) — kein
> Spieleportal, sondern Verzeichnis von 300 Open-Source-Repos zum
> Spielebau (Engines, Tools, KI-Agenten-Skills); 22 kuratierte
> Referenzspiele in der `#games`-Wand, alle nur mit GitHub-Repo-URL.
> Übernommen wurden die fünf verifiziert browser-spielbaren Titel:
> 2048 (Gabriele Cirulli), You're the OS! (plbrault, Emscripten-Canvas),
> HexGL (BKcore), Sandspiel (Max Bittker, Wiederaufnahme — die Domain
> war bei der Bereinigung am 2026-12-24 noch eine Parkseite, jetzt
> wieder live) und Folio 2025 (Bruno Simon, fahrbare 3D-Welt).
> Übersprungen: alle Desktop-/Download-only-Titel der Kategorie
> `games` (Mindustry, Veloren, Unciv, OpenTTD u. a.), Engines/Tools
> (Godot, three.js, LittleJS …), shapez.io (Steam-Redirect),
> Geographical Adventures (itch.io per curl 403, nicht verifizierbar).
> Die Plattform selbst steht jetzt in der Footer-Sektion „Ähnliche
> Sammlungen" (index.html + i18n de/en). 5/5 Covern (3 NoGame-Bilder
> + 2048-og:image + GitHub-Vorschau für You're the OS!, da der
> Headless-Screenshot nur den Ladebildschirm zeigte). Deploy
> 7de1776f → 400b89eb (2. Deploy nötig, Cover 404), live geprüft
> (1183 Spiele, alle 5 Covern 200). Details:
> WP-2026-12-28-RES-INTAKE-20-batch-26-nogamestudio.

> Batch 27 (2026-12-28, 1183 → 1196): Abgleich der neuen `NEUESPIELE.txt`
> (17 URLs). 13 übernommen: SimAtlas (adamcssi, 3D-Städte, Besuchs-Routen),
> Boris Bikes (Terminum AI, 407 echte London-Docks), Yatra: Kathmandu
> (Bullet durch echte Straßen), Desk Battle (AmirMushich, 6v6 auf dem
> eigenen Schreibtisch per Video), Cold Bore (alexmichael, Sniper/AC-130/
> U-Boot), Mud Rush (arxneo14, GPT Astra 6.3, Schlamm-Rennen), Ravine
> (konstipaulus, GPT Astra 6.3, WebGPU + Rust/WASM), MarsGPS (3D-Mars mit
> Routenführung), Tape Up! (seanmombo, Maßband-Arcade, Code-Link),
> RSI Tank Battle 3D (sprocsw, Tabletop-Duell), Fjord City (MrAndy,
> Claude Opus 5.6, Oslo-FPS), Real Tenjin Walk (korodesign, PLATEAU,
> Tenjin/Fukuoka) und Tidecrest (ektelligence, Claude Opus 5.6,
> Downhill-Radrennen). Übersprungen: `woodxbt.xyz` (nur Post-Link-Hub
> mit Repos/Prompts, keine spielbare Ziel-URL), Duplikate
> `bikearoundnyc.com` (`bike-nyc`, Weiterleitung auf `bikenyc.netlify.app`)
> und `siapkerjadong.com/muterinjakarta/` (`muterin-jakarta`), sowie
> `playfloppy.vercel.app` (Retro-Portal, kein KI-Spiel — eigenes
> Workpaper `WP-2026-12-28-RES-INTAKE-21-retro-playfloppy.md`).
> 11/13 Covern (alle og:images; ohne Cover: SimAtlas und Real Tenjin Walk,
> keine og:image, kein Headless-Browser verfügbar). Deploy e2737698,
> live geprüft (1196 Spiele, alle 11 Covern 200). Details:
> WP-2026-12-28-RES-INTAKE-21-batch-27-neuespiele-11.

> Batch 28 (2026-12-29, 1196 → 1209): Abgleich der neuen `NEUESPIELE.txt`
> (14 URLs, 0 Duplikate per normalisierter URL). 13 übernommen: Kite City
> (Piers Cowburn, Wolkenstadt zeichnen), Sprue (Tabletop für Miniaturen,
> itch.io), Tour de Potsdam (Smarttrainer/Keyboard, 3D-Welt), CC's Railroad
> (aydincan, Eisenbahngesellschaft ab 1830), Explore Siem Reap (Angkor Wat
> in Originalmaßstab), Claymation (fournarin, Stop-Motion-Kit für three.js,
> Code-Link), Alleycat NYC (andrewmichael, Mehrspieler-Radrennen, bis zu 8
> Spieler), Gelsenkirchen-Buer (Kiview, GPT Astra 6.3, 36 km² Stadtatlas),
> Harajuku Route (kolife01, GPT Astra 6.3, 3D-Wegbeschreibung),
> AERIS (bardia_safari, Flugsimulator), Txingudi Bay (Iñigo Garcia
> Olaizola, als Wildtier), Salzburg 1582 (DavidRPrasser, historische
> 3D-Karte) und Mostly Flat (kiyeonjeon, Auto an der Küste). Übersprungen:
> `zutasmena.com` (gleiche Landing-Page für das vorhandene `zuta-smena`,
> Patch.gg). Modelle nur, wo belegt (Buer + Harajuku Route: GPT Astra 6.3;
> Claymation ausdrücklich ohne KI). 12/13 Covern (og:images; Sprue-GIF
> per sharp in PNG umgewandelt; Alleycat aus `/menu/ride-1600.webp`; ohne
> Cover: Kite City — keine og:image). Deploy 5913ec4e, live geprüft (1209
> Spiele, alle 12 Covern 200). Details:
> WP-2026-12-29-RES-INTAKE-22-batch-28-neuespiele-12.
>
> Batch 29 (2026-12-29, 1209 → 1227): Abgleich der neuen `NEUESPIELE.txt`
> (24 Einträge). 18 übernommen: Spider Simulator (Open Web Arcade, Küche),
> WHOLEHOG (AIVideoGaming, Claude Code, Kämpfe bis 72 h), urbn3d (prabhat-gp,
> 8 indische Städte, Code-Link), Alhambra (David Lázaro, Adlerflug),
> Akcja Zima: Warszawa (egekorkmaaz, Schneepflug), Slop New York (mrdoob,
> Claude Code, WebGPU, Code-Link), Запоріжжя (vltansky, 2015–2016, Code-Link),
> Spoorboek (SossieNL, 3D-Bahnwelt), Fortress (B-17, 11 Einsätze 1943–1945),
> Drive (colooooors, Schnee/Jazz), Project Backdoor (1986-Haus, Horror),
> Travelers (freudix.games, Zeitreise), Asshole Magpie (Melbourne-CBD, Claude),
> QUICKSLOPE (zachpogrob, Snowboard + Scharfschützen), MOON RALLY (Komew,
> Mond-Rallye), A Day in Tang Chang'an (KeWai386772, Astra 6.3 + Opus 5.6),
> Bread and Bolts (Dmytro Krasun, römische Karawane) und One Bowl
> (Todd Goldberg, Ramen). Übersprungen: Claude-Artifact (Cloudflare, kein
> Titel), woodxbt.xyz (TLS-Fehler, schon Batch 27 als Hub übersprungen),
> karta.opensverige.se (kein Spiel, Verzeichnis schwedischer AI-Organisationen),
> Mud Wheels (Duplikat, gleiche URL) und Kudowa-Zdrój `/en` (gleiches Spiel
> wie `kudowa-zdroj-144-km2-of-my-home`, nur `?lang=en` statt `/en`) sowie
> simoelation.at (TLS-Handshake schlägt fehl, nicht verifizierbar). 17/18
> Covern (14 og:images + 3 Screenshots; ohne Cover: Slop New York — WebGPU
> im Headless-Browser nicht zu Ende ladbar). Deploy f8c1b937, live geprüft
> (1227 Spiele, alle 17 Covern 200). Details:
> WP-2026-12-29-RES-INTAKE-23-batch-29-neuespiele-13.
>
> Owner-Screenshots + Bereinigung (2026-12-30, 1227 → 1226): fünf vom Owner
> gelieferte Screenshots übernommen — `simatlas.png` (Menü, Eiffelturm),
> `real-tenjin-walk.png` (Ladeschirm; Headless-Browser zeigt ebenfalls nur
> den Ladeschirm, kein besseres Bild beschaffbar), `kite-city.png`
> (aus `typo-toys.png` umbenannt, ID-Konvention; Kite City war bisher ohne
> Cover), `slop-newyork.png` (Taxi-Fahrt durch Manhattan; WebGPU-Problem
> aus Batch 29 damit erledigt) und `turbo-kart-rally.png` (Titelbildschirm,
> ersetzt das alte `turbo-kart-rally.jpg` mit Ladebildschirm). `starline`
> entfernt: Startseite und MP4-Trailer antworten mit HTTP 503
> „Usage exceeded" (Netlify) — Eintrag war nur ein 96-s-Trailer ohne Cover
> (Präzedenz Bereinigung 24.12.). Deploy f7bae1d5, live geprüft (1226,
> alle 5 Covern 200). Details:
> WP-2026-12-30-RES-MAINT-owner-screenshots-starline.
>
> Batch 30 (2026-12-30, 1226 → 1238): Abgleich der neuen `NEUESPIELE.txt`
> (14 Einträge) + GitHub-Issues geprüft (0 offen, nur #1/#2 geschlossen und
> bereits übernommen). 12 übernommen: Glutmark (FxLegi57679, RTS, Screenshot),
> Project Warbird (WW2-Flugsimulator), Thailand in 3D (pk-code-pk, Test-URL
> `/wa` war 404 — Root-URL „All of Thailand in 3D" genommen, eigener
> Eintrag statt `bangkok-in-3d`), Little Acre (Rasenmäher auf winzigem
> Planeten), Leuven 1494 (Zenjoy, Markttag 1494, saubere URL statt
> Parameter-URL aus der Liste), Oops, Cops! (Vikas Pawar), Kolkata, an
> open city (gelbes Taxi), Vuela Santander (Root-URL; `/aa` war 404),
> YC Demolition Day (Hero-Shooter, 20th Street SF), Tramvies antics de
> Barcelona (FerroSim, Tram-Simulator, 3 Min. gratis), Crystal Dunes
> (mhmazur, Dreamfield-Welt) und Synth City: Liverpool (Rennen auf echten
> Straßen). Modelle bei allen 12 leer (nicht belegt). Übersprungen: traini.ac
> (kein Spiel, Live-Bahnkarte) und bcn-drift.pages.dev (passwortgeschützte
> private Testversion, HTTP 401). 11/12 Covern (10 og:images + 1 Screenshot;
> ohne Cover: Little Acre — Headless-Browser zeigt nur Ladeschirm). Deploy
> fc14b1e9, live geprüft (1238, alle 11 Covern 200). Details:
> WP-2026-12-30-RES-INTAKE-24-batch-30-neuespiele-14.
>
> Batch 31 (2026-12-30, 1238 → 1245): Abgleich der neuen `NEUESPIELE.txt`
> (8 Einträge). 7 übernommen: Down the Wall (anstapnever, Opus 5.6,
> Downhill-Bike ohne Engine, Seite „Brick by Brick"), Sofia City
> (Alex Antonov, GTA-artige Open World, Opus 5.6 + Astra 6.3), RAPIDS ·
> Gorge Run (div8k, 3D-Wildwasser-Rafting), Serdika — Sofia Metro
> (heyroussev, Astra 6.3), Keep Filming (ItsMeTazzDev, Opus 5.6, Handy
> aus dem Zugfenster), The World Above (Haoming9527, ChatGPT, Orbitalstadt,
> mit Video) und TOME (Opus 5.6, Oma mit Reispaddel/Nadel/Faden in Tenjin).
> Übersprungen: 1300rally (exakte URL-Duplikat `1300rally`, nur
> Versions-Update 1.5). 6/7 Covern (3 og:images + 3 Screenshots; ohne
> Cover: Serdika — Headless-Browser zeigt nur den Ladeschirm). Deploy
> b24c7525, live geprüft (1245, alle 6 Covern 200; zwei Covern zunächst
> 404, nach Ausbreitung 200). Details:
> WP-2026-12-30-RES-INTAKE-25-batch-31-neuespiele-15.
>
> Batch 32 (2026-12-30, 1245 → 1260): Abgleich der neuen `NEUESPIELE.txt`
> (16 Einträge). 15 übernommen: Silent Warfare (Sniper-Duell 1v1/3v3),
> Spokane in Time (sechs Epochen am Spokane River), Volta (jcllobet, ganze
> Barcelona, Code-Link), Ixelles, 1750 (jamonod), OVzicht (live-ÖPNV
> Niederlande, eigenes Projekt, kein Duplikat von `ovnl`), 余晖·坠潮
> (Rain, Tsunami-Observatorium), Chess Roulette (Diesol, GPT Astra 6.3,
> Blender), Blade Runner: Legacy (Stadt bei Nacht, Beta v0.8), FPV Simulator
> (JimmyJiang34), Roji Neko (Katze in japanischer Gasse), Nairobi Expressway
> (craigxck, GPT Astra 6.3, Peugeot 504), Aradaw (Kidus Yohannes, offene
> Welt Addis Abeba), Piksel İstanbul (Cemil Altuğ Tola), Paris Sling
> (Hoverboard an der Seine, Claude Opus 5.6) und Alpine Viper (F-16 über den
> Berner Alpen, Multiplayer-Dogfights). Übersprungen: `shahed`
> (nur Zugangsanfrage per E-Mail, kein Spielinhalt verifizierbar). 11/15
> Covern (alle og:images; ohne Cover: Silent Warfare, FPV Simulator,
> Piksel İstanbul, Paris Sling — keine og:image, kein Headless-Browser).
> Deploy 64ed978e, live geprüft (1260, alle 11 Covern 200). Details:
> WP-2026-12-30-RES-INTAKE-26-batch-32-neuespiele-16.

> Batch 33 (2026-12-30, 1260 → 1277): Abgleich der neuen `NEUESPIELE.txt`
> (18 neue Kandidaten ab Zeile 94, die ersten 16 waren Batch 32). 17
> übernommen: Desert of Doors (Dreamfield, Steinbögen + Treppe zum Mond),
> Almaty 3D (tokkozhin, Code-Link), RUNLINE: New York (ndev_99, Claude
> Opus 5.6, Three.js), Jet Stream 3000 (Anti-Gravitations-Rennen),
> Angkor 1296 (3D-Rekonstruktion), Hominin Atlas (acht Schädel in 3D),
> Six Stars (GTA-VI-Funde auf 3D-Karte von Leonida), 3 Minutes to 2027
> (lateascent, Claude Opus 5.6, 420 Fenster), SaraGP (makziga, Sarajevo 1:1),
> HakoniwaCity (takafumina, Städte in 3D per Ortsname), Cracow3D, Street by
> Street (RTS/FPS-Alpha), Snow Tit Huddle (wobsobby, Fan-Spin-off von
> Woodcock Crossing), Gözlemeci Teyze (Eminönü), The Last Dumpling
> (Techartist), Level Minus Two (thenuridev, Claude Opus 5.6, 36 Agenten)
> und Call of Roque (RoqueOS, Claude Opus 5.6, Mehrspieler-FPS).
> Übersprungen: `armata.game` (exakte URL-Duplikat `armata`). 15/17 Covern
> (9 og:images + 6 Screenshots; ohne Cover: HakoniwaCity — itch.io per
> curl und Headless-Cloudflare-Verifikation, Level Minus Two — Headless
> zeigt nur den Ladeschirm). Deploy 28f57eb5, live geprüft (1277, alle
> 15 Covern 200). Details:
> WP-2026-12-30-RES-INTAKE-27-batch-33-neuespiele-18.

> Owner-Cover (2026-12-31, Bestand unverändert 1277): 12 vom Owner
> gelieferte Screenshots übernommen — `serdika-metro`, `silent-warfare`,
> `fpv-simulator`, `paris-sling`, `piksel-istanbul`, `hakoniwa-city`,
> `little-acre-orbit`, `jeep-pass`, `silent-ward`, `kran-kirana`,
> `schoeppingen` und `dust` (alle bisher ohne Cover). Zuordnung nach
> Bildinhalt: `image7.png` (in der Owner-Liste fehlte) ist Little
> Acre, `image8.png` ist der Bergpass im Schnee (Jeep Pass) und
> `image9.png` zeigt THE SILENT WARD, nicht Jeep Pass. Deploy
> 7ccde911, live geprüft (alle 12 Covern 200). Details:
> WP-2026-12-31-RES-MAINT-owner-covers-12.

> Batch 34 (2026-12-31, 1277 → 1280): Abgleich der neuen `NEUESPIELE.txt`
> (4 Einträge). 3 übernommen: Slideburn (Airsoft-/Speedsoft-FPS auf
> eigener Engine, 10 Karten/15 Modi/12 Waffen, Desktop), Shibuya
> Graffiti (3D-Shibuya, Spraydose, Picogame) und ShatterHog
> (Jeremybtc, Claude Opus 5.6, 3D-Angry-Birds, 52 Level). Übersprungen:
> photoreal.ad.ms — kein Browser-Spiel, sondern kostenpflichtiges
> Unity-Toolkit ($19, Unity 6.3+/HDRP Desktop). 3/3 Covern (alle
> vom Owner gelieferten Screenshots, Bildinhalt geprüft). Deploy
> dc1d23ca, live geprüft (1280, alle 3 Covern 200). Details:
> WP-2026-12-31-RES-INTAKE-28-batch-34-neuespiele-19.
>
> Batch 35 (2026-12-31, 1280 → 1288): Abgleich der neuen `NEUESPIELE.txt`
> (11 Kandidaten). 8 übernommen: Theater of Operations
> (theaterofops, 50v50-WWII-Shooter, Three.js/GLSL), Storm the Castle
> (crispyhermit, Spawn, 20v20-Belagerungen), Shooting Range (alexeyw,
> 9-mm-Trainer, Code-Link), Shiokaze (Sommerdemo, japanische Stimmen),
> Roam3D · London (ganze Stadt zu Fuß/Auto/Luft), HANDLOAD (ikasumi,
> Sniper mit eigener Munitionsmischung, Gyroskop), Worldkit (pcomans,
> Open-Source-Toolkit + San-Francisco-Demo, Code-Link) und
> „Nepal, from the bottom up" (Biplow Ghimire, Claude Opus,
> Free-Roam bis zum Everest). Übersprungen: Toronto (exakte
> URL-Duplikat `toronto-simulator`), `dan.dev/chess/` (308-Umleitung
> auf dasselbe Spiel wie `chess-new` — dessen URL auf die kanonische
> Adresse korrigiert) und Ice Slam (nur Steam/PC, kein Browser-Spiel).
> 8/8 Covern (5 og:images + 3 Screenshots, Bildinhalt geprüft). Deploy
> d4dd13c2, live geprüft (1288, alle 8 Covern 200). Details:
> WP-2026-12-31-RES-INTAKE-29-batch-35-neuespiele-20.
>
> Batch 36 (2027-01-02, 1288 → 1295): Abgleich der neuen `NEUESPIELE.txt`
> ab Zeile 65 (7 neue Kandidaten, erste 11 = Batch 35). 7 übernommen:
> Augsburg interaktiv (Christian Strohmayr, Claude-Agenten, UNESCO-Welterbe
> in 3D), Atlas of Polish Castles (Entwickler/Modell unbekannt),
> Loupe (benswk, Claude Opus 5.6, itch.io), RAVE34 (kamenev.72,
> Winter-Drift; Listen-URL kobahub.dev/drive war nur eine Showcase-Seite
> zur eigentlichen Spiel-URL rave34.com), Bordeaux en 3D
> (Laura Decroix, 215 Orte), Kaiju Chaos (xikhar, WebGPU-Zerstörung,
> Code-Link) und Falcó & Foc (rrafols, Luftkampf über Katalonien,
> Open Source, Code-Link). Keine Übersprungen. 6/7 Covern (2 Owner-
> Screenshots + 4 og:images, Bildinhalt geprüft; ohne Cover Loupe,
> itch.io Cloudflare). Deploy 98bd6911, live geprüft (1295, alle 6
> Covern 200). Details:
> WP-2027-01-02-RES-INTAKE-30-batch-36-neuespiele-7.
>
> Batch 37 (2027-01-02, 1295 → 1304): Abgleich der neuen `NEUESPIELE.txt`
> (12 Kandidaten). 9 übernommen: Neon Drift 2055 (skirano, Grok,
> Cyberpunk-Rennen), Icarus.2127 (ainthropos, OpenGame, Shooter &
> Survival), Gorilla v 100 Humans (Entwickler unbekannt),
> Pikes Peak (palamudin, Residen3d, WebGPU/WASM, Code-Link),
> City Walk (M00000000net, Giant-Simulator, 268.638 Gebäude),
> Starship Catch (alexmichael, Raketenlandung), Paper City
> (alexmichael, Mini-Spiele), Tampere 2027 (technodromeltd,
> MIT, Code-Link) und NL4D (Sebastiaan Willemsen, digitaler
> Zwilling der Niederlande, MIT). Übersprungen (exakte
> URL-Duplikate): 100menvs1gorilla, highpass, alpine-viper.
> 9/9 Covern (7 Owner-Screenshots + 2 og:images, Bildinhalt
> geprüft; `PikesPeak.png`/`opengame6tg2574jeq.png` in
> ID-Konvention umbenannt). Deploy d9c5ded9, live geprüft
> (1304, alle 9 Covern 200). Details:
> WP-2027-01-02-RES-INTAKE-31-batch-37-neuespiele-12.
>
> Batch 38 (2027-01-02, 1304 → 1316): Abgleich der neuen `NEUESPIELE.txt`
> (13 Kandidaten). 12 übernommen: The Manhattan Project (Grok 5,
> 29.000+ Agenten, Entwickler unbekannt), Quake III Arena Remastered
> (Grok 5), Saigon by Scooter (LeTyson131994), Straits Rush
> (agrimsingh, Code-Link), Open World (Mindblown, Claude Opus 5.6,
> 88 % der Tokens), San Francisco, stacked (dsaltaren), fly.eus
> (Iñigo Garcia Olaizola), Omenfire (Grok 5), Yozakura (Jack Natan),
> Gruby na bramkę, Back Nine Country Club (dwaynexcrawford) und
> Toshi Verse (18 japanische Städte). Übersprungen: cracow3d
> (exakte URL-Duplikat `cracow-3d`). 11/12 Covern (7 Owner-Screenshots
> + 2 og:images + 2 Headless-Screenshots, Bildinhalt geprüft;
> ohne Cover Straits Rush, Headless nur Schwarzbild). Deploy
> 9b899332, live geprüft (1316, alle 11 Covern 200). Details:
> WP-2027-01-02-RES-INTAKE-32-batch-38-neuespiele-13.
>
> Batch 39 (2027-01-02, 1316 → 1327): Abgleich der neuen `NEUESPIELE.txt`
> (18 Erwähnungen). 11 übernommen: Downrush (downrushgame, täglich ein
> neuer Berg), Artillery/SkippyFX (Claude, Angry-Birds-artiges WW2-Duell),
> Nara in miniature (marceloeduardo, 922 LoRA-Kacheln), Qingming Scroll
> (CP_AILab, itch-Cloudflare, nur Listenbeschreibung), KAAN (Lonely Wolf,
> Claude Opus 5.6), 清明上河图 · 入画 (Grok, Hongqiao-Cover), Skyward
> (A320neo, Entwickler unbekannt), Cinderwake ARPG (ID `cinderwake-arpg`,
> Namens-Kollision mit dem Wyrm-Rennen `cinderwake`), Toy Car (jazii,
> Grok), Extreme Paintball und THRUST Los Angeles (Grok). Übersprungen
> (vorhanden): Spider-Man – City Swing, Yuanmingyuan, Loupe, Aradaw,
> Powder, Jet Stream 3000 und Capitol City Game — letzteres ist dasselbe
> Spiel wie `city-limit` (city-limit.vercel.app). 7/11 Covern für die
> Neuen (7 og:images, Bildinhalt geprüft) + Cover für `city-limit`
> (card.jpg) + 5 Owner-Bilder für Bestand: `spider-man-istanbul`,
> `yuanmingyuan-walk`, `high-pass` (neu), `aradaw` und `alpine-viper`
> (jeweils Ersatz der `.jpg`-Cover). Ohne Cover: Qingming Scroll
> (itch-Cloudflare), Skyward, Toy Car, Extreme Paintball (nur
> 128-px-Badge). Deploy e967348d, live geprüft (1327, alle 13
> Covern 200). Details:
> WP-2027-01-02-RES-INTAKE-33-batch-39-neuespiele-15.
>
> Batch 40 (2027-01-02, 1327 → 1354): Abgleich der neuen
> `NEUESPIELE.txt` (33 Top-Einträge, 32 eindeutige URLs). 27 übernommen:
> ミユビシギ (niiya_photo, itch.io), Sommarvik (Freizeitpark 1992),
> Bondi (Bus-Simulator Buenos Aires), Seven Yachts (Claude Opus 5.6,
> Yachten in 3D zerlegen), Terminus (interaktive 3D-Welt), The Second
> Landing (Echtzeit-Strategie), Endless Road (NekDenis, Südalpen),
> Gijón al vuelo (Abraham Menéndez, 3D-Karte), Stadion360 (KHusdal),
> Legends XI (Fußball), Snow Studio (etienne_mineur), Low Orbit
> (anstapnever, Claude Opus 5.6, Glasstraße 420 km über der Erde),
> ぽんぽんねこ (Rhythmus), Bus Race Off-Road (kininarunote34),
> Son Yeniçeri (Muzaffer Atasoy, 9 Abschnitte), The Conductor
> (Kyle Grieder, Claude, Disneyland-Wartezeiten, Code-Link),
> El Trasgu de la Magdalena (Plattformer auf Asturisch), Robotos
> (Pablo Stanley), Palisades Tahoe Ski Simulation, Zokko Cat 3D
> (zokko-dev, Code-Link), Neighborhood Parking (tama1996),
> Pikes Peak Hill Climb (jsmithadvisory, Grok, ID getrennt vom
> vorhandenen `pikes-peak`), もう寝てる (Chidi, myxgaming), Final
> Circle (GPT Astra 6.3, FPS), Noname Soccer (Halil İbrahim Kalkan,
> Code-Link) und 毛刈り日和 (KEIAI, Schafschur). Übersprungen:
> hakawy (exakte URL-Duplikat `street-tales`), blade-runner-legacy
> (307-Umleitung auf Bestand), playiceslam (nur Steam/PC, wie in
> Batch 35), volata (nur Warteliste) und ein Claude-Artifact
> (Cloudflare-Sicherheitsprüfung, kein Titel). 23/27 Covern
> (20 og:images + 3 Headless-Screenshots; ohne Cover: Seven Yachts,
> Terminus, Palisades Tahoe und Zokko Cat — Headless zeigt nur
> Ladeschirme). Live geprüft (1354 Spiele, alle 23 Covern 200).
> Details:
> WP-2027-01-02-RES-INTAKE-34-batch-40-neuespiele-18.

> Batch 41 (2027-01-02, 1354 → 1360): Rest der nach Batch 40
> erneut angewachsenen `NEUESPIELE.txt` (42 Top-Einträge, 41
> eindeutige Spiele; 32 bereits Batch 40, 3 bereits geprüft und
> übersprungen). 6 übernommen: 除夜の跳弾 (Joya/kininarunote34,
> Glocke, 108 Reflexionen), Rimal Nöbeti (Luftbild, Außenposten),
> Minga City (München 1175/1570/1810/heute), The Last Class
> (Claude Opus 5.6, Hubschrauber-Rettung vor Sonnenaufgang),
> Tank Bund (gvrkiran, Zeitrennen Hyderabad) und Railgun Proving
> Ground (5 Elektromagnet-Kanonen am Meer). Modelle nur bei
> The Last Class belegt; Astra-Angabe zu Tank Bund ohne Version
> nicht übernommen. 4/6 Covern (og:images, Bildinhalt geprüft;
> ohne Cover: The Last Class, Tank Bund — keine og:image).
> Deploy 94d529ec, live geprüft (1360 Spiele, alle 4 Covern 200).
> Details:
> WP-2027-01-02-RES-INTAKE-35-batch-41-neuespiele-6.

> Hinweis aus `games.js`: Entwickler, Modelle und Genres der ersten 12 Einträge
> sind aus URLs abgeleitet bzw. geschätzt und sollten geprüft werden.

## Abgeleitete UI-Semantik

- `genre` leer → „Unsortiert" / „Unsorted"; `models` leer → „Unbekannt" /
  „Unknown"; `developer.name` leer → „Unbekannt" / „Unknown".
- UI-Texte über `i18n.js` (`de`/`en`); Standard: `en` im Produktions-Build,
  `de` lokal. `descriptionEn` wird auf der englischen Seite verwendet, sonst
  Fallback auf `description`.
- `added` steuert „Neu"-Badge (< 7 Tage, `isNew`) und Monatsfilter/-sortierung.
- Emoji je Karte aus Genre-Keywords (`emojiFor`, z. B. „puzzle" → 🧩), sonst 🎮.

## Herkunft der Daten (3 Wege)

1. UI-Modal (lokal) → Autosave in `games.js` (Hauptweg); ohne Dev-Server
   `localStorage` → Export → `games.js`
2. GitHub-Issue „Spiel einreichen" → manuelle Übernahme durch Maintainer
3. Manuelle Bearbeitung von `games.js` → danach ggf. „Auf games.js zurücksetzen"
