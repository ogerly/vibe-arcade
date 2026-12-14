// Vibe Arcade – Spiele-Daten
// Neue Spiele am einfachsten über den Button "+ Spiel aufnehmen" erfassen,
// dann unten "Export" klicken und diese Datei durch die exportierte ersetzen.
//
// Felder:
//   id           eindeutiger Slug
//   name         Name des Spiels
//   genre        Liste, z. B. ["Puzzle"]            (leer = "Unsortiert")
//   url          Link zum Spiel (spielbar)
//   developer    { name, socials: [Links] }
//   models       Liste der KI-Modelle               (leer = "Unbekannt")
//   code         Link zu GitHub / Code (optional)
//   description  Beschreibung (optional)
//   videos       Liste von Video-Links, YouTube wird eingebettet
//   added        Aufnahmedatum (YYYY-MM-DD)
//
// HINWEIS: Entwickler, Modelle und Genres der ersten 12 Einträge sind aus den
// URLs abgeleitet bzw. geschätzt und sollten einmal geprüft werden.

window.GAMES = [
  {
    id: "breakwater",
    name: "Breakwater",
    genre: [],
    url: "https://rezait00.github.io/breakwater/",
    developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00"] },
    models: [],
    code: "https://github.com/RezAIT00/breakwater",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "bloomfall",
    name: "BLOOMFALL",
    genre: [],
    url: "https://claude.ai/artifact/UB4WqkhxheHg9XiMP8q8FJ",
    developer: { name: "", socials: [] },
    models: ["Claude"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "saltline",
    name: "Saltline",
    genre: [],
    url: "https://realcodebear.github.io/saltline-fable-5.2/",
    developer: { name: "realcodebear", socials: ["https://github.com/realcodebear"] },
    models: ["Claude Fable 5.2"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "blacktide",
    name: "Blacktide",
    genre: [],
    url: "https://blacktide.ododo1981.chatgpt.site/",
    developer: { name: "ododo1981", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "procthreetree",
    name: "ProcThreeTree",
    genre: ["Tech-Demo"],
    url: "https://samg-coder.github.io/ProcThreeTree/",
    developer: { name: "SamG-Coder", socials: ["https://github.com/SamG-Coder"] },
    models: [],
    code: "https://github.com/SamG-Coder/ProcThreeTree",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "pocket-arcade",
    name: "Pocket Arcade",
    genre: ["Arcade"],
    url: "https://pocket.openai.chatgpt.site/",
    developer: { name: "openai", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "dex-rubik-cube",
    name: "Dex Rubik Cube",
    genre: ["Puzzle"],
    url: "https://dex-rubik-cube.yanjieze.com/",
    developer: { name: "yanjieze", socials: [] },
    models: [],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "blackrain-last-district",
    name: "Blackrain: Last District",
    genre: [],
    url: "https://blackrain-last-district-7gz.tokengremlin.chatgpt.site/",
    developer: { name: "tokengremlin", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "seaghorse-racing",
    name: "Seaghorse Racing",
    genre: ["Racing"],
    url: "https://seaghorse-racing.klumsy.chatgpt.site/",
    developer: { name: "klumsy", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "sunbreak-skate",
    name: "Sunbreak Skate",
    genre: ["Sport"],
    url: "https://sunbreak-skate-bay.toastydish.chatgpt.site/",
    developer: { name: "toastydish", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "shuto-edenfall",
    name: "Shuto Edenfall",
    genre: [],
    url: "https://shuto-edenfall.tokengremlin.chatgpt.site/",
    developer: { name: "tokengremlin", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "afterlight-piscine-des-ormes",
    name: "Afterlight: Piscine des Ormes",
    genre: [],
    url: "https://afterlight-piscine-des-ormes.openai.chatgpt.site/",
    developer: { name: "openai", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "",
    videos: [],
    added: "2026-12-14"
  }
];
