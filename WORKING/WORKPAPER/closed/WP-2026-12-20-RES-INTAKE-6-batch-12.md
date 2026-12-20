# WP-2026-12-20-RES-INTAKE-6-batch-12 — Batch 12: 8 Einzelspiele + TapTap-Abgleich (zkyo)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-20
- **Auftrag (User):** 9 Links/Kandidaten:
  1. Singularity Quay (singularity-quay.pages.dev)
  2. Botellita de Arena (sand-bottle.pliky.com.ar, PLIKY)
  3. The OASIS (spawn.co/@itsgary)
  4. Another Orb 彼星 (anotherorb.com)
  5. Cloud Lab (lovisdotio/cloud-lab + cloud-lab-lovis.vercel.app)
  6. Speedflipple (speedflipple.com)
  7. RA2WEB (ra2web.com + huangkaoya/ts-redalert2)
  8. **play.taptap.com/@zkyo**: „hier prüfen welche spiele wir noch nicht haben"
  9. ClothLab 3D (aronhy/clothlab-3d)

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (.agent.json + PROJEKT-READ.md, Session) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Batch 11 (465 → 497) geschlossen; Intake-Workflow wie INTAKE-2/4/5.
- TapTap Play = vertikale Mini-Game-Plattform; zkyo = 34 Spiele.
  Katalog: `https://play.taptap.com/games/index.json` (414 Spiele, 41
  Creator). zkyo = Creator-Key `studio` (22 Slug-Spiele) plus 12
  „Open"-Games (u-IDs, aus dem Profil-DOM). Share-URL: `play.taptap.com/g/{id}`
  (verifiziert 200 + Titel).
- Name-Kollisionen (Präzedenz nick/saltline): **Tidebound** (u-42gj2uzd4f)
  vs. „Tidebound: Sunshard Isles" und **黑潮决斗/Blacktide** (blacktide)
  vs. unser „Blacktide" (ododo1981) → beide übersprungen.

## Recherche — Einzelspiele (Stand 2026-12-20)

1. **Singularity Quay**: „Hold the mouse button. Let go to throw a black
   hole." — Black-Hole-Aktion, mobil-tauglich (linker Daumen bewegt, rechts
   ziehen = aiming); kein Entwickler-Namedropping auf der Seite.
2. **Botellita de Arena** (PLIKY, AR): „Elegí una botella, echá arena de
   colores y mandala con un link" — og.jpg vorhanden.
3. **The OASIS** (itsgary/GitHub, Spawn): „One world. Infinite worlds
   within. Double jump onto a hoverboard, grind beams between 30 floating
   islands and discover 6,093 portals to games across Spawn. 234 versions
   over 19 hours." — spawn og-box vorhanden.
4. **Another Orb / 彼星**: „A little place in the universe" — eigene
   Planet + Starkeeper's Journal („Keep today's stories"); Login optional
   (Google/Apple/Email) oder „Keep playing for now"; kein Dev auf der Seite.
5. **Cloud Lab** (lovis / lovisdotio, MIT, 947 Stars): WebGL-2-
   Volumetrische-Cloud-Renderer; 8 Cloud-Familien × 7 Lighting-Rigs,
   seedbasiert, Wind/Licht animierbar; preview.jpg vorhanden.
6. **Speedflipple**: tägliches Rocket-League-Rennen im Browser (Wordle-
   Stil): eine neue Strecke pro Tag, gleich für alle, Ghost-Races,
   Bestzeit bis Mitternacht UTC halten; og.jpg vorhanden; kein Dev-Naming.
7. **RA2WEB / 红色井界** (huangkaoya, GPL-3.0, 1124 Stars): Open-Source-
   Web-RTS für Red Alert 2 — TypeScript + Three.js + WebGL 2 + React +
   Vite; Online-Battles, Kampagne, AI-Begegnungen, Replays, Danmaku-
   Interaktion; Yuri's Revenge in Arbeit; Hinweis: eigene
   Original-Game-Assets importieren.
8. **ClothLab 3D** (aronhy): Echtzeit-Stoff-Physik + Knoten-Lösen;
   Three.js + XPBD-Solver; 6 Kleidungsstücke/6 Stoffe; eigenes
   OBJ/GLB-Import; optional Webcam-Hand-Tracking (MediaPipe, offline);
   UI 4 Sprachen (中/EN/日/한).

## Recherche — TapTap @zkyo (34 Spiele)

**Import (32):**
- Open-Games (11): Ironwake (Survival), Ballot 2030 · AI in Office,
  Borrowed Light, Letters of the Tide, Ascension Works, Ashline, Gobble
  Club, Ashen Ink: The Crossing (RPG), Mochi Go Island (Puzzle, mit
  Beschreibung), Aurora Break (Shooter, mit Beschreibung), Squish Cove.
- Slug-Spiele (21, Titel + CN-Beschreibung aus `games/index.json`):
  Crown Meadow, Tidebreak (dusk-vow), Duck Acres (harvest-rush), Lantern
  Springs (lantern-onsen), Skyroost, Whalelight (tideloom), 驿路千年
  (caravan-atlas), 纸船冲刺 (paper-boat-rush), 万物赛马会 (royal-derby),
  落日星滑 (sunset-ski-planet), 画朵烟花 (draw-fireworks), 马戏团
  (circus-charlie), 果冻落落 (jelly-drop), 砸猪还账 (piggy-smash),
  红鼻矿工 (rednose-miner), 汪汪挤一挤 (dogomino), 月兔登云 (moon-hop),
  宝石方块 (blocks), 萌宠合成屋 (merge), 魔药调配 (potions),
  妮妮的包包衣帽间 (bags).

**Übersprungen (2, Name-Kollision):** Tidebound (u-42gj2uzd4f), 黑潮决斗
(blacktide).

**Covern:** Open-Games = `games.tap.dev/{gid}/{hash}/cover.webp` (DOM);
Slug-Spiele = `play.taptap.com/games/{slug}/cover.webp` (Katalog).

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Recherche (Einzel + TapTap-Katalog/Profile).
3. [x] 40 Einträge in `games.js` (DE + EN), Duplikat-Check (URL + ID),
     Validierung 537/537/537 (g/ids/urls).
4. [x] Cover: 36 Downloads (TapTap-Cover als WebP, og-Images) + 4
     Screenshots (Singularity Quay, Another Orb, RA2WEB, ClothLab 3D) →
     537/537 in `public/images/`.
5. [x] Deploy (Version 5b5760fa), Live-Check: games.js 537, 5 Covern 200,
     og-Tags `?spiel=cloud-lab` korrekt. README-Grid (12) neu gebaut.
6. [x] WH-002 (497→537, 344→350 devs), Diary, INDEX, LTM; Workpaper nach
     closed/; Commit + Push.

## Offene Punkte

- (keine)

## Abschluss

- 2026-12-20: 497 → 537. 8 der 8 Einzel-Kandidaten neu; 32 von 34
  zkyo/TapTap-Spielen neu (2 übersprungen: Name-Kollisionen).
  Learn: TapTap-Play-Katalog `play.taptap.com/games/index.json`
  (414 Spiele, Creator-Mapping; zkyo = `studio`), Share-URL
  `play.taptap.com/g/{id}`. Live unter
  https://vibe-arcade.onlinedemo44.workers.dev/.
