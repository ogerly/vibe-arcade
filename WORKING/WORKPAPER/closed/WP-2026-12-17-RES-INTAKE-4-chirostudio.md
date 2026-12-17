# WP-2026-12-17-RES-INTAKE-4-chirostudio — Spiele-Nachtrag Batch 4 (Chiro Visuals u. a.)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open
- **TOPIC:** RES
- **Datum:** 2026-12-17
- **Auftrag (User):**
  1. fortsembly.com
  2. Chiro Visuals (@chirovisuals, X) — „er hat eine Menge Spiele verlinkt":
     hushwater, blackwater, stickshatter, nightshift, kindle, chimecart,
     vfxplayground2, frogferry (alle *.chirostudio.xyz) + quiethoursjs
     (Open-Source-Isometric-Rooms, Claude Opus 5, reines JS)
  3. hijump.main.jp/coin-legion
  4. samg-coder iso-rpg-engine — **bereits im Bestand** (Batch 2), kein
     neuer Eintrag.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- Vorgänger heute: RES-INTAKE 1–3 + RES-SCRN, alle closed (340 Spiele).
  Kein Konflikt.

## Recherche

| # | Spiel | Entwickler | Modell | Notiz |
|---|---|---|---|---|
| 1 | Fortsembly | Amiro (@Amirobtw) | GPT Astra 6.3 | Fortnite-artiges Bau-und-Kampf-Spiel in Assembly/C++ (laut Entwickler ~3 h, ~1 MB WebAssembly), Quick Match, 1v1, Lobby, Mobile |
| 2 | Hushwater: The River Elder | Chiro Visuals | — | „Wir schicken Laternen zu den Toten. Heute Nacht hat eine geantwortet." |
| 3 | Blackwater: The Crossing | Chiro Visuals | GPT Astra 6.3 | Erste-Person-Ruderfahrt über stürmischen See zum Leuchtturm (Tripo 3.5/H3.5) |
| 4 | Stickshatter | Chiro Visuals | Gemini 4 Neon | Stickman-Shooter mit Schrotflinte |
| 5 | Night Shift | Chiro Visuals | Gemini 4 Neon | Zombie-Wellen, 3 Uhr nachts, Pflegekraft (Tripo 3.5) |
| 6 | Kindle | Chiro Visuals | MiniMax M4 | Tiere in den Korb heben und heimtragen |
| 7 | Chime Cart | Chiro Visuals | Gemini 4 Neon | Karren durch wechselnde Landschaften, Tag/Nacht |
| 8 | VFX Playground 2 | Chiro Visuals | — | Three.js-VFX-Spielplatz |
| 9 | Frog Ferry | Chiro Visuals | Gemini 4 Neon | Frösche per Boot über den Teich setzen |
| 10 | Quiet Hours | Chiro Visuals (achrefelouafi) | Claude Opus 5 | Isometrische Räume, reines JS ohne Engine, Klänge in Echtzeit; Repo: achrefelouafi/QuietHours |
| 11 | Dune Carom | Chiro Visuals | Gemini 4 Neon | Über Dünen segeln, Murmeln gegen Ketten (aus dem X-Profil) |
| 12 | Lightwire | Chiro Visuals | Gemini 4 Neon | Wochenend-Spiel, Gemini 4 Neon + Tripo 3.5; Genre unbekannt (einziger Eintrag ohne Genre) |
| 13 | Coin Legion | HiJump | — | Japanisches Coin-Pusher-RPG (Münzen werfen, Abenteurer beschwören, Boss) |

Hinweise: Die chirostudio-Subdomains scheitern bei Node-fetch/curl am TLS-Handshake — Chrome mit `--ignore-certificate-errors` erreicht sie. `iso-rpg-engine` (SamG-Coder) war bereits im Bestand (Batch 2).

## Umsetzungs-Schritte

1. [x] Recherche (X-Profil @chirovisuals via Spiegel-Server ausgewertet, alle 13 Links belegt).
2. [x] 13 Einträge in `games.js` (DE + EN) → **353 Spiele**, IDs/URLs eindeutig.
3. [x] Screenshots für alle 13 neuen Einträge (Chrome headless; chirostudio nur mit `--ignore-certificate-errors`).
4. [x] Deploy (Version `90500e67`), Live-Check: 353 Spiele live (Edge-Cache verzögerte den ersten Check).
5. [x] WH-002, Diary, INDEX, LTM; Commit + Push.

## Offene Punkte

- Lightwire ohne Genre/Spieldetails (nur der Tweet belegt das Projekt selbst).

## Abschluss

- Datenbestand 340 → 353 Spiele; Deploy live geprüft (Version `90500e67`).
- WH-002 aktualisiert; Memory-Ingest erledigt; Workpaper nach `closed/`.
