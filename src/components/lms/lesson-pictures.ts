// The 3D scenes of the lessons drawn in the style of the presentation, and where each one stands.
// They are transparent renders (src/assets/lesson-art/*.webp) in the blue, white and grey of the
// slides and carry no words, so every language shows the same pictures. The entries of `lessonArt`
// follow the order of the lesson's text: a picture moves together with the line it stands by.

// Width and height of every file, so the page keeps its place while the pictures load.
const sizes = {
  agent: [679, 600],
  agents: [389, 300],
  aichat: [254, 300],
  alarm: [410, 300],
  arch: [774, 600],
  barrier: [475, 300],
  blocks: [297, 300],
  board: [635, 600],
  books: [414, 300],
  branch: [150, 300],
  brief: [232, 300],
  broken: [288, 300],
  build: [325, 300],
  bulb: [254, 300],
  bullseye: [529, 560],
  calc: [285, 300],
  camera: [372, 300],
  card: [249, 300],
  change: [315, 300],
  chats: [281, 300],
  chip: [284, 300],
  cityhall: [309, 300],
  clip: [215, 300],
  closed: [134, 128],
  code: [320, 300],
  company: [223, 300],
  conveyor: [407, 300],
  crash: [293, 300],
  critic: [458, 300],
  crowd: [280, 300],
  crystal: [221, 300],
  data: [227, 300],
  delegate: [832, 600],
  dented: [232, 300],
  deploy: [288, 300],
  dice: [522, 300],
  dollars: [432, 300],
  domino: [380, 300],
  drop: [314, 300],
  equal: [324, 300],
  expert: [273, 300],
  finder: [334, 300],
  flask: [200, 300],
  flow: [375, 300],
  folder: [314, 300],
  fork: [313, 300],
  funnel: [381, 480],
  gap: [508, 560],
  gauge: [404, 300],
  gavel: [358, 300],
  gears: [334, 300],
  git: [326, 300],
  go: [249, 300],
  goldset: [347, 300],
  guard: [978, 600],
  guess: [301, 300],
  hero: [622, 600],
  hourglass: [194, 300],
  hurdle: [304, 300],
  iceberg: [407, 480],
  inbox: [297, 300],
  inject: [338, 300],
  interview: [289, 300],
  invite: [331, 300],
  juicer: [173, 300],
  keys: [215, 300],
  kinds: [279, 300],
  laptop: [347, 300],
  layers: [340, 300],
  lifebuoy: [306, 300],
  llm: [731, 600],
  locked: [236, 300],
  loop: [331, 300],
  loss: [393, 300],
  market: [363, 300],
  mask: [324, 300],
  matrix: [297, 300],
  maze: [367, 300],
  mic: [171, 300],
  money: [496, 300],
  narrow: [466, 300],
  nextstep: [308, 300],
  notes: [354, 300],
  open: [134, 128],
  order: [338, 300],
  papers: [301, 300],
  parcels: [356, 300],
  passport: [463, 520],
  past: [310, 300],
  patent: [245, 300],
  pause: [288, 300],
  phrase: [364, 300],
  pierced: [270, 300],
  pile: [254, 300],
  pin: [205, 300],
  plan: [406, 300],
  plug: [400, 300],
  podium: [329, 300],
  polite: [293, 300],
  proof: [629, 600],
  proving: [839, 600],
  quizb: [324, 300],
  readme: [232, 300],
  repeat: [315, 300],
  repo: [832, 600],
  report: [218, 300],
  revert: [143, 300],
  rights: [346, 300],
  rule: [222, 300],
  scan: [297, 300],
  search: [404, 300],
  server: [252, 300],
  shield: [232, 300],
  siege: [441, 300],
  signpost: [249, 300],
  skew: [337, 300],
  split: [216, 300],
  stamp: [296, 300],
  stop: [202, 300],
  stopwatch: [251, 300],
  store: [301, 300],
  stub: [541, 300],
  suv: [372, 300],
  tape: [422, 300],
  target: [320, 300],
  teacher: [310, 300],
  tokens: [458, 300],
  tool: [263, 300],
  track: [389, 300],
  tutor: [326, 300],
  unique: [352, 300],
  unlocked: [317, 300],
  validate: [256, 300],
  venn: [482, 480],
  video: [363, 300],
  wand: [289, 300],
  warning: [323, 300],
  watchful: [522, 300],
  wide: [491, 300],
  wipe: [288, 300],
  wire: [363, 300],
} as const;

export type PictureName = keyof typeof sizes;

const files = import.meta.glob<string>("../../assets/lesson-art/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

export function picture(name: PictureName) {
  const [width, height] = sizes[name];
  return { src: files[`../../assets/lesson-art/${name}.webp`], width, height };
}

// Where the numbers of the three conditions stand on the scene `venn`, in percent of its size.
export const vennSpots = [
  { left: "50%", top: "17%" },
  { left: "19%", top: "66%" },
  { left: "82%", top: "63%" },
] as const;

// One infographic of the theory.
export type FigureArt = {
  // A scene per item of the figure, in its order (a matrix: per row); for a comparison, the bad
  // side and the good one; for a time strip, a chain, a funnel and three conditions, the one scene
  // beside them.
  items?: readonly PictureName[];
  // A scene on the upper edge of the sheet.
  top?: PictureName;
  // Bars: the first group is drawn as twenty organisations per row, and its percent counts the
  // closed ones or those still open.
  units?: readonly ("closed" | "open")[];
  // Bars: every percent is drawn as a hundred balls, one for each thing counted.
  hundred?: true;
  // Bars: those that run the other way from zero, by their place in the group. Each bar has a
  // scene then.
  against?: readonly number[];
  // Bars: each is the least that passes, so it is drawn as a bar to clear, with a scene under it.
  floor?: true;
  // Equation: every count is drawn as that many cards, and what they make holds them all. With a
  // scene, the cards are that scene.
  counted?: true;
  // Funnel: the first two counts are two sets and the third is what they share (found, there to
  // find, found rightly).
  overlap?: true;
  // Matrix: attacks before the fixes and after them. A mark is a shield: whole, cracked or broken.
  shields?: true;
  // Route: who takes each stop, for the icon of its tag. Chain: who does the work of each block;
  // the chain is then a way through the blocks, and its scenes are what goes in, the blocks and
  // what comes out.
  by?: readonly ("person" | "agent" | "code" | "model")[];
  // Formula: a case told in parts, marks on a scale, one phrase, parts that grow from each other,
  // ideas inside one another, the parts of one whole around it (its scene first, then one per
  // part), a conversation of two sides (one scene per side), a loop with its exit (the scene of
  // the loop and that of the exit), one row of a record (a scene per column), the layers of an app
  // (browser, server, model, database), the tables of its database or a winding way through the
  // parts (a scene for each and one for its goal).
  look?:
    | "case"
    | "marks"
    | "phrase"
    | "growth"
    | "nest"
    | "hub"
    | "talk"
    | "loop"
    | "row"
    | "layers"
    | "tables"
    | "trail";
  // Formula: the number of a part that is drawn large, with the one it turns into («43 → 26»).
  numbers?: readonly (string | null)[];
  // Matrix: the criteria its conclusion is about, and the scene of that conclusion.
  focus?: readonly number[];
  end?: PictureName;
  // Cards: the first one is the aim and stands on a blue plate, the others guard it.
  main?: true;
  // Cards: the note of each one says what it must not do.
  ban?: true;
  // Cards: the states of one screen. Each is drawn as a phone with its note on it.
  screens?: readonly ("loading" | "empty" | "error" | "done")[];
};

// One slide of the lesson's own presentation.
export type SlideArt = {
  // The one large scene of the slide, or the one beside its heading or its conclusion.
  scene?: PictureName;
  // A scene per item, in the order of the slide's text: for a comparison, the bad side and the good;
  // for a sum, every value; for a claim, the claim, what it rests on and the quotes; for one large
  // number, the facts beside it that are not percents.
  items?: readonly PictureName[];
  // One large number: the percents are drawn as a hundred balls each, not as twenty shops.
  hundred?: true;
  // Cards: the first one is the aim and stands on a blue plate, the others guard it.
  main?: true;
};

export type LessonArt = {
  hero: PictureName;
  goal: PictureName;
  outcome: PictureName;
  // In the order of the theory blocks that have a figure.
  figures: readonly FigureArt[];
  // One per step of the lesson: on the route, at the step's heading and in the student's project.
  steps: readonly PictureName[];
  // The block after the steps, in a lesson that has one.
  tools?: PictureName;
  sections: Readonly<
    Record<
      | "order"
      | "tasks"
      | "project"
      | "checklist"
      | "terms"
      | "templates"
      | "deck"
      | "mistakes"
      | "quiz",
      PictureName
    >
  >;
  // One per slide of the lesson's presentation (src/content/proto-slides.ts).
  deck: readonly SlideArt[];
};

// The parts every lesson has look the same in all of them, so a student finds them at once.
const sections: LessonArt["sections"] = {
  order: "order",
  tasks: "change",
  project: "folder",
  checklist: "clip",
  terms: "books",
  templates: "report",
  deck: "teacher",
  mistakes: "warning",
  quiz: "quizb",
};

// The steps of a lesson keep their scenes from its route to its presentation.
const custdev = ["notes", "podium", "invite", "interview", "signpost"] as const;
const analogues = ["card", "phrase", "finder", "matrix", "gap"] as const;
const novelty = ["unique", "rights", "tape", "flask", "passport"] as const;
const llm = ["tokens", "laptop", "guess", "shield", "kinds"] as const;
const agent = ["fork", "blocks", "tool", "loop", "flow"] as const;
const risks = ["warning", "podium", "shield", "inject", "gavel"] as const;
const workplace = ["folder", "git", "phrase", "past", "passport"] as const;
const tasks = ["blocks", "podium", "books", "build", "papers"] as const;
const mvp = ["plan", "nextstep", "calc", "wire", "track"] as const;
const checks = ["hurdle", "goldset", "conveyor", "siege", "stamp"] as const;
const levels = ["chip", "data", "layers", "wand", "papers"] as const;
// The six parts of an agent: model, instructions, tools, knowledge, loop and guards.
const parts = ["chip", "papers", "tool", "books", "loop", "barrier"] as const;

export const lessonArt: Readonly<Partial<Record<string, LessonArt>>> = {
  // Профессиональная проблема и CustDev.
  "m1-l1": {
    hero: "hero",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { top: "target", units: ["closed", "closed", "open"] },
      { items: ["search", "validate", "market", "company"] },
      { items: custdev },
      {
        look: "case",
        items: ["teacher", "papers", "hourglass", "stopwatch", "repeat"],
        numbers: [null, null, null, "40", "12"],
      },
      { items: ["laptop", "expert", "watchful", "chats"] },
      { look: "marks", items: ["repeat", "money", "blocks", "data", "gauge", "shield"] },
      { items: ["papers", "report", "crystal"] },
      { items: ["polite", "past"] },
      { items: ["stopwatch"] },
      { items: ["guess", "clip"] },
      { items: ["iceberg"] },
      { look: "phrase", items: ["inbox", "broken", "nextstep"] },
      { items: ["go", "change", "stop"] },
    ],
    steps: custdev,
    tools: "books",
    sections,
    deck: [
      { scene: "hero" },
      { scene: "target" },
      { items: ["search", "validate", "market", "company"] },
      { items: ["target", "bullseye"] },
      { items: custdev },
      { items: ["teacher", "papers", "hourglass", "stopwatch", "repeat"] },
      { items: ["laptop", "expert", "watchful", "chats"] },
      { scene: "podium", items: ["papers", "report", "crystal"] },
      { items: ["polite", "past"] },
      { scene: "stopwatch" },
      { items: ["chats", "stopwatch", "hourglass", "shield"] },
      { scene: "iceberg" },
      { items: ["inbox", "broken", "nextstep"] },
      { items: ["go", "change", "stop"] },
      { items: ["teacher", "interview"] },
      { scene: "bullseye" },
    ],
  },
  // Формулировка проблемы и анализ аналогов.
  "m1-l2": {
    hero: "board",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["maze", "shield"] },
      { look: "growth", items: ["card", "phrase", "fork", "kinds", "matrix", "gap"] },
      { items: analogues },
      { items: ["stopwatch", "papers", "hourglass", "money", "loss"] },
      {
        look: "case",
        items: ["teacher", "papers", "broken", "stopwatch"],
        numbers: [null, null, null, "40"],
      },
      { items: ["narrow", "wide", "bullseye"] },
      { items: ["tutor", "tool", "laptop", "pause"] },
      { items: ["store", "code", "patent", "report", "chats"] },
      { items: ["funnel"] },
      {
        items: ["laptop", "expert", "scan", "tutor", "aichat", "equal"],
        focus: [0, 1, 4],
        end: "gap",
      },
      { items: ["venn"] },
    ],
    steps: analogues,
    sections,
    deck: [
      { scene: "board" },
      { scene: "podium", items: ["juicer", "hourglass"] },
      { items: ["maze", "shield"] },
      { items: analogues },
      { items: ["teacher", "papers", "stopwatch", "iceberg", "chats", "bullseye"] },
      { items: ["stopwatch", "papers", "hourglass", "hourglass", "money", "loss"] },
      { items: ["teacher", "papers", "broken", "stopwatch"] },
      { items: ["warning", "change"] },
      { items: ["narrow", "wide", "bullseye"] },
      { items: ["tutor", "tool", "laptop", "pause"] },
      { items: ["store", "code", "patent", "report", "chats"] },
      { scene: "funnel" },
      { scene: "gap", items: ["laptop", "expert", "scan", "tutor", "aichat", "equal"] },
      { scene: "venn" },
      { items: ["gap", "matrix", "expert", "teacher"] },
      { items: ["finder", "interview"] },
      { scene: "gap" },
    ],
  },
  // Новизна, права и гипотеза.
  "m1-l3": {
    hero: "proof",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { top: "flask", hundred: true },
      { look: "growth", items: ["unique", "rights", "tape", "flask", "barrier", "passport"] },
      { items: novelty },
      { items: ["venn"] },
      { items: ["market", "unique"] },
      { look: "case", items: ["aichat", "broken", "stopwatch", "matrix"] },
      { items: ["unlocked", "locked"] },
      { items: ["stopwatch", "teacher", "tape"] },
      {
        look: "case",
        items: ["tutor", "stopwatch", "drop", "gears", "barrier"],
        numbers: [null, null, "43 → 26", null, "> 34"],
      },
      { items: ["stopwatch", "scan", "shield"], main: true },
      { items: ["go", "gauge", "stop"] },
      { items: ["card", "matrix", "unique", "flask", "passport"] },
      { items: ["interview", "gap", "flask", "build", "bullseye"] },
    ],
    steps: novelty,
    sections,
    deck: [
      { scene: "proof" },
      { items: ["flask"], hundred: true },
      { items: ["maze", "shield"] },
      { items: novelty },
      { scene: "venn" },
      { items: ["market", "unique"] },
      { items: ["aichat", "broken", "stopwatch", "matrix"] },
      { items: ["unlocked", "locked"] },
      { items: ["stopwatch", "teacher", "tape", "broken", "papers", "gauge"] },
      { items: ["papers", "interview", "stopwatch", "report"] },
      { items: ["tutor", "stopwatch", "drop", "gears", "barrier"] },
      { items: ["tutor", "stopwatch", "tape", "bullseye", "gears"] },
      { items: ["stopwatch", "scan", "shield"], main: true },
      { items: ["go", "gauge", "stop"] },
      { items: ["card", "matrix", "unique", "flask", "passport"] },
      { items: ["card", "gap", "unique", "rights", "flask", "tape"] },
      { items: ["flask", "passport"] },
      { scene: "passport" },
    ],
  },
  // Искусственный интеллект и LLM.
  "m2-l1": {
    hero: "llm",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["gavel", "aichat", "guess"] },
      { look: "nest", items: levels },
      { items: llm },
      { top: "aichat" },
      { items: ["crystal", "past", "tokens", "dice"] },
      { items: ["company"] },
      { items: ["books", "polite", "repeat", "kinds"], focus: [2], end: "search" },
      { items: ["books", "scan", "guess"] },
      { items: ["broken", "matrix", "code", "teacher"], focus: [2], end: "shield" },
      { items: ["papers", "camera", "mic"] },
      { items: ["venn"] },
    ],
    steps: llm,
    sections,
    deck: [
      { scene: "llm" },
      { scene: "gavel", items: ["aichat", "guess"] },
      { items: ["maze", "shield"] },
      { items: levels },
      { items: llm },
      { scene: "aichat" },
      { items: ["crystal", "past", "tokens", "dice"] },
      { items: ["chip", "laptop", "company", "code"] },
      { items: ["guess", "shield"] },
      { items: ["books", "scan", "guess"] },
      { items: ["warning"] },
      { scene: "shield", items: ["broken", "matrix", "code", "teacher"] },
      { items: ["papers", "camera", "mic"] },
      { scene: "venn" },
      { items: ["flask", "notes"] },
      { scene: "build" },
    ],
  },
  // От модели к агенту. The lesson has no presentation of its own yet.
  "m2-l2": {
    hero: "agent",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["loss", "wipe"] },
      { look: "hub", items: ["build", ...parts] },
      { items: agent },
      { items: ["aichat", "flow", "build", "agents"], focus: [2], end: "scan" },
      { items: parts },
      { items: ["funnel"] },
      { look: "talk", items: ["laptop", "chip"] },
      { look: "loop", items: ["loop", "stop"] },
      { items: ["bulb", "tutor", "validate", "agent"] },
      { items: ["mask", "order", "broken"], by: ["code", "agent", "agent"] },
    ],
    steps: agent,
    sections,
    deck: [],
  },
  // Риски и ответственность. The lesson has no presentation of its own yet.
  "m2-l3": {
    hero: "guard",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["keys", "stop"] },
      { items: ["data", "phrase", "guess", "scan", "report", "teacher"] },
      { items: risks },
      { items: ["inject", "unlocked", "rights", "guess"] },
      { items: ["broken", "card", "inject", "money"] },
      { items: ["warning", "locked"] },
      { items: ["broken", "card", "inject"] },
      { items: ["shield", "warning", "unlocked"] },
      { items: ["flask", "mask", "passport"] },
      { items: ["passport", "gauge", "aichat", "gavel"] },
    ],
    steps: risks,
    sections,
    deck: [],
  },
  // Рабочее место: Codex и Git. The lesson has no presentation of its own yet.
  "m2-l4": {
    hero: "repo",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["wipe", "lifebuoy", "crash"] },
      { items: ["phrase", "git", "camera", "inbox", "scan", "deploy"] },
      { items: workplace },
      { items: ["aichat", "code", "gears"] },
      { items: ["branch"] },
      { items: ["bullseye", "books", "barrier", "laptop", "clip"] },
      { items: ["go", "change", "stop"] },
      { items: ["revert"] },
      { items: ["git", "gears", "keys", "deploy"] },
      { items: ["llm", "build", "scan", "warning", "data", "report"] },
    ],
    steps: workplace,
    sections,
    deck: [],
  },
  // Контекст, задания, делегирование. The lesson has no presentation of its own yet.
  "m2-l5": {
    hero: "delegate",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["crystal", "polite", "stopwatch"], against: [2] },
      { look: "loop", items: ["loop", "git"] },
      { items: tasks },
      { items: ["split"] },
      { counted: true },
      { items: ["guess", "brief"] },
      {
        look: "hub",
        items: ["phrase", "expert", "bullseye", "books", "barrier", "card", "clip"],
      },
      { items: ["plug", "fork", "stop"] },
      {
        items: ["order", "flow", "code", "scan", "git"],
        by: ["person", "agent", "agent", "person", "person"],
      },
      { items: ["target", "broken", "wipe", "parcels", "domino"] },
      { look: "row", items: ["repeat", "phrase", "inbox", "change", "clip", "camera"] },
    ],
    steps: tasks,
    sections,
    deck: [],
  },
  // Архитектура и MVP. The lesson has no presentation of its own yet.
  "m2-l6": {
    hero: "arch",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["crowd", "video"] },
      { look: "layers", items: ["laptop", "server", "chip", "data"] },
      { items: mvp },
      { items: ["venn"] },
      {
        items: ["papers", "mask", "order", "broken", "scan", "teacher", "report"],
        by: ["code", "code", "model", "code", "person"],
      },
      { items: ["laptop", "server", "data", "locked"], ban: true },
      { items: ["aichat", "flow", "books", "build", "critic", "agents"] },
      { items: ["aichat", "loop", "papers", "repeat", "dollars"] },
      {
        items: ["hourglass", "inbox", "warning", "matrix"],
        screens: ["loading", "empty", "error", "done"],
      },
      { items: ["stub", "chip", "deploy", "proof"] },
      { look: "tables", items: ["teacher", "mask", "scan", "card"] },
      { look: "hub", items: ["readme", "bullseye", "go", "phrase", "barrier", "chip"] },
    ],
    steps: mvp,
    sections,
    deck: [],
  },
  // Проверка и тестирование. The lesson has no presentation of its own yet.
  "m2-l7": {
    hero: "proving",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { items: ["suv", "cityhall", "goldset"] },
      {
        look: "trail",
        items: ["hurdle", "goldset", "conveyor", "gauge", "siege", "loop", "stamp"],
      },
      { items: checks },
      { items: ["broken", "target", "phrase", "matrix"], floor: true },
      { items: ["gears", "gauge", "teacher", "loop"] },
      { counted: true },
      { overlap: true },
      {
        items: ["inject", "unlocked", "signpost", "card", "skew", "pile", "guess"],
        shields: true,
      },
      { items: ["alarm"], counted: true },
    ],
    steps: checks,
    sections,
    deck: [],
  },
};
