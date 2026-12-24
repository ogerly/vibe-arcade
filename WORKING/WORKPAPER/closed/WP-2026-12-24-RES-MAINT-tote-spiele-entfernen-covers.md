# WP-2026-12-24-RES-MAINT-tote-spiele-entfernen-covers — Tote Spiele entfernen + Owner-Cover übernehmen

- **BY:** — / opencode / meta/muse-glimmer-1.5 / local
- **Status:** closed
- **TOPIC:** RES
- **Datum:** 2026-12-24

## Auftrag (User)

1. Screenshot für `bodycam.chirostudio.xyz` liegt vor:
   `public/images/sanatorium.png` übernehmen.
2. `https://sandspiel.xyz/` ist tot und zum Verkauf → falls vorhanden,
   raus damit.
3. `https://rick-and-morty-game-ten.vercel.app/` ist paused oder tot.
4. `https://tactile.earth/cloudburst/` scheint tot.
5. Ansonsten wurden Bilder in `public/images/` ausgetauscht.

## Befund (2026-12-24, Bestand 577)

- `sandspiel` (https://sandspiel.xyz) — HTTP 200, aber Namecheap-Parking-
  Seite („parked domain", Namecheap Market) → tot, entfernen.
- `the-garage` (https://rick-and-morty-game-ten.vercel.app/) — HTTP 402,
  `DEPLOYMENT_DISABLED` (Vercel) → paused, entfernen.
- `cloudburst` (https://tactile.earth/cloudburst/) — TLS-Handshake
  schlägt fehl (curl, auch Root-Domain; Headless-Chrome leeres DOM) →
  tot, entfernen.
- `bodycam` (Sanatorium) — Cover fehlt; `sanatorium.png` (1487×1243,
  gültig) liegt vor → als `bodycam.png` übernehmen (ID-Konvention).
- 6 ausgetauschte Cover (verifiziert: gültige Bilder, echte Varianz):
  `ashen-bell-iii.jpg`, `kleki.png`, `panzer-drift-girls-vs-zombies.jpg`,
  `slop-heaven-ascension.jpg`, `treeline-downhill.jpg`, `vesper.jpg`.

## Schritte

1. [x] Workpaper (open), Befund + Live-Prüfung.
2. [x] 3 Einträge aus `games.js` entfernt (sandspiel, the-garage,
    cloudburst) inkl. verwaister Cover.
3. [x] `sanatorium.png` → `bodycam.png` umbenannt.
4. [x] Validierung 574/574/574 (Spiele/IDs/URLs), 574 Bilder, 0
    verwaiste, 0 ohne Cover; `npm run deploy` (Version fb3b849a) +
    Live-Check (3 Einträge weg, 7 Cover 200, verwaiste Cover 404).
5. [x] Doku: WH-002 (574/381/30), DIARY, LTM, INDEX.
6. [ ] Commit + Push, Workpaper nach closed/.

## Ergebnis

- **Entfernt (3):** Sandspiel (Namecheap-Parking), The Garage
  (Vercel `DEPLOYMENT_DISABLED`), Cloudburst (tactile.earth nicht
  erreichbar). Entwickler −3 (381).
- **Cover übernommen:** Sanatorium-Screenshot als `bodycam.png` +
  6 ausgetauschte Owner-Cover (alle verifiziert: gültig, echte Varianz;
  drei .jpg-Dateien enthalten PNG-Daten — Build via sharp unproblematisch).
- **Deploy:** fb3b849a-505f-4551-af7f-adbb4b00def0; live geprüft.
- **Lernen:** Parallele Edits auf dieselbe Datei überlagern sich —
  sequentiell arbeiten; Validierung erst nach allen Edits.

## Abschluss

- 2026-12-24 | opencode / meta/muse-glimmer-1.5 / local — alle Schritte
  erledigt, Workpaper nach `closed/` verschoben.
