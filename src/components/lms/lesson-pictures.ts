// The 3D scenes of the lessons drawn in the style of the presentation, and where each one stands.
// They are transparent renders (src/assets/lesson-art/*.webp) in the blue, white and grey of the
// slides and carry no words, so every language shows the same pictures. The entries of `lessonArt`
// follow the order of the lesson's text: a picture moves together with the line it stands by.

// Width and height of every file, so the page keeps its place while the pictures load.
const sizes = {
  blocks: [297, 300],
  books: [414, 300],
  broken: [288, 300],
  bulb: [254, 300],
  bullseye: [529, 560],
  change: [315, 300],
  chats: [281, 300],
  clip: [215, 300],
  closed: [134, 128],
  company: [223, 300],
  crystal: [221, 300],
  data: [227, 300],
  expert: [273, 300],
  folder: [314, 300],
  gauge: [404, 300],
  go: [249, 300],
  guess: [301, 300],
  hero: [622, 600],
  hourglass: [194, 300],
  iceberg: [407, 480],
  inbox: [297, 300],
  interview: [289, 300],
  invite: [331, 300],
  laptop: [347, 300],
  market: [363, 300],
  money: [496, 300],
  nextstep: [308, 300],
  notes: [354, 300],
  open: [134, 128],
  order: [338, 300],
  papers: [301, 300],
  past: [310, 300],
  pin: [205, 300],
  podium: [329, 300],
  polite: [293, 300],
  quizb: [324, 300],
  repeat: [315, 300],
  report: [218, 300],
  rule: [222, 300],
  search: [404, 300],
  shield: [232, 300],
  signpost: [249, 300],
  stop: [202, 300],
  stopwatch: [251, 300],
  target: [320, 300],
  teacher: [310, 300],
  validate: [256, 300],
  warning: [323, 300],
  watchful: [522, 300],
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

// One infographic of the theory.
export type FigureArt = {
  // A scene per item of the figure, in its order; for a comparison, the bad side and the good one;
  // for a time strip and a chain, the one scene beside them.
  items?: readonly PictureName[];
  // A scene on the upper edge of the sheet.
  top?: PictureName;
  // Bars: the first group is drawn as twenty organisations per row, and its percent counts the
  // closed ones or those still open.
  units?: readonly ("closed" | "open")[];
  // Formula: a case told in parts, marks on a scale, or one phrase.
  look?: "case" | "marks" | "phrase";
  // Formula: the number of a part that is drawn large.
  numbers?: readonly (string | null)[];
};

// One slide of the lesson's own presentation.
export type SlideArt = {
  // The one large scene of the slide, or the one beside its heading.
  scene?: PictureName;
  // A scene per item, in the order of the slide's text; for a comparison, the bad side and the good.
  items?: readonly PictureName[];
};

export type LessonArt = {
  hero: PictureName;
  goal: PictureName;
  outcome: PictureName;
  // In the order of the theory blocks that have a figure.
  figures: readonly FigureArt[];
  // One per step of the lesson: on the route, at the step's heading and in the student's project.
  steps: readonly PictureName[];
  // The block after the steps.
  tools: PictureName;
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

const route = ["notes", "podium", "invite", "interview", "signpost"] as const;

export const lessonArt: Readonly<Partial<Record<string, LessonArt>>> = {
  // Профессиональная проблема и CustDev.
  "m1-l1": {
    hero: "hero",
    goal: "bullseye",
    outcome: "clip",
    figures: [
      { top: "target", units: ["closed", "closed", "open"] },
      { items: ["search", "validate", "market", "company"] },
      { items: route },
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
    steps: route,
    tools: "books",
    sections: {
      order: "order",
      tasks: "change",
      project: "folder",
      checklist: "clip",
      terms: "books",
      templates: "report",
      deck: "teacher",
      mistakes: "warning",
      quiz: "quizb",
    },
    deck: [
      { scene: "hero" },
      { scene: "target" },
      { items: ["search", "validate", "market", "company"] },
      { items: ["target", "bullseye"] },
      { items: route },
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
};
