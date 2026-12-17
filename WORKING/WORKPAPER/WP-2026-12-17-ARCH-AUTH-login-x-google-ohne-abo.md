# WP-2026-12-17-ARCH-AUTH-login-x-google-ohne-abo — Login mit X/Google ohne Abo-Kosten (Planung)

- **BY:** — / opencode / qwen/qwen3.8-27b / lokal
- **Status:** open (Planung, wartet auf Owner-Entscheidung)
- **TOPIC:** ARCH
- **Datum:** 2026-12-17
- **Auftrag (User):** Login mit X und Google planen — **es dürfen keine
  Abo-Kosten anfallen**, sonst eine andere Lösung.
- **Vorgänger:** WP-2026-12-17-RES-INTAKE 1–4 (closed). Diese Planung ist die
  Voraussetzung für WP-2026-12-17-ARCH-VOTE-voting-rangliste.

## Guard-Status

| Check | Status |
|---|---|
| `manifest_read` | ✅ gelesen (Session-Kontext) |
| `workpaper_open` | ✅ dieses Workpaper |
| `authorship_present` | ✅ BY-Header oben |
| `tools_gated` | nur Doku, keine Projektänderungen nötig |

## Ist-Zustand (belegt)

- Produktion ist eine **statische Seite** auf Cloudflare Workers
  (WH-001/WH-003): read-only, kein Account, kein localStorage. Der Worker
  liefert Assets aus `dist/` aus — eigene `/api/…`-Routen sind im selben
  Worker ohne Zusatzkosten ergänzbar.
- Secrets-Praxis: `.env` lokal, Workers-Secrets live (PROJEKT-READ → Sicherheit).
- Der Server kennt keine Nutzer; `games.js` bleibt die Datenwahrheit.

## Vorgabe: keine Abo-Kosten

Ausschluss-Kriterium ist jede fest monatliche Gebühr oder ein Free-Tier mit
MAU-Grenze, der bei Wachstum in ein Abo umschlägt. Nutzungsabhängige Kosten
innerhalb von Gratis-Kontingenten sind zulässig (siehe Kosten unten).

## Varianten

### A. Eigene OAuth 2.0 im Worker (Empfehlung)

- **Login:** Direkt gegen X (OAuth 2.0, Authorization Code + PKCE) und
  Google (OAuth 2.0/OpenID Connect). Beide Anbieter verlangen **keine
  Gebühr** für Authentifizierung (X Free Tier deckt Login ab; Google OAuth
  ist gratis). Nötig: App-Registrierung mit Redirect-URI
  `https://vibe-arcade.onlinedemo44.workers.dev/auth/callback/{x|google}`.
- **Session:** nach dem Callback ein eigenes, signiertes HttpOnly-Cookie
  (HMAC-SHA256 über `user_id + exp`, WebCrypto im Worker). Kein
  Session-Store nötig (stateless) — Logout = Cookie verwerfen.
- **Speicher:** Cloudflare **D1** (SQLite, Gratis-Kontingente) für
  `users` (nur Anbieter-ID, Name, Avatar-URL) und später `votes`
  (siehe Schwester-Workpaper). KV als Alternative für Sessions/Cache.
- **Vorteile:** keine Drittanbieter-Abhängigkeit, keine Abo-Falle, läuft im
  bestehenden Worker. **Nachteile:** eigener Code für OAuth-Flow
  (Aufwand einmalig, gering).

### B. Passkeys/WebAuthn („andere Lösung", Fallback)

- Login ohne X/Google: Passkey-Registrierung im Browser (WebAuthn) —
  komplett gratis, kein Fremdanbieter, keine Secrets bei Social-Plattformen.
- **Nachteil:** UX-Vertrautheit (X/Google-Button ist bekannter); Kombination
  mit A möglich („oder mit Passkey fortfahren").

### C. GitHub OAuth (Zusatz, nicht Ersatz)

- Ebenfalls gratis, für die Zielgruppe (KI-Game-Entwickler) passend. Kann
  neben X/Google als dritter Button aufgenommen werden.

### D. Auth-Dienste (Clerk, Auth0, Supabase, Firebase) — nicht empfohlen

- Clerk/Auth0: Free-Tier mit MAU-Grenzen → abo-artig bei Wachstum
  (Vorgabe verletzt).
- Supabase/Firebase: Großzügige Gratis-Tiers, aber Vendor-Lock-in und
  Kosten jenseits der Quote — nur wählen, falls A nicht umsetzbar wäre.

## Kosten (Gratis-Kontingente, Stand 2026-12)

| Posten | Kontingent (gratis) | Abo? |
|---|---|---|
| Cloudflare Workers | 100.000 Requests/Tag | nein (jenseits: pay-as-you-go) |
| Cloudflare D1 | 5 Mio. Zeilen-Lese/Tag, 5 GB | nein |
| X OAuth 2.0 (Login) | Authentifizierung gratis | nein |
| Google OAuth | gratis | nein |

## Sicherheit

- Secrets (X/Google Client-Secrets) nur als Workers-Secrets bzw. `.env`
  lokal — **niemals** in Doku/Memory/Repo (PROJEKT-READ).
- `state` + PKCE gegen CSRF, HttpOnly + Secure + SameSite=Lax, kurze
  Lebensdauer, Rate-Limit auf Callback-Routen.
- Datenschutz: nur Anbieter-ID, Name, Avatar speichern; kein Tracking;
  DSGVO-Hinweis (Login ist freiwillig, Voting funktioniert ohne Account
  nicht — Seite aber schon).

## Umsetzungs-Schritte (nach Freigabe)

1. [ ] App-Registrierungen: X Developer Portal (Owner-X-Account nötig) und
   Google Cloud Console (Owner-Google-Account); Redirect-URIs eintragen.
2. [ ] WorkersSecrets setzen (`X_CLIENT_SECRET`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`).
3. [ ] Worker erweitern: `/auth/login/{x|google}`, `/auth/callback/{x|google}`,
   `/auth/logout`, Session-Cookie, `users`-Tabelle in D1.
4. [ ] UI: Login-Button im Header (X, Google, optional Passkey), Logout,
   Avatar-Anzeige; PROD-Modus: UI-Buttons nur bei vorhandenem API-Endpunkt.
5. [ ] Tests: Login-Flow beide Anbieter, Cookie-Ablauf, Rate-Limit.

## Offene Fragen (an den Owner)

- X-Developer-Account und Google-Cloud-Projekt über wen registriert?
- Zusätzlich GitHub-Button (C) und/oder Passkey-Fallback (B)?
- Cookie-Domain: nur workers.dev oder spätere Eigen-Domain berücksichtigen?
