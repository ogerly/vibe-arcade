# WP-2026-12-31-RES-MAINT-owner-covers-12 — Owner-Cover übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed (2026-12-31)
- **TOPIC:** RES
- **Datum:** 2026-12-31
- **Auftrag (User):** Gelieferte Coverbilder verwenden. Liste mit
  11 Zuordnungen (`public\images\image1.png` … `image12.png`).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ `.agent.json`, `READ-AGENT.md`, `PROJEKT-READ.md` gelesen (vorige Session, Batch 33); AAMS/2.7.0 stimmt mit `.aams-version` überein |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | Freigabe für Schreibzugriffe nach Eröffnung dieses Workpapers |

## Ausgangsstand (verifiziert 2026-12-31)

- 12 gelieferte Dateien `public/images/image1.png` … `image12.png`
  (PNG, ca. 1,5–3,8 MB), alle uncommittet.
- Alle 11 Listen-URLs eindeutig in `games.js` zugeordnet; alle
  betroffenen Spiele haben bisher kein Cover.

## Wichtige Korrektur zur Zuordnung

Die Zuordnung erfolgt nach Bildinhalt, nicht nach der Liste:
`image7.png` (in der Liste nicht aufgeführt) zeigt eindeutig
**Little Acre** (Rasenmäher, Logo), `image8.png` zeigt einen
Bergpass im Schnee und passt nur zu **Jeep Pass** (einziger
coverloser Kandidat mit Bergpass), `image9.png` zeigt
**THE SILENT WARD** (Krankenhaus, ca. 10 Minuten, Kopfhörer) und
nicht Jeep Pass. Die übrigen 9 Zuordnungen stimmen mit der
Liste überein.

Endgültige Zuordnung (12): image1 → serdika-metro, image2 →
silent-warfare, image3 → fpv-simulator, image4 → piksel-istanbul,
image5 → paris-sling, image6 → hakoniwa-city, image7 →
little-acre-orbit, image8 → jeep-pass, image9 → silent-ward,
image10 → kran-kirana, image11 → schoeppingen, image12 → dust.

## Plan

1. Jede Datei nach `public/images/{id}.png` übernehmen (ID-Konvention),
   die `imageN.png`-Dateien danach entfernen.
2. `npm run build`, `npm run deploy`, live gegenprüfen
   (alle 12 Cover HTTP 200).
3. WH-002-Datenbestand ggf. aktualisieren, DIARY/LTM ergänzen,
   Workpaper schließen, committen und pushen.

## Ergebnis

**Übernommen (12):** `serdika-metro`, `silent-warfare`,
`fpv-simulator`, `piksel-istanbul`, `paris-sling`,
`hakoniwa-city`, `little-acre-orbit`, `jeep-pass`, `silent-ward`,
`kran-kirana`, `schoeppingen` und `dust` — alle bisher ohne
Cover, jetzt jeweils `public/images/{id}.png`. Die
`imageN.png`-Dateien sind entfernt.

**Prüfung/Deploy:** `npm run build`, `npm run deploy` Version
`7ccde911`; live alle 12 Covern HTTP 200
(`/public/images/{id}.webp`).

**Dateien:** 12 Cover in `public/images/`, `README.md` +
`README.de.md` (Grid neu, HakoniwaCity jetzt mit Cover),
`WORKING/WHITEPAPER/WH-002…md`, `WORKING/DIARY/2026-12.md`,
`WORKING/MEMORY/ltm-index.md`, `WORKING/WORKPAPER/INDEX.md`,
dieses Workpaper (→ `closed/`).
