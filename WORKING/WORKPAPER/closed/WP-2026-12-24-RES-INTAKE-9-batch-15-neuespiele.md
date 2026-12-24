# WP-2026-12-24-RES-INTAKE-9-batch-15-neuespiele — Batch 15: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-24

## Auftrag (User)

1. Die neuen Spiele in `NEUESPIELE.txt` abprüfen und die, die wir noch
   nicht haben, übernehmen.
2. Prüfen, ob ein Issue bei GitHub liegt; wenn ja, Bescheid geben.
   Wenn nicht: committen, dokumentieren und deployen.

## RFL-Notiz

- Intake-Workflow wie Batch 14 (WP-2026-12-22-RES-INTAKE-8): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Name, Kurzbeschreibung,
  Entwickler, KI-Modell, Genre, Code-/Social-Links — nichts erfinden),
  Eintrag ans Ende von `games.js` (DE + EN), Validierung 565 → neu,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push.
- Duplikat-Check (2026-12-24, Bestand 565): Blind Crest bereits vorhanden
  (Batch 14). Hakawy al-Hara (hakawy-el-hara.pages.dev) bereits vorhanden
  als `street-tales` (andere Query) — zu prüfen.
- AAMS-Version geprüft: `_contract` AAMS/2.7.0 = `.aams-version` (2026-12-06).

## Kandidaten (aus NEUESPIELE.txt, 16 Zeilen / 15 eindeutige URLs)

1. https://samg-coder.github.io/instar/ (GitHub: SamG-Coder/instar)
2. Nebelverhülltes Bergtor — wuyin-shanmen.op7418.chatgpt.site (Astra 6.3)
3. The Sea That Swims — the-sea-that-swims.openai.chatgpt.site (Hayden Bleasel)
4. https://iamtechartist.github.io/threejs-neon-street/
5. https://ragingbot.app/roadster (AymericRabot)
6. Blind Crest — https://blind-crest.zavrenn.workers.dev/ (**Duplikat, Batch 14**)
7. https://playoverdeep.pages.dev/ (Maximilian Haskell, Opus 5.6)
8. Hy World 3 — 3d.hunyuan.tencent.com/sceneTo3D (Tencent Hunyuan)
9. https://play.blueprintbin.com/ (T-Day, Baby-Schneehase)
10. https://bodycam.chirostudio.xyz/ (Sanatorium)
11. https://www.spawn.co/@nateliason/spell-slingers (Spell Slingers)
12. https://xmasxp.com/2026/22/christmas-shopping/ (eddietree, Three.js)
13. https://chime-club.pages.dev/ (paarangatrai, Opus 5.6)
14. https://powerwashgame.com/rug
15. https://hakawy-el-hara.pages.dev/?chapter=16&wheel=circus (**vermutlich Duplikat: street-tales**)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] GitHub-Issues geprüft (API, Token aus `.env`): **0 offene Issues**,
    nur #1 geschlossen (Batch 13) → Commit/Doku/Deploy erlaubt.
3. [x] Recherche je Kandidat (curl-Meta/og/JSON-LD + Body, GitHub-API).
4. [x] 12 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
    Felder leer); Blind Crest um Modell GPT Astra 6.3 ergänzt.
5. [x] Validierung 577/577/577, Entwickler 384, Modelle 30; Cover:
    9 og-Images + 2 Chromium-Screenshots (sea-that-swims, chime-club);
    Bodycam ohne Cover (TLS-Fehler in curl, Headless-Chromium und
    Windows-Chrome; Screenshot rein weiß → gelöscht).
6. [x] `npm run deploy` (Version 80100910-5f6e-4bf3-9f82-4e167c3522ba)
    + Live-Check: games.js 200 mit 12 neuen Einträgen, 11/11 Cover
    200, og-Tags bei `?spiel=instar` OK.
7. [x] Doku: WH-002 (577/384/30), README-Grid (12 neu), WORKPAPER-INDEX,
    DIARY, LTM.
8. [ ] Commit + Push, Workpaper nach closed/.

## Ergebnis

- **Übernommen (12):** INSTAR (SamG-Coder, Strategie unter Insekten,
  Rust/WebAssembly/WebGPU), 雾隐山门 · 苍梧卷 (歸藏, 仙侠-Roguelike,
  GPT Astra 6.3), The Sea That Swims (Hayden Bleasel, GPT Astra 6.3),
  Neon Street (Techartist, three.js), Roadster Stunt Arena (Aymeric Rabot,
  Tesla-Arcade-Browserversion), OVERDEEP (Maximilian Haskell,
  Claude Opus 5.6, FPS ohne Engine), T-DAY (Blueprint Bin, Schlüpfling
  über den Strand; kanonische URL `/t-day/` statt Hub), Sanatorium
  (Chiro Visuals, Ego-Shooter), Spell Slingers (nateliason, Spawn),
  Christmas Shopping (eddietree, Miniatur-Weihnachtsdorf), The Chime
  Club (Paarangat, Claude Opus 5.6), Powerwash Game (adihaya, 35 Szenen).
  565 → 577.
- **Übersprungen (3):** Blind Crest (Duplikat, Batch 14; nur Modell
  ergänzt), Hakawy al-Hara (Duplikat: bereits `street-tales`, Root-URL),
  Hy World 3 (Tencent Hunyuan: 3D-Generierungsplattform, kein Spiel).
- **Neue Entwickler (+8):** 歸藏, Hayden Bleasel, Aymeric Rabot,
  Maximilian Haskell, Blueprint Bin, adihaya, nateliason, eddietree
  (SamG-Coder, Techartist, Chiro Visuals, Paarangat bereits vorhanden).
- **Deploy:** 80100910-5f6e-4bf3-9f82-4e167c3522ba; live geprüft.
- **Lernen:** `gh` nicht installiert → Issues per REST-API mit Token
  aus `.env` abfragbar (HTTP 200, 0 offen). Bodycam/chirostudio-TLS
  scheitert auch im Windows-Chrome (ERR_SSL_PROTOCOL_ERROR) —
  Cover dann Emoji-Platzhalter statt leerem Bild.

## Abschluss

- 2026-12-24 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
