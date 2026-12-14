# AGENTS.md

Brücke zwischen AAMS und AGENTS.md-kompatiblen Tools (offene Konvention).

Dieses Projekt folgt **AAMS/2.7.0**. Verbindliche Einstiegspunkte:

1. [`READ-AGENT.md`](./READ-AGENT.md) — AAMS-Kern (Struktur, Session-Protokoll, Guards)
2. [`PROJEKT-READ.md`](./PROJEKT-READ.md) — projektspezifische Regeln (Vibe Arcade)
3. [`.agent.json`](./.agent.json) — Manifest/Vertrag

Arbeitsbereich: [`WORKING/`](./WORKING/) (Whitepaper, Workpaper, Memory, Diary).

## Kurzregeln

- Vor Schreibzugriffen: Manifest + Entry-Files gelesen, offenes Workpaper vorhanden.
- Bestehende Projektdateien nicht ohne Auftrag verändern/löschen.
- Keine Secrets in Doku/Logs/Memory.
- Whitepaper = stabile Wahrheit (nach Abnahme); Workpaper = Session-Dokument.
- Sprache: Deutsch.
