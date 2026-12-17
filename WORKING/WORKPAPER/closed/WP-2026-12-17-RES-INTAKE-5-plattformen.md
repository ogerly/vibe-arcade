# WP-2026-12-17-RES-INTAKE-5-plattformen — Batch 5 (4 Spiele) + Sektion „Ähnliche Sammlungen"

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. Neue Spiele: yu.teddyaisi.chatgpt.site, asia-i-bunker-city.bensouth.chatgpt.site,
     rmstitanic.app (+ /explore/, Code: github.com/lumocraftworks/titanic),
     opengame.io/g/zunpkg3h46
  2. **Neuer Bereich** auf der Seite: andere Plattformen vorstellen, die
     ähnlich wie wir Spiele sammeln. Erstes Beispiel **mit Kontakt**:
     VHC.eu (Michael Hirsing) — Retro-Spiele-Sammlung, meist mit Claude Opus
     gebaut; Kontakt: Skool-Community „KI-Pionier".
  3. Alles sauber zwischenspeichern (Covers, Daten) und dokumentieren.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger heute: RES-INTAKE 1–4 + RES-SCRN (closed, 353 Spiele). Kein Konflikt.
- Achtung: `index.html` ist handgepflegt (WH-002) — Sektion minimal-invasiv
  im bestehenden Stil ergänzen, i18n (de/en) mitführen.

## Recherche

**Spiele (4):**

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | Yukisawa | teddyaisi | ChatGPT | Verschneites japanisches Dorf: Spaziergang oder Flug über Laternen, Fluss, Bergschrein |
| 2 | Asia I: Bunker City (亚洲一号) | bensouth | ChatGPT | Bunker-Stadt in der dritten Person erkunden (fliegen, landen, zurückkehren) |
| 3 | RMS Titanic: Deck Walk | Lumocraftworks | — | Titanic April 1912: Decks begehen, Inspektionen dokumentiert (begrenzter Beleg bleibt markiert); Code-Repo |
| 4 | Lost Marbles 2 | — | — | 49 Murmeln durch Portale in 16 Welten (OpenGame); Tracking-Parameter entfernt |

**Sektion „Ähnliche Sammlungen" (Footer):**

- Erster Eintrag: **VHC.eu** (Michael Hirsing) — Retro-Spiele-Sammlung, meist
  mit Claude Opus gebaut, dazu Tool-/Lifehack-Bereich; Kontakt:
  Skool-Community „KI-Pionier" (Link vom Owner geliefert, Zitat im Diary).
- Umsetzung: neue `foot-collections`-Sektion im Footer (`index.html`, CSS im
  bestehenden Stil) + i18n-Schlüssel `colTitle`, `colVhc`, `colVhcContact`,
  `colNote` (de/en) — Einladung per DM für weitere Sammlungen.
- Liste ist bewusst einfach gehalten (UL-Liste), weitere Plattformen hängen
  als weitere `<li>`-Zeilen dran.

## Umsetzungs-Schritte

1. [x] Recherche (4/4 Spiele belegt, Titles/Meta-Descriptions extrahiert).
2. [x] 4 Einträge in `games.js` (DE + EN) → **357 Spiele**, IDs/URLs eindeutig.
3. [x] Sektion „Ähnliche Sammlungen" im Footer (index.html + i18n.js, de/en).
4. [x] 4 Screenshots als Cover (asia-i-bunker-city zuletzt; Ladebild, Varianz
   geprüft und belassen — die Seite braucht Nutzerinteraktion).
5. [x] Deploy (Version `10cbc0f6`), Live-Check: 357 Spiele, Sektion live,
   Cover 200.
6. [x] WH-001 (Footer-Struktur), WH-002 (Bestand), Diary, INDEX, LTM;
   Commit + Push.

## Offene Punkte

- asia-i-bunker-city-Cover zeigt die Ladeansicht (SPA braucht Interaktion) —
  kann später durch einen echten Spiel-Screenshot ersetzt werden.
- Weitere Plattformen für die Sektion sammeln sich per DM.

## Abschluss

- Datenbestand 353 → 357 Spiele; Sektion live; Deploy (Version `10cbc0f6`).
- WH-001/WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
