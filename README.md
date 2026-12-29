# Vibe Arcade

<a href="https://vibe-arcade.onlinedemo44.workers.dev/"><img src="assets/readme-hero.svg" alt="Vibe Arcade — AI-built games, play in your browser" width="100%"></a>

**A curated collection of games built with AI — every one playable right in
your browser. No download, no account, no paywall.**

**Live:** https://vibe-arcade.onlinedemo44.workers.dev/ ·
**X:** [@online_dem51647](https://x.com/online_dem51647) ·
**Hashtag:** #VibeArcade

*Deutsch: [README.de.md](./README.de.md)*

## The collection

**1227 games · 32 genres · 828 developers** (as of 2026-12-29).
The latest additions — every tile opens the game directly on the live page:

<!-- grid:start -->
| [![One Bowl](https://github.com/ogerly/vibe-arcade/raw/master/public/images/one-bowl.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=one-bowl) | [![Bread and Bolts](https://github.com/ogerly/vibe-arcade/raw/master/public/images/bread-and-bolts.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=bread-and-bolts) | [![A Day in Tang Chang'an](https://github.com/ogerly/vibe-arcade/raw/master/public/images/a-day-in-changan.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=a-day-in-changan) | [![MOON RALLY](https://github.com/ogerly/vibe-arcade/raw/master/public/images/moon-rally.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=moon-rally) |
| [![QUICKSLOPE](https://github.com/ogerly/vibe-arcade/raw/master/public/images/quickslope.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=quickslope) | [![Asshole Magpie](https://github.com/ogerly/vibe-arcade/raw/master/public/images/asshole-magpie.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=asshole-magpie) | [![Travelers](https://github.com/ogerly/vibe-arcade/raw/master/public/images/travelers.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=travelers) | [![Project Backdoor](https://github.com/ogerly/vibe-arcade/raw/master/public/images/project-backdoor.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=project-backdoor) |
| [![Drive](https://github.com/ogerly/vibe-arcade/raw/master/public/images/drive-colooooors.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=drive-colooooors) | [![Fortress: A B-17 Air Battle, 1943–1945](https://github.com/ogerly/vibe-arcade/raw/master/public/images/b17-fortress.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=b17-fortress) | [![Spoorboek](https://github.com/ogerly/vibe-arcade/raw/master/public/images/spoorboek.jpg)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=spoorboek) | [![Запоріжжя](https://github.com/ogerly/vibe-arcade/raw/master/public/images/zaporizhzhia.png)](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=zaporizhzhia) |

➡️ **[All 1227 games](https://vibe-arcade.onlinedemo44.workers.dev)**
<!-- grid:end -->

## How it works

One static page, zero backend: the game data lives in
[`games.js`](./games.js), the UI in [`index.html`](./index.html). Browse the
cards, filter by genre, AI model, developer or month, search, and hit play —
the game opens in a new tab. Every game has a **share button for X**: it
links the game, tags the developer (`@handle`) and always carries
**#VibeArcade**. Deep links like
[`?spiel=mad-steez`](https://vibe-arcade.onlinedemo44.workers.dev/?spiel=mad-steez)
open the game's page automatically.

## Submitting a game

1. **X DM** to [@online_dem51647](https://x.com/online_dem51647) — a link is enough
2. **X post with #VibeArcade** — the share button on the site opens the composer
3. **GitHub issue** with the
   [submission form](https://github.com/ogerly/vibe-arcade/issues/new?template=spiel-einreichen.yml)
   (label `new`)

Then the maintainer does the rest: research, entry in `games.js` with cover
image and German/English description, build and deploy. The issue is closed
once the game is live.

## The site in detail

<details>
<summary><b>Features</b></summary>

- Card grid with cover images (600×600 WebP, auto-optimized at build time)
- Filters: search, genre, AI model, developer, month added, "With code",
  "With video" — clicking any chip applies the matching filter
- Sorting: newest, oldest, name, developer
- Detail view with description, social links and YouTube embedding
  (loaded only after a click, via `youtube-nocookie.com`)
- Share button per game (X intent, pre-filled text + deep link)
- Deep links `?spiel={id}` open the game page directly
- Bilingual UI (i18n): English default on the live site, German available —
  UI strings in `i18n.js`, descriptions in `games.js`
  (`description` German, `descriptionEn` English)
- "Similar collections" section: other curators collecting AI games
  (e.g. [VHC.eu](https://vhc.eu/), [SkyBench](https://skybench.advancedsuperintelligence.workers.dev/))
- Local authoring only: the "Add game" modal, edit/delete, export/import and
  reset exist in local development only; the live site is read-only

</details>

<details>
<summary><b>Data format (<code>games.js</code>)</b></summary>

```js
window.GAMES = [{
  id: "breakwater",                 // unique slug, matches image filename
  name: "Breakwater",
  genre: ["Shooter"],               // empty = "Unsorted"
  url: "https://…",                 // game link (required)
  developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
  models: ["GPT Astra 6.3"],        // empty = "Unknown"
  code: "https://github.com/…",     // optional
  description: "…",                 // German description (optional)
  descriptionEn: "…",               // English description (optional)
  videos: ["https://www.youtube.com/watch?v=…"],
  added: "2026-12-14"               // date added
}];
```

Cover images follow the convention `public/images/{id}.png|jpg|webp`
(filename = id); the build turns them into 600×600 WebP tiles.

</details>

<details>
<summary><b>Run & deploy (for developers)</b></summary>

Requires Node.js ≥ 18.

```bash
npm install     # once (wrangler as devDependency)
npm run dev     # -> http://127.0.0.1:8000, autosave writes games.js
npm run deploy  # builds dist/ and deploys to Cloudflare Workers
```

- The dev server persists changes directly into `games.js`
  (`PUT /api/games`, atomic). Without Node, `python3 -m http.server` works
  but has no autosave — use **⬇ Export games.js** instead.
- The live site is read-only (`vibe-arcade-mode=prod` meta tag, set by the
  build): no forms, no localStorage, straight from `games.js`.
- Deployment: Cloudflare Workers (`wrangler.toml` → `dist/`); GitHub is code
  storage only. Secrets live in `.env` (never committed).
- Regenerate the cover grid above: `node tools/readme-grid.mjs`
  (optional count argument, default 12).
- Project structure: `index.html` (page), `i18n.js` (translations),
  `games.js` (data), `tools/` (dev server, build, grid), `public/images/`
  (covers), `WORKING/` (AAMS documentation).

</details>

## Similar collections

- **[VHC.eu](https://vhc.eu/)** — retro-games collection by Michael Hirsing,
  mostly built with Claude Opus, plus a tool & lifehack section.
  Contact: [KI-Pionier community (Skool)](https://www.skool.com/@michael-hirsing-5530?g=ki-pionier-community)
- **[SkyBench](https://skybench.advancedsuperintelligence.workers.dev/)** —
  an AI 3D world benchmark: 70+ live worlds, blind battles and an Elo
  ranking. Like-minded, not an official partner.
- **[NoGame Studio](https://nogamestudio.xyz/)** — a directory of 300
  open-source repos for making games (engines, Godot, Unity, Unreal, AI
  agent skills, pixel art, physics, netcode) — with 22 playable reference
  games and starter packs. Like-minded, not an official partner.
  Contact: [X (@defileo)](https://x.com/defileo)

## License & content

The collected games are works of their respective developers. **No license**
is granted for this content. A license for this repository would cover only
the website itself (code/structure), not the collected content.

**No warranty** is given; correctness of external sources is not guaranteed.
Vibe Arcade is purely a collection.
