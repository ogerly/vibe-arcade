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
