# READ-AGENT — AAMS Einstiegspunkt

Dieses Repository nutzt **AAMS** (Agentic Application Memory Structure),
Contract-Version **AAMS/2.7.0** (Profil `minimal`).

> Dies ist die AAMS-Kern-Datei (tool-neutral, aktualisierbar).
> Projekspezifisches steht in [`PROJEKT-READ.md`](./PROJEKT-READ.md) und wird
> von AAMS-Updates **nie** überschrieben.

## Vertrag

- Manifest: [`.agent.json`](./.agent.json)
- Version: [`.aams-version`](./.aams-version)

## Arbeitsbereich

```
WORKING/
├── WHITEPAPER/     stabile Architektur-/Systemwahrheit (+ INDEX.md)
├── WORKPAPER/      Session-/Task-Dokumente (closed/, observe/, INDEX.md)
├── MEMORY/         Langzeitgedächtnis, ltm-index.md
├── AGENT-MEMORY/   optionaler Vektorspeicher (hier ungenutzt)
├── DIARY/          Zeitindex (YYYY-MM.md)
├── LOGS/           Laufzeit-Logs (nicht versionieren)
├── GUIDELINES/     projektbezogene Regeln
├── TOOLS/          lokale Tool-/Skill-Anpassungen
└── TEAM.md         Roster
```

Discovery: Existiert `WORKSPACE/WORKING/`, wäre dieses der effektive Root.
Hier **nicht** vorhanden → `./WORKING/` ist der Root.

## Session-Protokoll

**Erstzugang (`on_first_entry`)** — nur wenn `WORKING/WORKPAPER/` leer ist:
Struktur anlegen → Projekt erfassen → Whitepapers → MEMORY-Init → System-Check-
Workpaper → Entry-Files → **Abnahme durch Menschen** → Doku indexieren.

**Session-Start:** Version prüfen (`_contract` vs. `.aams-version`) →
`READ-AGENT.md` + `PROJEKT-READ.md` lesen → Memory abfragen → RFL (TOPIC
bestimmen, Widersprüche flaggen) → Workpaper öffnen.

**Session-Ende:** Workpaper abschließen → Whitepapers bei Architekturentscheidung
aktualisieren → Workpaper in Memory übernehmen → nach `closed/` verschieben.

**Update (`on_update`):** nur AAMS-eigene Dateien; Projektdateien und
`PROJEKT-READ.md` bleiben unangetastet.

## Neue Spiele aufnehmen (Projekt-Workflow)

Gilt für jedes neue Spiel — egal ob Link per X (DM oder `#vibearcade`), per
GitHub-Issue oder direkt vorgegeben.

1. **Bild ablegen** (falls vorhanden): `public/images/{id}.png`.
   `{id}` ist die spätere `id` in `games.js`, z. B. `paper-falls` →
   `paper-falls.png`. Erlaubt sind `.png`, `.jpg`, `.jpeg`, `.webp`;
   der Dateiname **muss** der ID entsprechen (Kleinbuchstaben, Bindestriche,
   keine Leerzeichen, keine zusätzlichen Punkte).
   Der Build erzeugt daraus `dist/public/images/{id}.webp` (600×600, quadratisch).
   Fehlt ein Bild, zeigt die Karte den Emoji-Platzhalter.
2. **Recherche:** Ziel-Seite öffnen und belegbare Angaben sammeln: Name,
   Kurzbeschreibung, Entwickler, KI-Modell, Genre, Code-/Social-Links.
   Nichts erfinden — unbekannte Felder bleiben leer (UI zeigt „Unbekannt").
3. **Duplikat prüfen:** gleiche, normalisierte `url` = Duplikat, nicht erneut
   aufnehmen. ID muss ebenfalls eindeutig sein.
4. **Eintrag in `games.js`** ans Ende des Arrays setzen, Schema nach WH-002:

   ```js
   {
     id: "paper-falls",                 // = Bilddateiname
     name: "Paper Falls",
     genre: ["Action", "Shooter"],      // Array, darf leer sein
     url: "https://…",                  // Pflicht, http(s)
     developer: { name: "117", socials: [] },
     models: ["ChatGPT"],               // Array, darf leer sein
     code: "",
     description: "Deutsch, ohne Gendern.",
     descriptionEn: "English, concise.",  // optional, für die öffentliche Seite
     videos: [],
     added: "2026-12-15"                // YYYY-MM-DD
   }
   ```
5. **Prüfen** (Datei muss ohne Fehler laden; IDs/URLs eindeutig; möglichst
   `descriptionEn` mitpflegen):

   ```bash
   node -e "global.window={};require('./games.js');const g=window.GAMES;console.log(g.length,new Set(g.map(x=>x.id)).size,new Set(g.map(x=>x.url)).size)"
   ```

   Beide Zahlen müssen der Anzahl der Spiele entsprechen.
6. **Bauen und ausliefern:** `npm run build` (optimiert die Bilder) und
   `npm run deploy` (Cloudflare Workers). Danach live gegenprüfen:
   `https://vibe-arcade.onlinedemo44.workers.dev/games.js`.
7. **Dokumentieren:** Datenbestand in `WH-002` aktualisieren, Zeile im
   `WORKING/DIARY/YYYY-MM.md` ergänzen, dann committen und pushen.

## Namenskonventionen

- Workpaper: `WP-{YYYY-MM-DD}-{TOPIC}-{SUBTOPIC}-{beschreibung}.md`
- Whitepaper: `WH-{NNN}-{TOPIC}-{beschreibung}.md`
- TOPIC-Tags: ARCH, SPEC, LTM, SEC, BOOT, FLD, RES, MKT, ISS, GOV, EDU

## Guards (beschreibend)

Reihenfolge: `manifest_read` → `workpaper_open` → `authorship_present` → `tools_gated`.

- `manifest_read`: `.agent.json` + `READ-AGENT.md` gelesen.
- `workpaper_open`: offenes Workpaper unter `WORKING/WORKPAPER/`.
- `authorship_present`: BY-Header `BY: {name|—} / {tool} / {model} / {capability}`
  (passiv erkannt, nie erfragt).

## Regeln

- **Nie** Secrets in Workpapers/Whitepapers/Memory/Manifest.
- **Nie** Projektdateien durch AAMS-Operationen überschreiben/löschen.
- Idempotent: `create_if_missing`, `never_delete`.
- Whitepapers sind Wahrheit-in-Zeit und bleiben autorenfrei.
