# WP-2026-12-18-RES-INTAKE-1-x-feed-batch — Batch 8 (Spiele aus dem X-Feed)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-18
- **Auftrag (User):**
  1. MadSteez (madsteez.lol, @madsteezgame)
  2. 100 Men vs 1 Gorilla (100menvs1gorilla.com, @maxmej_gaming, Astra 6.3,
     Echtzeit-Multiplayer, Blender-Modelle)
  3. HOCCER (hole-in-box-arena.phoenix-murata.chatgpt.site, Soccer + Hockey
     als 3-gegen-3 mit Wandeinsatz; Portal-Link getappcollection.vercel.app)
  4. Danach: die offenen Workpapers durchsehen.

**Bereits im Bestand (kein neuer Eintrag):** ASTRA MECHA
(gamerush.jp/g/A7rfZ7R, Batch 7 gestern).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Batches RES-INTAKE 1–7 (100 → 415 Spiele) alle closed. Kein Konflikt.

## Recherche

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | MAD STEEZ | madsteezgame | — | 3D-Freestyle-Ski: Corks, Grabs, Rails, Nose-Butters auf 3 Bergen; Challenges, Achievements, Chat |
| 2 | 100 Men vs 1 Gorilla | maxmej | GPT Astra 6.3 | Meme als Echtzeit-Multiplayer (Blender-Modelle): Menschen-Team gegen Gorilla, Zweiminuten-Runden, ohne Account |
| 3 | HOCCER | phoenix-murata | ChatGPT | Soccer + Hockey 3-gegen-3: Bälle von Wänden abfälschen (JP/EN, Pixel- und Realismus-Ansicht, Einladungslinks) |

**Bereits im Bestand:** ASTRA MECHA (Batch 7) — Link nochmals gepostet, kein
neuer Eintrag.

**Cover-Besonderheit:** Der Owner hatte `public/images/madsteez.png`
(2,7 MB) selbst abgelegt — Dateiname entsprach nicht der ID-Konvention
(`mad-steez`), umbenannt nach `mad-steez.png` und statt des Auto-Screenshots
eingesetzt (im Deploy sichtbar).

**Technik-Notiz:** Das Windows-Chrome-Interop aus WSL brach während der
Aktion („Exec format error", auch Edge) — umgestiegen auf den nativen
Playwright-Chromium aus `~/.cache/ms-playwright` (Funktioniert gleich, mit
`--no-sandbox`). Für künftige Screenshot-Aktionen beide Wege im Kopf
behalten.

## Umsetzungs-Schritte

1. [x] Recherche (3 Spiele, Titles/Descriptions belegt).
2. [x] 3 Einträge in `games.js` (DE + EN) → **418 Spiele**, IDs/URLs eindeutig.
3. [x] Cover: User-Cover übernommen (mad-steez.png) + 2 Auto-Screenshots;
   418/418 Spiele mit Cover, 0 Verwaiste Dateien.
4. [x] Deploy (Versionen `5e0654ca` → `63adfd87` nach Cover-Korrektur),
   Live-Check: 418 Spiele, Cover 200.
5. [x] WH-002, Diary, INDEX, LTM; Commit + Push.
6. [x] Offene Workpapers durchgesehen und dem Owner berichtet.

## Abschluss

- Datenbestand 415 → 418 Spiele; Deploy live geprüft (Version `63adfd87`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
