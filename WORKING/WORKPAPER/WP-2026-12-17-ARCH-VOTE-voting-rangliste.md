# WP-2026-12-17-ARCH-VOTE-voting-rangliste — Voting nach Login + Rangliste (Planung)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open (Planung, wartet auf Owner-Entscheidung)
- **TOPIC:** ARCH
- **Datum:** 2026-12-17
- **Auftrag (User):** 1) Voting der Spiele **nach Login**; 2) eine Rangliste
  der beliebtesten Spiele.
- **Voraussetzung:** WP-2026-12-17-ARCH-AUTH-login-x-google-ohne-abo
  (Login-Planung, Variante A: eigene OAuth im Worker + D1).

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | nur Doku, keine Projektänderungen nötig |

## Prinzip

Die Seite bleibt **statisch ladbar**: ohne JS-API-Antwort funktioniert alles
bisherige weiter. Voting und Rangliste sind ein Progressive-Enhancement —
der bestehende Worker (`wh-003`/WH-004) bekommt wenige `/api/…`-Routen,
dieselbe Domain, kein neuer Dienst, kein Abo.

## Datenmodell (D1)

```sql
CREATE TABLE votes (
  game_id  TEXT NOT NULL,
  user_id  TEXT NOT NULL,          -- Anbieter-ID aus dem Login, gehasht
  voted_at INTEGER NOT NULL,       -- Unix-Sekunden
  PRIMARY KEY (game_id, user_id)
);
CREATE INDEX idx_votes_game ON votes(game_id);
```

- **Ein Votum pro Spiel und Nutzer** (Primärschlüssel erzwingt es),
  änderbar (Upsert) und löschbar — kein Mehrfach-Voten, kein Kauf.
- Optional `vote_history` für Missbrauchs-Analyse (erst bei Bedarf).

## API (im bestehenden Worker)

| Route | Verhalten |
|---|---|
| `POST /api/games/{id}/vote` | nur mit gültiger Session; Upsert; Antwort: neue Summe |
| `DELETE /api/games/{id}/vote` | Votum zurückziehen |
| `GET /api/games/votes?ids=…` | Aggregat je Spiel (Anzahl), für Karten/Detail |
| `GET /api/top?limit=50` | Rangliste: `GROUP BY game_id ORDER BY COUNT(*) DESC` |

- Rate-Limit (z. B. 60 Anfragen/Minute/Nutzer), Voice-Check: `game_id` muss
  in `window.GAMES` existieren (sonst 404).
- Cache: `/api/top` im Worker 5 Minuten cachen (KV oder in-memory) —
  schont D1-Kontingente, Rangliste darf leicht versetzt sein.

## UI

- **Vote-Button** (Herz) auf Karte und in der Detailansicht:
  nicht eingeloggt → Button öffnet Login (siehe AUTH-Workpaper);
  eingeloggt → Klick stimmt ab, erneut Klick zieht zurück.
- **Zähler** am Button (Social Proof), Tooltip „abgestimmt".
- **Sortierung/Filter** „Beliebteste" neben den bestehenden Filtern —
  lädt `/api/top` und sortiert clientseitig um.
- **Ranglisten-Ansicht:** Abschnitt „Top 50 der Community" (Platz, Cover,
  Name, Stimmenzahl, Link) — zusätzlich zum Filter für einen schnellen Blick.

## Missbrauchs-Schutz

- Login-Pflicht (1 Stimme pro Spiel), Rate-Limit, `user_id` nur gehasht in
  der DB, Cloudflare Turnstile (gratis) optional beim ersten Votum, falls
  Bots auffallen.

## Datenschutz

- Gespeichert wird: gehashte Anbieter-ID, `game_id`, Zeitpunkt. Kein
  Klartext-Profil, keine E-Mails. DSGVO: Login freiwillig; Hinweis im
  Footer („Abstimmungen sind pseudonym"); Löschwunsch → Zeile löschen.

## Aufwand (Schätzung)

| Schritt | Umfang |
|---|---|
| D1-Bindung + Migration | klein |
| 4 API-Routen + Session-Check (AUTH-WP) | mittel |
| UI: Button, Zähler, Filter, Ranglisten-Abschnitt | mittel |
| Tests + Rate-Limit + Cache | klein |

Gesamt: ein Arbeitstag-Einsatz, keine laufenden Kosten (Gratis-Kontingente,
kein Abo).

## Offene Fragen (an den Owner)

- **Voting-Form:** Like (1 Klick, empfohlen — simpel) oder Sterne (1–5)?
- Zeigen wir Stimmenzahlen öffentlich (Social Proof) oder nur die Reihenfolge?
- Rangliste immer sichtbar (Abschnitt über den Filtern) oder als eigener Reiter?
- Englische Seite: „Community favorites" als Label ok?
