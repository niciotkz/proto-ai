// Lessons of Proto AI Engineering disciplines. A discipline with lessons is a course: core lessons
// follow its five core topics, a project lesson builds its product layer, and track lessons teach
// the project topic of each direction. The structure, the code and the English material are
// shared by all languages (eng-python-code.ts, eng-db-code.ts, eng-english-code.ts,
// eng-prof-english-code.ts); the text is eng-python.ts, eng-db.ts, eng-english.ts and
// eng-prof-english.ts with their translations in kk/, en/, uz/ and ky/.
// Research and decisions: docs/research/2026-11-engineering-lms.md.
import { dbLessons } from "./eng-db-code";
import { englishLessons } from "./eng-english-code";
import { profEnglishLessons } from "./eng-prof-english-code";
import { pythonLessons } from "./eng-python-code";
import type { EngTrack } from "./engineering-plan";

// A code example. `run: false` shows it without the Run button: it needs a server, a board, the
// internet or PostgreSQL, which the browser does not have. `fails: true` marks an example that is
// meant to stop with an error (reading the error is the point). SQL runs in SQLite on a fresh
// database prepared by `setup` (or the lesson's own `sql` script). Shell commands and file trees
// are `lang: "bash"` or `"text"`; a text in English to read and listen to is `lang: "en"`. A prompt
// (its tags and {{placeholders}} stand out) is `"prompt"`, a request or a schema is `"json"`.
export type EngCode = {
  code: string;
  lang?: "python" | "sql" | "bash" | "text" | "en" | "prompt" | "json";
  run?: false;
  fails?: true;
  setup?: string;
};

export type EngCodeTask = {
  starter: string;
  solution: string;
  // Boolean expressions, one per line, run after the student's code (python-runner.ts and, for
  // SQL, sql-runner.ts).
  check: string;
  // A task of an SQL lesson may start from its own database.
  setup?: string;
};

// A rule a written answer must meet, checked in the browser by src/lib/text-check.ts: every
// phrase is in the answer, at least one of them is, none of these words is, the first word is
// one of these, the length in words is within the range, a phrase occurs at least so many times.
export type EngTextCheck =
  | { all: readonly string[] }
  | { any: readonly string[] }
  | { none: readonly string[] }
  | { starts: readonly string[] }
  | { words: readonly [number, number] }
  | { count: readonly [string, number] };

// A writing task of a language course: the student edits the starter text until it meets the
// rules; the solution is a model answer that meets them too.
export type EngWritingTask = {
  starter: string;
  solution: string;
  rules: readonly EngTextCheck[];
};

export type EngPractice = EngCodeTask | EngWritingTask;

export type EngLessonPlan = {
  id: string;
  kind: "core" | "project" | "track";
  // The core topic a core lesson belongs to (0-based).
  topic?: number;
  // The week of the discipline's plan this lesson teaches (1-based), when lessons follow the plan.
  week?: number;
  track?: EngTrack;
  minutes: number;
  // AI Assessment Scale level for the lesson's own tasks.
  ai: number;
  // An SQL lesson: its prediction, Parsons problem and tasks are SQL, run after this setup script
  // (an empty string starts from an empty database).
  sql?: string;
  // A lesson of a language course: its examples are texts in this language, its Parsons problem
  // orders lines of text and its tasks are writing checked by rules (EngWritingTask), no code.
  language?: "en";
  // One per theory block; null when a block has no code.
  examples: readonly (EngCode | null)[];
  // Read the code, predict what it prints, then run it (PRIMM).
  predict?: { code: string; output: string };
  // A Parsons problem: these lines in the right order.
  parsons?: readonly string[];
  // Tasks checked in the browser: the student's code runs, then `check` runs after it; in a
  // language lesson the student's text is checked against the task's rules.
  practice: readonly EngPractice[];
  // The right option of each quiz question.
  quiz: readonly number[];
};

export type EngLessonText = {
  title: string;
  goal: string;
  // Markdown; each block may be followed by the code example of the same index.
  blocks: readonly { title: string; text: string }[];
  predict?: { question: string; explain: string };
  parsons?: string;
  practice: readonly { task: string; hint: string }[];
  mistakes: readonly string[];
  quiz: readonly { q: string; options: readonly string[]; why: string }[];
  // What goes into the product today.
  layer: string;
};

export type EngLessonTexts = Readonly<Record<string, EngLessonText>>;

export const engLessonPlans: Readonly<Record<string, readonly EngLessonPlan[]>> = {
  python: pythonLessons,
  db: dbLessons,
  english: englishLessons,
  "prof-english": profEnglishLessons,
};
