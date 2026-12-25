# WP-2026-12-25-RES-INTAKE-12-batch-18-neuespiele-3 — Batch 18: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-25

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` einarbeiten: prüfen, ob sie schon
vorhanden sind; wenn nicht, übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 17 (WP-2026-12-25-RES-INTAKE-11): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Name, Kurzbeschreibung,
  Entwickler, KI-Modell, Genre, Code-/Social-Links — nichts erfinden),
  Eintrag ans Ende von `games.js` (DE + EN), Validierung, Cover,
  `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary, LTM,
  Commit + Push. `NEUESPIELE.txt` nicht committen.
- AAMS-Version geprüft: `_contract` AAMS/2.7.0 = `.aams-version` (2026-12-06).
- GitHub-Issues per API geprüft: 0 offen.
- Duplikat-Check (Bestand 594): Koharu Village bereits vorhanden
  (`koharu-village`, gleiche URL https://playkoharu.online/) → überspringen.
  Alle übrigen 22 URLs neu.

## Kandidaten (aus NEUESPIELE.txt, 23 Einträge)

1. claude.ai/artifact/FNZ758A3DXMLPZPhVd353P (@Ben_swk_, Polizeijagd, Opus 5.6)
2. https://1300rally.xyz/
3. https://arcade.goldy.xyz/games/yum-cha-rumble/
4. https://nutty.fly.dev/ (@nftsasha, Eichhörnchen)
5. https://playkoharu.online/ (**Duplikat**)
6. https://www.tripo3d.ai/creative-lab/partners/christmas-planets
7. claude.ai/artifact/LDdkoCcXtsNiBMFpbvgYTt
8. https://rallybenchbymatthewabides.xyz/
9. claude.ai/artifact/BTZFEzbxvXG497n3DkDDu2
10. https://epykworlds.com/games/all?show=72 (Liste, Abgleich)
11. https://labs.sntx.co/galaxy/ (@taylor_sntx, Milchstraße)
12. https://nightpines0.vercel.app/
13. https://givros-studio.fr/le-canal-des-tisserands/
14. claude.ai/artifact/PtbzbokqwwgUVJ8xbP5Ez9
15. https://toronto.formandelement.com/ (hhaidar/toronto-simulator)
16. https://oosterbeek.town/ (@lucashuizinga, Claude Opus)
17. https://labs.ghuntley.com/games/skyspine/
18. https://playpenisgame.com/ (@0xDith, Astra 6.3)
19. https://three-cities.vercel.app/ (@daisyblossom575, Opus 5.6)
20. https://erenciracioglu-dotcom.github.io/downhill/ (@erenciracioglu)
21. https://ride-hyderabad.pages.dev/ (@SaiManish2004, Opus 5.6)
22. https://jerusalem3d.com/ (@HodTzdaka, Opus 5.6)
23. https://arcade.pirillo.com/corellian-freighter.html (@ChrisPirillo)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] GitHub-Issues geprüft: 0 offen; Duplikat-Check: Koharu Village vorhanden.
3. [x] Recherche (Meta/og/JSON-LD + Body, GitHub-API; Epyk-Liste: Play-URLs + Vorschau-Bilder je Spiel extrahiert, 69 Titel abgeglichen). je Kandidat (Meta/og/JSON-LD + Body, GitHub-API; epykworlds-Liste abgleichen).
4. [x] 79 neue Spiele in `games.js` übernehmen (DE + EN, unbekannte Felder leer).
5. [x] Validierung 673/673/673, Entwickler 411, Modelle 30, Genres 31; Cover: 63 Epyk-Vorschau-Bilder + 5 og-Images + 10 Screenshots; 672/673 mit Cover (ohne: Police Chase, Three Nutsketeers), 0 verwaiste., Cover (og-Images + Screenshots).
6. [x] `npm run deploy` (Version a73ab213-9c64-4fa1-84a0-18dd180dfa87) + Live-Check: games.js 200 mit 673 Einträgen, Covern 200 (gangster-city nach Kopierverzögerung), og-Tags bei `?spiel=gangster-city` OK. + Live-Check.
7. [x] Doku: WH-002, README-Grid, WORKPAPER-INDEX, DIARY, LTM.
8. [x] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/ + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (79):** 16 direkte Zugänge (Police Chase, 1300Rally,
  Yum Cha Rumble, The Three Nutsketeers, Christmas Planets, Our Galaxy,
  Night Pines, Le Canal des Tisserands, Toronto, Oosterbeek.town,
  Skyspine, Gangster City, Downhill, Ride Hyderabad, Jerusalem 3D,
  Corellian Freighter) plus 63 von 69 Epyk-Worlds-Spielen.
- **Übersprungen (9):** Koharu Village (Duplikat), Formula Racer,
  INSTAR, Sanatorium, Sanki ’90 (gleiche URLs), Low Sun ×2
  (Name-Kollision mit `low-sun`), zwei anonyme Claude-Artifacts
  (kein Titel/Meta hinter Cloudflare-Verifikation),
  playpenisgame.com (expliziter Name/Inhalt).
- **Neue Entwickler (+21):** Ben_swk_, goldy, nftsasha, Tripo,
  taylor_sntx, Givros Studio, hhaidar, lucashuizinga, ghuntley,
  daisyblossom575, erenciracioglu, SaiManish2004, HodTzdaka,
  ChrisPirillo, arnz, toltecs101, Vlad Cealicu, Ludo, Dan Luu,
  crackerjax3, rikinshah787.
- **Deploy:** a73ab213-9c64-4fa1-84a0-18dd180dfa87; live geprüft.
- **Lernen:** Claude-Artifacts sind hinter Cloudflare-Verifikation
  nicht identifizierbar — nur mit Titel aus Fremdquelle (Epyk)
  übernehmen. Night Pines hängt im Linux-Headless (virtual-time);
  Windows-Chrome liefert das Cover.

## Abschluss

- 2026-12-25 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
