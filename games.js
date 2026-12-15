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
    genre: ["Shooter"],
    url: "https://rezait00.github.io/breakwater/",
    developer: { name: "RezAIT00", socials: ["https://github.com/RezAIT00", "https://x.com/CompAcademyVFX"] },
    models: ["GPT Astra 6.3"],
    code: "https://github.com/RezAIT00/breakwater",
    description: "Ich habe ein paar Stunden mit GPT Astra 6.3 herumexperimentiert, um zu sehen, was möglich ist. Es hat auch die Spiel-Engine von Grund auf neu erstellt.",
    videos: ["https://x.com/CompAcademyVFX/status/2132295195505168625/video/1"],
    added: "2026-12-14"
  },
  {
    id: "bloomfall",
    name: "BLOOMFALL",
    genre: ["Shooter"],
    url: "https://claude.ai/artifact/UB4WqkhxheHg9XiMP8q8FJ",
    developer: { name: "", socials: [] },
    models: ["Claude"],
    code: "",
    description: "Zur Feier des Tages habe ich eine neue Karte hinzugefügt: Miami. Sie ist noch in Arbeit, aber ihr könnt sie schon jetzt spielen!",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "saltline",
    name: "Saltline",
    genre: ["Shooter"],
    url: "https://realcodebear.github.io/saltline-fable-5.2/",
    developer: { name: "realcodebear", socials: ["https://github.com/realcodebear"] },
    models: ["Claude Fable 5.2"],
    code: "",
    description: "Sicherheitsabteilung der Hafenbehörde - Das Sicherheitsnetz des Hafens ist außer Kontrolle geraten. Trennen Sie die drei Verbindungen. Erreichen Sie das Boot.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "blacktide",
    name: "Blacktide",
    genre: ["Pirate", "Sea", "Shooter"],
    url: "https://blacktide.ododo1981.chatgpt.site/",
    developer: { name: "ododo1981", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Ein 3D-Seeschlachtspiel für Einzelspieler, in dem du Ruder und Segel eines Piratenschiffs steuerst und dich durch Inselverstecke navigierst. Unterstützt Tastatur-, Maus- und Touchscreen-Steuerung. Duell der schwarzen Segel. Klicke oder drücke die Leertaste, um den Kampf zu starten. A und D zum Drehen, W und S zum Beschleunigen, Maus und Pfeiltasten zum Zielen. Klicke, um eine Salve abzufeuern. C zum Ändern der Perspektive. 1 ist die normale Ansicht, 2 die Draufsicht, 3 die Ansicht zwischen den Wellen, 4 die Ansicht an Deck.",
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
    genre: ["Shooter", "Zombie"],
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
    genre: ["Racing"],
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
    genre: ["Simulation"],
    url: "https://afterlight-piscine-des-ormes.openai.chatgpt.site/",
    developer: { name: "openai", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Spazieren Sie in der goldenen Stunde durch ein verlassenes städtisches Schwimmbad. Hinter dem Filterraum laufen die Duschen noch immer.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "aftershock",
    name: "Aftershock",
    genre: ["Shooter", "Sandbox", "Action"],
    url: "https://www.spawn.co/@mattshumer/aftershock/@ryben/no-time-limit",
    developer: { name: "ryben", socials: ["https://www.spawn.co/@ryben", "https://x.com/mattshumer_"] },
    models: [],
    code: "",
    description: "Demolition ohne Fünf-Minuten-Reset: durch Sweet Hollow, Meridian und weitere Maps mit M60, Timber 9, Vulcain und Rempart – solo oder mit Freunden. Remix von mattshumers „Aftershock“.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "shoguns-return",
    name: "Shoguns Return",
    genre: ["Strategie", "MMO"],
    url: "https://www.spawn.co/@gaba/shoguns-return",
    developer: { name: "gaba", socials: ["https://www.spawn.co/@gaba"] },
    models: [],
    code: "",
    description: "Feudales Japan: Der Thron des Shogun ist leer. Regiere deine Provinz, trainiere Samurai und Ninja, gründe einen Clan – und entscheide, wen du verrätst.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "godspeed",
    name: "GODSPEED ★",
    genre: ["Rhythm", "Sport", "Action"],
    url: "https://www.spawn.co/@aianddesign/godspeed",
    developer: { name: "aianddesign", socials: ["https://www.spawn.co/@aianddesign"] },
    models: [],
    code: "",
    description: "Skate 24 Songs über sechs World-Tour-Distrikte: durch Verkehr carven, Express grind en, Wände fahren, in den Orbit starten. Groove, Drive oder Fever – oder die Herausforderung annehmen.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "sea-worthy",
    name: "Sea Worthy",
    genre: ["Simulation"],
    url: "https://sea-worthy-marina.moistjewel16.chatgpt.site/",
    developer: { name: "moistjewel16", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Krabbenfang-Karriere in den Florida Keys: in Islamorada starten, Aufträge annehmen, Field Guide studieren und die eigene Crew aufbauen.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "astra-vice",
    name: "ASTRA VICE",
    genre: ["Action", "Heist"],
    url: "https://omgaigames.com/g/astra-vice",
    developer: { name: "OMG AI Games", socials: ["https://omgaigames.com/"] },
    models: ["GPT Astra 6.3"],
    code: "",
    description: "Ein Heist geht laut los: Miami, Strandpromenade, restaurierte Art-Deco-Fassaden und LED-Türme im Dunst nach dem Regen. Inés hat ein Prisma für den Brunnen des Viertels entworfen – die Galerie kaufte es und ließ den Platz dunkel. Heute Nacht holt sie es zurück.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "counter-strike-ai-arena",
    name: "Counter-Strike AI Arena",
    genre: ["Shooter"],
    url: "https://cs.dhaiwat.com/",
    developer: { name: "Dhaiwat10", socials: ["https://github.com/Dhaiwat10"] },
    models: ["Eigenes RL-Modell (PPO)"],
    code: "https://github.com/Dhaiwat10/counterstrike-ai",
    description: "15 Runden Counter-Strike 1.6 im Browser, 1 gegen 1 gegen ein KI-Modell. Es sieht nur das gerenderte Bild, reagiert mit 160 ms Verzögerung und spielt ohne Zugriff auf Speicher oder Gegnerposition.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "cardboard-circuit",
    name: "Cardboard Circuit",
    genre: ["Racing", "Arcade"],
    url: "https://hotwheely.miralst.xyz/",
    developer: { name: "miralst", socials: [] },
    models: [],
    code: "",
    description: "Rennen auf der Pappkarton-Bahn mit Nitro, drei Runden pro Lauf. Gegen einen Rivalen antreten, im Sprint den eigenen Rekord schlagen oder online 1 gegen 1 mit Freunden über einen Raumlink fahren.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "project-endurance",
    name: "Project Endurance",
    genre: ["Racing"],
    url: "https://endurance-racing.vercel.app/",
    developer: { name: "Anderson Mancini", socials: [] },
    models: [],
    code: "",
    description: "Kostenloses GT3-Rennen im Browser: auf regennasser Strecke driften, während das Licht wechselt — mit klassischer Musik und echter WebGPU-/Three.js-Grafik.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "glacier-run",
    name: "Glacier Run",
    genre: ["Racing", "Arcade"],
    url: "https://glacier-run.pages.dev/",
    developer: { name: "BloatMonster", socials: [] },
    models: [],
    code: "",
    description: "Tempojagd über den zugefrorenen See: Strecke, Geschwindigkeit und Distanz im Blick, Levels freischalten und die Bestzeit jagen. Originaltitel 冰湖逐光, spielbar in vier Sprachen.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "bayshift-open-roads",
    name: "BayShift • Open Roads",
    genre: ["Racing", "Open World"],
    url: "https://bayshift-open-roads.someshfengade.chatgpt.site/",
    developer: { name: "someshfengade", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Offene Küstenwelt mit 23 Fahrzeugen: Free Roam, Rennen, Taxifahrten, Stunts und Drift bei wechselndem Wetter. Alle Upgrades freigeschaltet, endloses Nitro.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "somewhere-in-the-clouds",
    name: "Somewhere in the Clouds",
    genre: ["Simulation"],
    url: "https://georgevibing.github.io/somewhere-in-the-clouds/",
    developer: { name: "georgevibing", socials: ["https://x.com/georgevibing"] },
    models: [],
    code: "",
    description: "Rundflug über den Old Quay: Schub, Steuer und Trimmung selbst übernehmen, im Autopilot entspannen, reparieren und im Fotomodus Bilder schießen.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "redline-gp",
    name: "Redline GP",
    genre: ["Racing"],
    url: "https://f1.ameeet.dev/",
    developer: { name: "ameeet", socials: [] },
    models: [],
    code: "",
    description: "Formel-Rennen in Sepang direkt im Browser: solo gegen Computerfahrer oder mit bis zu sieben Freunden. Tastatur, Touch oder Controller.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "low-tide",
    name: "LOW TIDE",
    genre: ["Roguelike", "Shooter"],
    url: "https://lowtidemech.vercel.app/",
    developer: { name: "", socials: [] },
    models: [],
    code: "",
    description: "Kalte, überflutete Hafenbucht. Mit dem Bergungs-Mech Teile abschießen, rausziehen und verschwinden, bevor die Flut den Hof holt.",
    videos: [],
    added: "2026-12-14"
  },
  {
    id: "sunwind",
    name: "Sunwind",
    genre: ["Simulation", "Racing"],
    url: "https://sunwind-cycling-h7k9.tokengremlin.chatgpt.site/",
    developer: { name: "tokengremlin", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Mit dem Rad durch das Aurelia-Tal: pedalieren, lenken, im Cruise-Modus rollen lassen oder die Kino-Fahrt starten. Vier Kameraperspektiven, Trail-Karte und wechselnde Landschaften von Windmill Rise bis Cloudfall Meadow.",
    videos: [],
    added: "2026-12-15"
  },
  {
    id: "runner",
    name: "Runner",
    genre: ["Shooter", "Action"],
    url: "https://foundry-shift.vraserx.chatgpt.site/",
    developer: { name: "vraserx", socials: [] },
    models: ["ChatGPT"],
    code: "",
    description: "Foundry Shift: 6 gegen 6 mit sechs Roboter-Klassen auf sechs Arenen. Kern schnappen, Zone halten, Drohne eskortieren oder gefallene Zellen bergen — mit Freunden oder Bots im Browser.",
    videos: [],
    added: "2026-12-15"
  },
  {
    id: "paper-falls",
    name: "Paper Falls",
    genre: ["Action", "Shooter", "Adventure"],
    url: "https://www.spawn.co/@117/paper-falls",
    developer: { name: "117", socials: ["https://www.spawn.co/@117"] },
    models: [],
    code: "",
    description: "Erste-Person-Papierjagd: mit vier gefalteten Waffen von der Konfetti-Kanone bis zur Tinten-Railgun Quallenherden im Sonnenuntergangstal platzen lassen und den Folded Mantis sowie den Paper Leviathan erledigen.",
    videos: [],
    added: "2026-12-15"
  },
  {
    id: "orrow",
    name: "Orrow",
    genre: ["Adventure", "Sandbox"],
    url: "https://www.spawn.co/@j/orrow",
    developer: { name: "j", socials: ["https://www.spawn.co/@j"] },
    models: [],
    code: "",
    description: "Unter schwarzer Sonne hinausreiten. Etwas wartet bereits auf dich.",
    videos: [],
    added: "2026-12-15"
  },
  {
    id: "fernlight-2",
    name: "Fernlight 2",
    genre: ["Puzzle", "Adventure", "Cozy"],
    url: "https://www.spawn.co/@jure/fernlight-2",
    developer: { name: "jure", socials: ["https://www.spawn.co/@jure"] },
    models: [],
    code: "",
    description: "Ein kleiner Farn sucht das Licht: vom Waldboden durch dunkles Holz bis ins Herz der Galaxis — Physikrätsel in lebendigem Licht.",
    videos: [],
    added: "2026-12-15"
  },
  {
    id: "underground-warfare",
    name: "underground warfare 2",
    genre: ["Shooter", "Arena-Brawler", "Action"],
    url: "https://www.spawn.co/@retro/underground-warfare",
    developer: { name: "retro", socials: ["https://www.spawn.co/@retro"] },
    models: [],
    code: "",
    description: "Untergrund-Rapper als Prügel- und Ballerspiel im Browser: Fäuste, Waffen und ein Finisher für jeden Rapper.",
    videos: [],
    added: "2026-12-15"
  }
];
