# Vibe Arcade

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/

A playful collection of games built with AI. A single static page with a
three.js background, filters and a local-only modal for adding new games.
No backend, no frameworks.

*Deutsch: [README.de.md](./README.de.md)*

## Features

- Card grid of all games with 3D tilt and a three.js background
- Filters at the top: search, genre, AI model, developer, month added,
  "With code", "With video"
- Sorting: newest, oldest, name, developer
- Clicking a genre, model or developer chip applies the matching filter
- Detail view with description, social links and YouTube embedding
  (loaded only after a click, via `youtube-nocookie.com`)
- **Bilingual UI (i18n):** English is the default on the published site,
  German is available via the language switch (`DE` / `EN`). Locally the page
  defaults to German. UI strings live in `i18n.js`; game descriptions are stored
  in `games.js` as `description` (German) and `descriptionEn` (English).
- **X presence:** follow button in the header and social block in the footer;
  submissions by DM to [@online_dem51647](https://x.com/online_dem51647) or as a
  post with **#vibearcade** (prefilled post button)
- **Local authoring only:** the "Add game" modal, edit/delete, export/import
  and reset are available in local development only. The published Cloudflare
  site has no form and reads directly from `games.js`.

## Start locally

Requirement: Node.js ≥ 18.

```bash
npm install     # once (wrangler as devDependency)
npm run dev     # -> http://localhost:8000
```

The dev server (`tools/dev-server.mjs`) serves the page and **persists changes
directly into `games.js`** via `PUT /api/games` (atomic: `games.js.tmp` →
`games.js`). The status line in the footer shows `Saved to games.js`. Changes
are not committed automatically; commit them yourself when you are ready.

Without Node you can run `python3 -m http.server 8000` — the page works, but
**autosave is unavailable** (no write endpoint). In that case use
**⬇ Export games.js** and replace the file manually.

**Published version (`npm run build` / `deploy`):** the build sets
`<meta name="vibe-arcade-mode" content="prod">`. On the live site local tools
are removed, localStorage is ignored, and every visit shows the current
`games.js`. The page starts in English and can be switched to German.

The page loads three.js (r128) from `cdnjs.cloudflare.com`. For a fully offline
copy, download `three.min.js`, place it in the project and adjust the
`<script>` tag in `index.html`. Without three.js the page still works, only the
background is missing.

## Adding a game (local)

1. Click **＋ Spiel aufnehmen**, fill in the modal. Required fields are game
   name and game URL. The English description is optional (`descriptionEn`),
   used on the English site.
2. **Local (dev server):** `games.js` is updated automatically — no export
   needed; commit afterwards.
3. Without the dev server: **⬇ Export games.js**, put the file into the
   project, commit.
4. **Published site:** no authoring UI. Visitors can suggest games via
   [GitHub Issues](https://github.com/ogerly/vibe-arcade/issues/new?template=spiel-einreichen.yml)
   or [X @online_dem51647](https://x.com/online_dem51647).

Notes:

- Duplicate games (same URL) are rejected.
- **⬆ Import** only adds games whose URL does not exist yet.
- **↺ Reset to games.js** discards local browser changes and reloads the list.
- The dev server binds to `127.0.0.1` only and never serves `.env`, `WORKING/`
  or `tools/`.
- When `games.js` changes, new games are merged into an existing browser state
  automatically (seed signature).

## Preview images

Cards and the detail view show an image automatically if it exists here:

```
public/images/{id}.png
```

`{id}` is the `id` from `games.js` — e.g. `shuto-edenfall` →
`public/images/shuto-edenfall.png`.

- Display: **square** (`aspect-ratio: 1/1`) on cards and in the detail view
  (there limited to `max-height: 340px`); grid from 300 px card width.
- **Optimization:** `npm run build` turns every image into `{id}.webp` at
  600×600 px (cover crop, quality 82) and puts only that file into `dist/`.
  Originals stay in the repo.
- Load order in the browser: `.webp` → `.png` → `.jpg` → `.jpeg`
  (dev uses originals, live uses the optimized WebP).
- If the file is missing, an emoji placeholder is shown. No change to
  `games.js` is needed — the mapping uses the ID only.

## Data format

`games.js` sets `window.GAMES` to a list of objects:

```js
{
  id: "breakwater",                 // unique slug, matches image filename
  name: "Breakwater",
  genre: ["Puzzle"],                // empty = "Unsorted"
  url: "https://…",                 // game link (required)
  developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
  models: ["Claude Fable 5.2"],     // empty = "Unknown"
  code: "https://github.com/…",     // optional
  description: "…",                 // German description (optional)
  descriptionEn: "…",               // English description (optional)
  videos: ["https://www.youtube.com/watch?v=…"],
  added: "2026-12-14"               // date added
}
```

## Internationalization (i18n)

- `i18n.js` holds all UI strings for `de` and `en` plus display mappings for
  terms such as `Strategie` → `Strategy`.
- `index.html` uses `data-i18n*` attributes for static markup and the `t()`
  helper for dynamic text. The selected language is stored in
  `localStorage['vibearcade.lang']`.
- Default language: `en` in the production build, `de` locally.
- Game descriptions: `description` (German) and `descriptionEn` (English);
  the English page falls back to the German text if no English description
  exists.
- README: English (`README.md`) and German (`README.de.md`).

## Blog & Social

- [`social.md`](./social.md) — German blog article about the collection
  including a short X version, usable for blog, newsletter or thread.
- [`PROJEKTE.md`](./PROJEKTE.md) — non-game AI projects (e.g. films, rendering
  experiments), intentionally outside `games.js`.

## Submitting games (community)

Three ways to suggest a game:

1. **X DM** to [@online_dem51647](https://x.com/online_dem51647) — a link is enough.
2. **X post with #vibearcade** — the button on the page opens the composer prefilled.
3. **GitHub issue**: under **Issues → New issue → Spiel einreichen** there is a
   form with the same fields as the modal.

Submitted games are reviewed by the maintainer and added to `games.js`.
The page links these channels at the top (banner) and bottom (footer).

## Deploying (Cloudflare Workers)

Live: **https://vibe-arcade.onlinedemo44.workers.dev/**

Served via **Cloudflare Workers**, not GitHub Pages. GitHub is code storage only.

### Manual

Upload `index.html`, `i18n.js`, `games.js` and `public/` to Cloudflare.
Repeat after every change.

### With Wrangler (recommended)

```bash
npx wrangler login          # once, or set CLOUDFLARE_API_TOKEN
npm run deploy              # builds dist/ and deploys
npm run preview             # local preview via wrangler dev
```

`npm run deploy` runs `tools/build.mjs` first. The build copies **only**
`index.html`, `i18n.js`, `games.js` and `public/` into `dist/`; `wrangler.toml`
points `[assets] directory = "./dist"` there. Therefore `.env`, `WORKING/`
or `tools/` can never be uploaded accidentally.

Required environment variables (in `.env`, not in the repo):
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## Social media

Hashtag suggestions (check availability before use):

- `#VibeArcade` (main label)
- `#MadeWithAI`, `#AIGames`, `#VibeCoding` (reach)

Template for a post about a new game:

```
🕹️ New in Vibe Arcade: <game name>
by <@developer> · built with <model>
<game link>
#VibeArcade #VibeCoding
```

Template for the community call:

```
Built a game with AI? Send us the link.
Name, genre, link, model and a short text are enough.
Reply with #VibeArcade or open an issue: <repo link>
```

## Project structure

```
index.html                    Page (HTML, CSS, JS in one file)
i18n.js                       UI translations (de/en)
games.js                      Game data (description + descriptionEn)
tools/dev-server.mjs          Local server + autosave (writes games.js)
tools/build.mjs               Build -> dist/ (only delivery files)
public/images/                Preview images, filename = id (e.g. shuto-edenfall.png)
wrangler.toml                 Cloudflare Workers configuration
package.json                  Scripts: dev, build, deploy, preview
dist/                         Build output (not versioned)
.github/ISSUE_TEMPLATE/       Submission form
WORKING/                      AAMS documentation
README.md / README.de.md      English / German documentation
```

## License & content

The collected games are works of their respective developers. **No license**
is granted for this content. A license for this repository would cover only
the website itself (code/structure), not the collected content.

**No warranty** is given; correctness of external sources is not guaranteed.
Vibe Arcade is purely a collection.
