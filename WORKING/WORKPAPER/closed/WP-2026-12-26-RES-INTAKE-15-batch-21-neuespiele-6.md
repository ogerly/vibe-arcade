# WP-2026-12-26-RES-INTAKE-15-batch-21-neuespiele-6 — Batch 21: NEUESPIELE.txt (neu) abgleichen + neue Spiele übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-26

## Auftrag (User)

Neue Links in `NEUESPIELE.txt` prüfen, ob sie schon vorhanden sind;
ansonsten übernehmen.

## RFL-Notiz

- Intake-Workflow wie Batch 20 (WP-2026-12-26-RES-INTAKE-14): Duplikat-Check
  (normalisierte URL + ID), Recherche je Spiel (Meta/og/JSON-LD, nichts
  erfinden), Eintrag ans Ende von `games.js` (DE + EN), Validierung,
  Cover, `npm run build` + `npm run deploy`, Live-Check, WH-002, Diary,
  LTM, Commit + Push. `NEUESPIELE.txt` nicht committen.
- `gh` nicht installiert — GitHub-Issues nicht per API geprüft
  (kein Teil des Auftrags).

## Kandidaten (aus NEUESPIELE.txt, 15 Einträge)

Bereits in Batch 19/20 übernommen (kein erneutes Prüfen nötig):
gouttiere, the-tsunami, mini-schiphol, megacity, virtua.city
(`virtua-city`).

Neu zu prüfen:

1. https://elory.ai (Notiz: Warteliste, kein Spiel/Demo)
2. https://breakline-speedball.openai.chatgpt.site/ (@jankrom123, Opus 5.6)
3. https://madebymodel.com/projects/ruhrside (Felix Rieseberg — evtl.
   gleiches Projekt wie `ruhrside-camper`)
4. https://mud-wheels.mindblown.ai/
5. https://3700.goncaloteixeira.eu/ (@gteixeiraa20, Opus 5.6)
6. https://labs.ghuntley.com/games/million-jump/ (@GeoffreyHuntley)
7. https://breakwater-intercept.netlify.app/ (@N1coGuevara)
8. https://ssoul.studio/solo (@Synthetic_Copy)
9. https://akalan.dev/lab/chess/ (@muhammedakalann, 3D-Schach)
10. https://spirefall.vercel.app/ (@aliscodes, Downhill-Bike)

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] Duplikat-Check: alle 10 neuen URLs exakt neu; Produkt-Check:
   `madebymodel.com/projects/ruhrside` = Showcase-Galerie für
   `ruhrside-camper` (gleicher Entwickler/Modell) → Duplikat.
   `breakwater-intercept` ≠ `breakwater` (anderer Entwickler/Thema).
3. [x] Recherche je Kandidat (og-Meta + Seitentext; Million Jump aus
   Body-Text, elory bestätigt als Warteliste).
4. [x] 8 neue Spiele in `games.js` übernommen (DE + EN, unbekannte
   Felder leer).
5. [x] Validierung 693/693/693, Genres 31, Modelle 30, Entwickler
   423 → 430; Cover 7/8 (6 og-Images + Million-Jump-Screenshot;
   ohne Cover: `breakline-speedball`, WebGPU im Headless-Browser
   nicht rendernbar).
6. [x] `npm run deploy` (Version a2c3fac9-f971-4f61-a808-f27b1f94947e)
   + Live-Check: games.js 200 mit 693 Einträgen, Cover 200
   (nur breakline-speedball 404, wie erwartet).
7. [x] Doku: WH-002, WORKPAPER-INDEX, DIARY, LTM.
8. [ ] Commit + Push (ohne NEUESPIELE.txt), Workpaper nach closed/.

## Ergebnis

- **Übernommen (8):** Breakline (jankrom123, GPT Astra 6.3),
  Mud Wheels, 3700 (gteixeiraa20, Claude Opus 5.6), Million Jump
  (Geoffrey Huntley), Breakwater — Intercept (N1coGuevara),
  Solo Soul (Synthetic_Copy), Satranç Masası (Muhammed Emin Akalan,
  Claude), Spirefall (aliscodes).
- **Übersprungen (2):** `elory.ai` (nur Warteliste, kein Spiel —
  wie in der Notiz vermerkt) und
  `madebymodel.com/projects/ruhrside` (Showcase für das vorhandene
  `ruhrside-camper`).
- **Neue Entwickler (+7):** jankrom123, gteixeiraa20,
  Geoffrey Huntley, N1coGuevara, Synthetic_Copy,
  Muhammed Emin Akalan, aliscodes (Mud Wheels: unbekannt).
- **Deploy:** a2c3fac9; live geprüft.

## Abschluss

- 2026-12-26 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
