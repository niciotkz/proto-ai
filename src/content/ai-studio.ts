// «Google AI Studio: от новичка до профи» — a course of the platform of its own, next to Proto AI and
// Proto AI Engineering (/ai-studio, /ai-studio/$lessonId). This file is the skeleton: modules, lesson
// ids and how many practice tasks each lesson has. The server reads it to accept progress marks
// (src/lib/studio-marks.ts), so it stays small. Lesson plans with examples and checks are in
// ai-studio-plan.ts, the text in ai-studio-text.ts and its translations in kk/, en/, uz/ and ky/;
// both load in the browser only (src/lib/studio-load.ts). Sources and decisions:
// docs/research/2026-11-ai-studio-course.md.
import type { EngLessonText, EngTextCheck } from "./eng-lessons";

// Lesson marks live in the progress state under this id (localStorage for guests, lesson_steps for
// accounts): `l:<lesson>` done, `q:<lesson>` quiz passed, `t:<lesson>:<n>` practice task solved.
export const STUDIO_ID = "ai-studio";

export const studioLevels = ["beginner", "basic", "advanced", "pro"] as const;
export type StudioLevel = (typeof studioLevels)[number];

// Five modules of three lessons; the last lesson is the final project. [lesson id, practice tasks].
export const studioModules: readonly {
  id: string;
  level: StudioLevel;
  lessons: readonly (readonly [string, number])[];
}[] = [
  {
    id: "start",
    level: "beginner",
    lessons: [
      ["first-prompt", 2],
      ["prompt-anatomy", 2],
      ["system-instructions", 2],
    ],
  },
  {
    id: "control",
    level: "basic",
    lessons: [
      ["models-thinking", 2],
      ["examples-iteration", 2],
      ["multimodal", 3],
    ],
  },
  {
    id: "tools",
    level: "advanced",
    lessons: [
      ["structured-output", 2],
      ["function-calling", 2],
      ["grounding", 2],
    ],
  },
  {
    id: "apps",
    level: "pro",
    lessons: [
      ["build", 2],
      ["api-keys", 2],
      ["limits-pricing", 2],
    ],
  },
  {
    id: "pro",
    level: "pro",
    lessons: [
      ["safety", 2],
      ["evals", 2],
      ["final-project", 2],
    ],
  },
];

export const studioLessonIds: readonly string[] = studioModules.flatMap((module) =>
  module.lessons.map(([id]) => id),
);

// A writing task's text is in the reader's language: its starter, the model answer and the rules
// that depend on the language (the plan holds the rules every language shares: tags, numbers,
// placeholders, length).
export type StudioTaskText = {
  task: string;
  hint: string;
  starter?: string;
  sample?: string;
  rules?: readonly EngTextCheck[];
};

export type StudioLessonText = Omit<EngLessonText, "practice"> & {
  practice: readonly StudioTaskText[];
};

export type StudioText = {
  // One per module of studioModules.
  modules: readonly { title: string; summary: string }[];
  // What the course gives, shown at the top of /ai-studio (Markdown).
  intro: string;
  lessons: Readonly<Record<string, StudioLessonText>>;
};
