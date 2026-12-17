# WP-2026-12-17-RES-INTAKE-6-skybench-batch — Batch 6 (Spiele) + SkyBench als gleichgesinnte Seite

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. Neues Spiel: Little Kingdom Chess (Meshy-Seite, Code-Repo banqinghe).
  2. **SkyBench** (skybench.advancedsuperintelligence.workers.dev) prüfen —
     in den Sektion „Ähnliche Sammlungen" aufnehmen (**kein offizieller
     Partner**, gleichgesinnt); dabei prüfen, welche Spiele dort stehen,
     die uns noch fehlen.
  3. Weitere Spiele: OSIRIS (osirisai.live, Cockpit/Flug in Echtzeit),
     Reykjavik (olinn.is), Live Web Tennis.
  4. Zahlen-Update für den Artikel (war: 63 Spiele / 40 Entwickler /
     26 Genres, Stand 15.12.2026 08:00).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger heute: RES-INTAKE 1–5 (closed, 357 Spiele). SkyBench landet in
  der bestehenden Sektion „Ähnliche Sammlungen" (RES-INTAKE-5) — kein neuer
  Mechanismus. Kein Konflikt.

## Recherche

**SkyBench (geprüft, aufgenommen):** Benchmark-Plattform für KI-3D-Welten
(„AI 3D World Benchmark") — 71 lebendige Welten, Blind-A/B-Battles, Elo-
Rangliste, Proving Rim mit Play-gewichteten Votes, `llms.txt` + Plaza-API
(Registry-Metadaten CC0-1.0). Kontakt: advancedsuperintelligence@gmail.com
(öffentlich auf der Seite). **Aufnahme in „Ähnliche Sammlungen" als
gleichgesinnte Seite — ausdrücklich kein offizieller Partner** (Hinweis im
Text). Lizenz: 0BSD (Code) / CC0-1.0 (Registry).

**Lücken-Abgleich (71 Welten):**
- Bereits vorhanden: 17 (u. a. Aftershock — wir führen den Remix, Blackrain,
  Metro Paris, Hushwater, Strada, Keyboard Skies, Meng To, Jozi Rush, Wake
  Rush, Linje 82, Sudestada, Windup Bay, Sunbreak Skate, Void Explorer,
  Velocity Loop, Skyline Run, AstraBoy, SkyRift) + Escapement (wir haben die
  Showcase-Fassung, SkyBench listet die chatgpt.site-Original-URL).
- Same-Prompt-Showdowns (Kiri-no-Mori ×3, Floating Observatory ×4,
  World Slices XL ×3, Sunforge ×2): je **ein** Eintrag aufgenommen (ein
  Spiel pro Welt), Modell der Haupt-Fassung im Eintrag, Varianten im
  Beschreibungstext erwähnt.
- **46 neue Einträge** aus SkyBench (Cover je Welt über den
  Preview-Endpoint `/api/preview/{slug}` — 46/46 ohne Fehler), Modelle
  laut Registry (neu im Bestand: Claude Opus 5.6, Claude Sonnet 5.6,
  Gemini 3.1 Pro, Gemini 4 Carbon, Sol 6.1, Step-5, Ember 1.1, Spark 1.3,
  Tinsel Alpha — zusammen 29 Modelle).

**Wunsch-Spiele (4):**

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | Little Kingdom Chess | banqinghe | — | 3D-Schach mit Märchenbuch-Figuren (three.js/WebGPU/TSL); Meshy-Seite hinter Cloudflare-Challenge → Cover per Chrome |
| 2 | OSIRIS | SimplifAI Soul | — | Live-Flug-Cockpit auf echter 3D-Erde (echte Route, echte Höhe), dazu Satelliten/CCTV/OSINT; Code-Repo simplifaisoul/osiris |
| 3 | Reykjavik Will Fall | olinn | — | Survival: 100.000 Infizierte, Mauern verteidigen, Evakuierung decken — neues Genre „Survival" |
| 4 | Sportacle (Live Web Tennis) | — | — | Kricket + Tennis vor der Webcam, gratis ohne Download, Video bleibt auf dem Gerät |

## Umsetzungs-Schritte

1. [x] SkyBench geprüft und in die Sektion aufgenommen (de/en, Kontakt,
   kein-Partner-Hinweis).
2. [x] Lückenliste erstellt (Plaza-API) und 46 Welten übernommen (DE + EN).
3. [x] 4 Wunsch-Spiele übernommen (DE + EN).
4. [x] 50 Covers (46 SkyBench-Previews + 4 Chrome-Screenshots).
5. [x] Validierung: **407 Spiele**, IDs/URLs eindeutig.
6. [x] Deploy (Version `6e6d78b5`), Live-Check: 407 Spiele (Edge-Cache
   verzögerte den ersten Check), SkyBench in der Sektion, Cover 200.
7. [x] WH-002 (Bestand), Diary, INDEX, LTM; Commit + Push.

## Offene Punkte

- asia-i-bunker-city und Cover einiger SkyBench-Welten zeigen teils
  Lade-/Menü-Ansichten — später durch echte Spiel-Screenshots ersetzbar.
- 103 Einträge ohne Modell-Angabe (Engine-only-Welten von SkyBench,
  Einzel-Zugänge ohne Modell-Aussage).

## Abschluss

- Datenbestand 357 → 407 Spiele; Sektion um SkyBench ergänzt; Deploy live
  geprüft (Version `6e6d78b5`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
