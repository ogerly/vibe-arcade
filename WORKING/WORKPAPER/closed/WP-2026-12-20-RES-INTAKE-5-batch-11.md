# WP-2026-12-20-RES-INTAKE-5-batch-11 — Batch 11: 9 Einzelspiele + NeonGameWall-Abgleich

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-20
- **Auftrag (User):** 10 Links/Kandidaten + Katalog-Abgleich:
  1. Senari Tide17 „潮の終点" (senari-tide17.aicatchup.chatgpt.site, vibe_walking)
  2. 斬撃豆腐 Zangeki Tofu (zangeki-tofu.kumao.app, Kumao Kaihatsu @Kumao_Kaihatsu)
  3. ChronoRush (chronorush.fr, @ChronoRushFR)
  4. MELON OPS 碎瓜行动 (melon.egoist.dev)
  5. Soul Claw (soulclaw.metalturtle.net)
  6. Second Melbourne (second.melbourne/game)
  7. **neongamewall.com/new**: „check hier mal ab was wir noch nicht haben und übernimm es"
  8. SLOP HEAVEN: ASCENSION (slop-studios.itch.io, SLOP STUDIOS)
  9. Panzer Drift Girls vs Zombies (otakuracer.itch.io, Otakuracer)
  10. Parkour with Guns (spawn.co/@blumsonbros, Blumson Bros / Andrew Blumson)

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (.agent.json + PROJEKT-READ.md, Session) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Batch 10 (458 → 465) geschlossen; Intake-Workflow wie INTAKE-2/4.
- NeonGameWall = kuratierte „front page for browser games", 42 neue Spiele
  (14.–27.12.) mit PLAY-Redirects (`/go/{slug}`) — Abgleich wie webiswild.
- metalturtle ist bereits im Bestand (Mazepong/Lightning Pong) — Soul Claw
  ist ein neues Spiel derselben Domain.

## Recherche — Einzelspiele (Stand 2026-12-20)

1. **Senari Tide17 / 潮の終点** (Senari-shima · MZuisen 17): jap. 1-Person-
   Gunshooter „von der Boot zum Sonnenuntergang-Express", Krokodil-Ströme,
   fliegende Motten; Audio elevenlabs; vibe_walking (X); chatgpt.site.
   Offizielles og-image: trailer-poster.jpg.
2. **斬撃豆腐 / Zangeki Tofu**: „Tofu weicht in 60 s den Klingen aus und
   läuft 3 m auf dem Schneidebrett — wie viel % übrig, wenn der Chef ankommt."
   Kumao Kaihatsu (@Kumao_Kaihatsu). og.jpg.
3. **ChronoRush** (FR): „Jeu de course 3D gratuit… duel contre tes amis,
   chronos, circuits" — technisch-arcade-Racing; @ChronoRushFR.
4. **MELON OPS / 碎瓜行动**: per Headless-DOM gelöst — Melonen-Schieß-
   Action auf Chinesisch, Operator-Auswahl, vollautomatische M4, „Halten
   zum Schießen/Zielen", Rangliste, Trainingsplatz; Domain egoist.dev.
5. **Soul Claw**: „You are the devil, grab some souls" — First-Person-
   Klemmkrane-3D im Browser; metalturtle; og.jpg.
6. **Second Melbourne**: 3D-Browserstadt Melbourne (Straßen, Tram nach
   St Kilda, fahren, fliegen, Golf, Skatepark…); Credits OSM/Overtu;
   „A game by Oomba" (separate /credits-Seite).
7. **SLOP HEAVEN: ASCENSION** (SLOP STUDIOS, itch.io, browser-playbar):
   „Glide between ruined towers, skim a river of leaping koi and ride a
   dragon above the clouds." itch-og-image.
8. **Panzer Drift Girls vs Zombies** (Otakuracer, itch.io, Demo):
   „PSX-style drift action through zombie-infested Tokyo." itch-og-image.
9. **Parkour with Guns** — **Duplikat**: bereits im Bestand (id
   `parkour-with-guns`, added 2026-12-17, selbe spawn.co-URL) → übersprungen.

## Recherche — NeonGameWall (42 neue, 14.–27.12.)

**Bereits im Bestand (18):** Strada (Passo Sera), Slipstream (Kestrel Pass —
Neon-Ziel ist anderer Host, als Re-Host übersprungen), RUPTURE, Lost Marbles 2,
Lafayette (General from France), CDMX Eagle, Mirai Bay, Blackwater: The
Crossing, No Flat Ground, Gali Gali Market, Highvale, Hollow Wake, Wake Rush,
Shuto Edenfall, Swingverse (swing-city), Nachat's Aquarium, Tokyo Platform
Kōenji, Underground Warfare 2.

**Neue Kandidaten (24):** Alien Games (OpenGame), Treeline Downhill
(lch-games/itch), Trolley Probability 1/256 (pages.dev), Sankaigo Downhill
(sankaigo.com), Cinderglass (vercel), Nocturne (Blendi/patch.gg), Costco Run
(ramonable), Cart Carnage (Ziel = eigene neongamewall-Domain — prüfen),
Earth (Modded) (spawn.co), The Garage (Rick & Morty, vercel), Sushi Chef
(se-n.com), Vesper (lazypers — anderes Spiel als Vespers of the Drowned),
Streamer Brawl (hitbox/spawn.co), Ashen Bell III (tokengremlin), Only Shot!
(boomingmulberry), Commuter Bus Simulator (bobo-lab), Beat Up Biberty
(beatupbiberty.com), Street Racer Ham / Bakusou Hamster (keifurukawa),
Fueoni (tonmatolab), Shoulder-Check Parry (caen.games), Dakinator
(cfbgrids.com), Okayama Simulator (pages.dev), The Last Elevator /
Fiftieth Floor (tesaguridesu), Parallax (dannylimanseta).

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Entwickler/Genres/Beschreibungen je Kandidaten (Neon-/Game-Seiten +
     eigene Seiten); MELON OPS + Second Melbourne vervollständigt.
3. [x] 32 Einträge in `games.js` (DE + EN), Duplikat-Check (URL + ID),
     Validierung 497/497/497 (g/ids/urls). Parkour with Guns = Duplikat.
4. [x] Cover: 22 offizielle og-Images (u. a. spawn co/api/og/box,
     neongamewall/covers, itch.io per Headless), 10 Screenshots
     (Chromium-Headless, 1280×800) — inkl. 3 itch.io-Titel, die
     Cloudflare-curbede curl blockiert. 497/497 in `public/images/`.
5. [x] Deploy (Version dad619d3), Live-Check: games.js 497, 4 Covern 200,
     og-Tags `?spiel=chronorush` korrekt. README-Grid (12) neu gebaut.
6. [x] WH-002 (465→497, 315→344 devs, Qualität), Diary, INDEX, LTM;
     Workpaper nach closed/; Commit + Push.

## Offene Punkte

- (keine)

## Abschluss

- 2026-12-20: 465 → 497. 8 der 10 Einzel-Kandidaten neu (Parkour with Guns
  Duplikat), 24 von 42 NeonGameWall-Titeln neu (18 bereits vorhanden).
  Live unter https://vibe-arcade.onlinedemo44.workers.dev/.
