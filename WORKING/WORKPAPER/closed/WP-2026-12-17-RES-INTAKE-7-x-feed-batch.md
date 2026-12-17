# WP-2026-12-17-RES-INTAKE-7-x-feed-batch — Batch 7 (Spiele aus dem X-Feed)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):** 9 Links aus dem X-Feed prüfen und aufnehmen:
  1. TypeGPU Kit „Open Roads" (docs.swmansion.com, Konrad Reczko, Kenney-Modelle)
  2. Hakawy El Hara (hakawy-el-hara.pages.dev, @HO_BA)
  3. Kaalavandi (opengame.io/g/mgcgeknmdh, @m_thareek, Meshy-Modelle, OpenGame-Jam, Kerala)
  4. Wakefire (wakefire.vercel.app, @Alexxcastlee, Lobby bis 4)
  5. Open Racer (open-racer.com/sim, @gherget)
  6. Pixel Grand Prix (DEXTUNE — Voxel-Baku-City-Circuit aus OpenStreetMap, 20 Autos, Rennwochenende mit 2026-Regeln; **Spiel-URL noch suchen**)
  7. Formula Mindblown — **bereits im Bestand** (`formula-racer`) → nur Beschreibung um das Update ergänzen (Crashs, Barrieren-Schaden, Reifenplatzer, Flügelverlust, Fahrwerkschaden; GPT 6.3 Astra)
  8. OSIRIS mit Layers-Parameter — **bereits im Bestand** (`osiris`), gleiche URL mit Voreinstellung → kein neuer Eintrag
  9. Trash Panda XXL Toronto (maldo3000.github.io/trash-panda-xxl, @josh_maldonado, Astra-Trailer)
  10. GameRush-Spiel (gamerush.jp/g/A7rfZ7R, @plum_very)

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger heute: RES-INTAKE 1–6 (closed, 407 Spiele). Kein Konflikt.
- Konsistenz: `formula-racer`-Beschreibung aktualisieren, keinen zweiten
  Eintrag anlegen.

## Recherche

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | Open Roads (TypeGPU Kit) | Konrad Reczko | — | Hybrid-GPU-Wave-Function-Collapse-Malprogramm: Land malen und drüberfahren (Kenney-Modelle, Software-Mansion-Beispiel) |
| 2 | Street Tales (حكاوي الحارة) | HO_BA | — | Arabisches Gassen-Abenteuer, 20 Geschichten, Karte/Fotomodus (AR/EN) |
| 3 | Kaalavandi | Thareek Anvar | — | Ochsenkarren-Rennen in Kerala (OpenGame-Jam), Meshy-Bild-zu-3D-Modelle |
| 4 | Wakefire | Alex Castle | — | Jetboard-Rennen mit Waffen, solo oder bis 4 Freunde |
| 5 | Open Racer: Portimão | gherget | — | Porsche 992 GT3 R in Portimão, Kurven-Übung, Geisterlauf, Live-Sprint |
| 6 | Pixel Grand Prix | huseynovvusal | Claude | Voxel-Pixel-Formelrennen auf der echten Baku-Strecke (OpenStreetMap/SRTM), 20 Autos, 2026-Regeln, Replays; URL = bakucircuit.vercel.app (Homepage im Repo), Repo-Beitragender „claude" |
| 7 | Trash Panda XXL | Josh Maldonado | GPT Astra 6.3 | Sechsstöckiger Waschbär in Toronto, jetzt mit Panzern/Raketen; Trailer von Astra |
| 8 | ASTRA MECHA | pura Mushi (plum_very) | — | Japanisches Mecha-Arena-Spiel auf GameRush (3-gegen-3/1-gegen-1, Verwandlungen) |

**Updates ohne neuen Eintrag:**
- `formula-racer`: Beschreibung (DE/EN) um das Update ergänzt — Crashs je
  nach Tempo, Barrieren-Schaden, Reifenplatzer, Frontflügel-Verlust,
  Fahrwerksschaden („GPT 6.3 Astra delivered again", @mindblown_ai).
- OSIRIS-Layers-Link: gleiche URL mit Voreinstellung — kein neuer Eintrag.

## Umsetzungs-Schritte

1. [x] Recherche (Pixel-Grand-Prix-URL über Repo-Homepage gefunden:
   bakucircuit.vercel.app).
2. [x] 8 Einträge in `games.js` (DE + EN) + `formula-racer`-Update →
   **415 Spiele**, IDs/URLs eindeutig.
3. [x] 8 Screenshots als Cover (Chrome headless, 8/8 OK).
4. [x] Deploy (Version `5ac10f24`), Live-Check: 415 Spiele, alle neuen IDs
   live, formel-Update sichtbar, Cover 200 (Edge-Cache verzögerte den
   ersten Check).
5. [x] WH-002, Diary, INDEX, LTM; Commit + Push.

## Abschluss

- Datenbestand 407 → 415 Spiele; Deploy live geprüft (Version `5ac10f24`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
