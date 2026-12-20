# WP-2026-12-20-ARCH-XCARD-dynamische-og-tags — Variante 1: pro-Spiel-Vorschau für X-Cards

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** closed (umgesetzt 2026-12-20)
- **TOPIC:** ARCH
- **Datum:** 2026-12-20
- **Auftrag (User):** Variante 1 umsetzen — der Cloudflare Worker prüft bei
  `?spiel={id}` und injiziert dynamische `og:`/`twitter:`-Tags in das HTML:
  Titel, Beschreibung, `og:image` = `public/images/{id}.webp` (Cover).
  Jede geteilte Spiel-Link-Karte soll das eigene Cover + Name + Beschreibung
  zeigen.
- **Vorgänger:** WP-2026-12-17-ARCH-UI-hintergrund-teilen-deeplink (closed) —
  dort als „Ausbau-Stufe 2" offen; WH-001 „Bekannte Grenzen" dokumentiert.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (.agent.json + PROJEKT-READ.md) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | erfüllt |

## RFL-Notiz

- ARCH-UI (closed 18.12.) definierte Share-Text + Deep-Link `?spiel={id}`;
  OG-Ausbau war dort bewusst offen. Keine Konflikte.
- Deploy bleibt `npm run deploy` (build → wrangler); neu: Worker-Skript
  `worker.js` + generiertes `games-data.mjs` (Build-Artefakt, gitignored).

## Entscheidungen

- Worker-Script statt Pages/Redirects: bleibt im bestehenden
  Assets-Binding, `env.ASSETS.fetch()` liefert die Seite, Worker injiziert.
- Spiele-Daten für den Worker: `games-data.mjs` (id, name, description,
  descriptionEn) wird vom Build aus `games.js` generiert (keine Handpflege,
  kein drittes Datenformat).
- Beschreibung in der Card: `descriptionEn` bevorzugt (Seite startet auf
  Englisch), Fallback `description`.
- Sicherheit: ID-Whitelist (klein, `[a-z0-9-]`) + Existenz-Check gegen
  `games-data.mjs`; Meta-Tags HTML-escapt.
- Injizierte Antworten: `Cache-Control: no-cache` (je Spiel eigene HTML-
  Variante, keine Edge-Cache-Vermischung).
- Keine statischen og:-Tags für die nackte Startseite (sonst Doppel-Tags mit
  der Injektion bei `?spiel=`) — bleibt als Option offen.

## Umsetzungs-Schritte

1. [x] Workpaper (open).
2. [x] `worker.js`: og:-Injektion für `/` + `/index.html` mit `?spiel={id}`
   (og:* + twitter:* explizit, HTML-Escapes, `no-cache`).
3. [x] `tools/build.mjs`: `games-data.mjs` generieren (465 Einträge).
4. [x] `wrangler.toml`: `main` + Assets-Binding + `run_worker_first` (Asset-
   Priorität war der Grund, warum der Worker anfangs nie lief);
   `.gitignore` um `games-data.mjs` ergänzt.
5. [x] Build, Test (5 Local-Fälle: 2 gültige IDs, unbekannte ID, ohne
   spiel, Injection-Versuch `<script>` — alle OK), Deploy, Live-Checks:
   `?spiel=little-city`/`hearth-levy`/`rupture` → korrekte og:/twitter:-Tags
   mit eigenem Cover; unbekannte/keine ID → unverändert; index/games.js/
   Cover liefern 200.
6. [x] WH-001 (Grenzen: entfernt, Designentscheidung ergänzt), WH-003
   (Deployment: Worker-Skript), Diary, INDEX, LTM; Workpaper nach closed/;
   Commit + Push.

## Offene Punkte

- Startseiten-OG (statisches Basis-Cover ohne `?spiel=`) — bewusst nicht
  mitgemacht (sonst Doppel-og-Tags mit der Injektion); auf Wunsch folgt.
- X-Crawler-Akzeptanz: Tags sind Standard-konform (og:* + twitter:* mit
  `summary_large_image`), finale Karten-Ansicht von Xs Renderer abhängig.

## Abschluss

- Umgesetzt und live geprüft (Versionen `27c61f97` → `e9b5e139`):
  `?spiel={id}` liefert pro-Spiel-`og:`/`twitter:`-Tags mit Cover;
  alle anderen Requests unverändert.
- WH-001 + WH-003 aktualisiert; Memory-Ingest erledigt; Workpaper nach
  `closed/`.
