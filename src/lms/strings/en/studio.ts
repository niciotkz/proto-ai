import { studio as source } from "../studio";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export const studio: (typeof source)["ru"] = {
  nav: { section: "Google AI Studio", course: "From beginner to pro" },
  title: "Google AI Studio: from beginner to pro",
  description:
    "A course from your first prompt in Google AI Studio to a maths teacher's agent: prompts, models, JSON, functions, search, Build, the Gemini API, limits, safety and evaluation.",
  eyebrow: "Platform course",
  catalog: "Platform courses",
  open: "Open the course",
  start: "Start the course",
  continue: "Continue",
  finished: "Course completed",
  lessons: (n: number) => plural(n, "lesson"),
  modules: (n: number) => plural(n, "module"),
  hours: (n: number) => `${n} h`,
  languages: "5 languages",
  done: (done: number, total: number) => `${done} of ${total} done`,
  module: (n: number) => `Module ${n}`,
  levels: {
    beginner: "Beginner",
    basic: "Confident user",
    advanced: "Advanced",
    pro: "Pro",
  },
  project: "Final project",
  tasks: (n: number) => plural(n, "task"),
  practiceTitle: "How the practice works",
  practice: [
    "Prompts are checked by rules right in the browser, code runs in Python with nothing to install.",
    "No API key needed: the course never asks for or stores keys.",
    "A guest's progress stays in the browser; after signing in it moves to the account.",
  ],
  sources: "Sources",
  sourcesNote:
    "Checked against Google's official documentation on 30 November 2026. Models and prices change every 1–2 months, so check the sources before your project.",
  layer: "Into the agent today",
};
