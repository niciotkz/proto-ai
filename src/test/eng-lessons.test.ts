// Lessons of Proto AI Engineering disciplines: the plans in src/content/eng-lessons.ts (Python,
// Databases and SQL, General English, Professional English) and their text in five languages, which lessons a student takes and
// how marks count. The code of the examples and the practice checks is run in a real interpreter
// (Python 3 with its sqlite3 module) when it is written, not here; the writing tasks of the English
// courses are checked here, because their rules run in plain TypeScript (src/lib/text-check.ts).
import { describe, expect, it } from "vitest";

import { dbText as enDb } from "@/content/en/eng-db";
import { englishText as enEnglish } from "@/content/en/eng-english";
import { profEnglishText as enProfEnglish } from "@/content/en/eng-prof-english";
import { pythonText as enPython } from "@/content/en/eng-python";
import { dbText as ruDb } from "@/content/eng-db";
import { englishText as ruEnglish } from "@/content/eng-english";
import { engProjectBasis } from "@/content/eng-materials";
import { profEnglishText as ruProfEnglish } from "@/content/eng-prof-english";
import { engLessonPlans, type EngLessonText, type EngLessonTexts } from "@/content/eng-lessons";
import { pythonText as ruPython } from "@/content/eng-python";
import { engPlan, engTracks, planById } from "@/content/engineering-plan";
import { dbText as kkDb } from "@/content/kk/eng-db";
import { englishText as kkEnglish } from "@/content/kk/eng-english";
import { profEnglishText as kkProfEnglish } from "@/content/kk/eng-prof-english";
import { pythonText as kkPython } from "@/content/kk/eng-python";
import { dbText as kyDb } from "@/content/ky/eng-db";
import { englishText as kyEnglish } from "@/content/ky/eng-english";
import { profEnglishText as kyProfEnglish } from "@/content/ky/eng-prof-english";
import { pythonText as kyPython } from "@/content/ky/eng-python";
import { dbText as uzDb } from "@/content/uz/eng-db";
import { englishText as uzEnglish } from "@/content/uz/eng-english";
import { profEnglishText as uzProfEnglish } from "@/content/uz/eng-prof-english";
import { pythonText as uzPython } from "@/content/uz/eng-python";
import {
  courseProgress,
  findLesson,
  hasLessons,
  lessonState,
  lessonsFor,
  loadLessonTexts,
  nextLessonInProgram,
  otherTrackLessons,
  reviewSources,
} from "@/lib/eng-lessons";
import { coursePage, lessonPage } from "@/lib/eng-pages";
import { SEMESTER_WEEKS } from "@/lib/eng-syllabus";
import { disciplineProgress, engineeringTexts, type EngProfile } from "@/lib/engineering";
import { isEngineeringMark } from "@/lib/engineering-marks";
import { checkText } from "@/lib/text-check";

const locales = ["kk", "en", "uz", "ky"] as const;
const courses = ["python", "db", "english", "prof-english"] as const;
type Course = (typeof courses)[number];
const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
const python = engLessonPlans["python"]!;
const english = engLessonPlans["english"]!;
const profEnglish = engLessonPlans["prof-english"]!;
// A discipline that has a syllabus and no lessons yet.
const plain = engPlan.find((plan) => !(plan.id in engLessonPlans))!;
// The site loads one course in one language at a time (loadLessonTexts); the tests compare all five.
const lessonTexts: Record<"ru" | (typeof locales)[number], Record<Course, EngLessonTexts>> = {
  ru: {
    python: ruPython,
    db: ruDb,
    english: ruEnglish,
    "prof-english": ruProfEnglish,
  },
  kk: {
    python: kkPython,
    db: kkDb,
    english: kkEnglish,
    "prof-english": kkProfEnglish,
  },
  en: {
    python: enPython,
    db: enDb,
    english: enEnglish,
    "prof-english": enProfEnglish,
  },
  uz: {
    python: uzPython,
    db: uzDb,
    english: uzEnglish,
    "prof-english": uzProfEnglish,
  },
  ky: {
    python: kyPython,
    db: kyDb,
    english: kyEnglish,
    "prof-english": kyProfEnglish,
  },
};

// Every string of a lesson text with its path, to compare languages leaf by leaf.
function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, `${path}.${key}`));
  }
  return [];
}

// The numbers a lesson mentions, outside its code: translations keep every one of them.
const numbers = (text: EngLessonText) =>
  leaves(text)
    .flatMap(([, value]) => value.replace(/`[^`]*`/g, "").match(/\d+/g) ?? [])
    .sort();

describe("Proto AI Engineering lessons: plan", () => {
  it("are written for Python, Databases and SQL, General and Professional English", () => {
    expect(Object.keys(engLessonPlans)).toEqual([...courses]);
    for (const id of courses) {
      expect(planById.has(id), id).toBe(true);
      expect(hasLessons(id), id).toBe(true);
    }
    expect(hasLessons(plain.id)).toBe(false);
  });

  it.each(courses)("%s covers every core topic, its directions and the product layer", (id) => {
    const lessons = engLessonPlans[id]!;
    const ids = lessons.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
    const topics = new Set(lessons.filter((l) => l.kind === "core").map((l) => l.topic));
    expect([...topics].sort()).toEqual([0, 1, 2, 3, 4]);
    // A course whose projects follow the product type teaches each direction; General English
    // follows the industry (eng-materials.ts), and its project lesson serves them all.
    expect(
      lessons
        .filter((l) => l.kind === "track")
        .map((l) => l.track)
        .sort(),
    ).toEqual(engProjectBasis[id] === "track" ? [...engTracks].sort() : []);
    expect(lessons.filter((l) => l.kind === "project")).toHaveLength(1);
  });

  it.each(courses)(
    "%s gives each lesson worked examples, practice with checks and a quiz",
    (id) => {
      for (const lesson of engLessonPlans[id]!) {
        expect(lesson.examples.length, lesson.id).toBeGreaterThanOrEqual(2);
        expect(lesson.practice.length, lesson.id).toBeGreaterThanOrEqual(1);
        for (const task of lesson.practice) {
          expect(task.solution, lesson.id).not.toBe(task.starter);
          if ("rules" in task) {
            // A model answer meets its rules, and the starter does not pass by itself.
            expect(checkText(task.solution, task.rules), lesson.id).toEqual([]);
            expect(checkText(task.starter, task.rules).length, lesson.id).toBeGreaterThan(0);
          } else {
            expect(task.check.trim(), lesson.id).not.toBe("");
          }
        }
        expect(lesson.quiz.length, lesson.id).toBeGreaterThanOrEqual(2);
        expect(lesson.minutes, lesson.id).toBeGreaterThan(0);
        // Core code lessons go from a prediction to writing code; Parsons puzzles have lines to order.
        if (lesson.kind === "core" && !lesson.language) {
          expect(lesson.predict, lesson.id).toBeDefined();
        }
        if (lesson.parsons) expect(lesson.parsons.length, lesson.id).toBeGreaterThanOrEqual(3);
        // An SQL example runs on a database: the lesson's own or one the example brings.
        for (const example of lesson.examples) {
          if (example?.lang !== "sql" || example.run === false) continue;
          expect(lesson.sql !== undefined || example.setup !== undefined, lesson.id).toBe(true);
        }
      }
    },
  );

  it.each(courses)("%s sets the AI level of its lessons from the discipline", (id) => {
    // The core follows the discipline's level for its own tasks and the project lesson the level of
    // its product layer (engineering-plan.ts); a direction lesson lies between the two.
    const [core, layer] = planById.get(id)!.ai;
    for (const lesson of engLessonPlans[id]!) {
      if (lesson.kind === "core") expect(lesson.ai, lesson.id).toBe(core);
      if (lesson.kind === "project") expect(lesson.ai, lesson.id).toBe(layer);
      expect(lesson.ai, lesson.id).toBeGreaterThanOrEqual(core);
      expect(lesson.ai, lesson.id).toBeLessThanOrEqual(layer);
    }
  });

  it("gives Databases and SQL and both English courses one core lesson per row of the plan", () => {
    for (const id of ["db", "english", "prof-english"] as const) {
      const lessons = engLessonPlans[id]!;
      const core = lessons.filter((l) => l.kind === "core");
      // Fifteen rows, three per core topic; a two-semester course gives each row two weeks.
      expect(core.map((l) => l.week)).toEqual(
        Array.from({ length: SEMESTER_WEEKS }, (_, i) => i + 1),
      );
      for (const lesson of core) expect(lesson.topic, lesson.id).toBe(((lesson.week! - 1) / 3) | 0);
      expect(lessons.filter((l) => l.kind !== "core").every((l) => l.week === undefined)).toBe(
        true,
      );
    }
    // Python has more core lessons than rows of a module plan: its lessons have no week.
    expect(python.every((l) => l.week === undefined)).toBe(true);
  });

  it("teaches English with English texts and writing tasks, not code", () => {
    for (const lesson of [...english, ...profEnglish]) {
      expect(lesson.language, lesson.id).toBe("en");
      expect(lesson.sql, lesson.id).toBeUndefined();
      expect(lesson.predict, lesson.id).toBeUndefined();
      expect(
        lesson.examples.every((example) => example?.lang === "en"),
        lesson.id,
      ).toBe(true);
      expect(
        lesson.practice.every((task) => "rules" in task),
        lesson.id,
      ).toBe(true);
    }
    // The other courses teach code: no writing tasks there.
    for (const id of ["python", "db"] as const) {
      const tasks = engLessonPlans[id]!.flatMap((lesson) => lesson.practice);
      expect(tasks.some((task) => "rules" in task)).toBe(false);
    }
  });
});

describe("Proto AI Engineering lessons: checking a written answer", () => {
  it("finds phrases regardless of case, spacing and the kind of apostrophe", () => {
    expect(checkText("Let’s  SEE it", [{ all: ["let's see"] }])).toEqual([]);
    expect(checkText("Fix it", [{ all: ["Fix", "test"] }])).toEqual([
      { kind: "all", items: ["test"] },
    ]);
    expect(checkText("Could we?", [{ any: ["could we", "maybe"] }])).toEqual([]);
  });

  it("forbids whole words only, but punctuation anywhere", () => {
    expect(checkText("A bigger set", [{ none: ["big"] }])).toEqual([]);
    expect(checkText("A big set", [{ none: ["big"] }])).toEqual([{ kind: "none", items: ["big"] }]);
    expect(checkText("Export fails!", [{ none: ["!"] }])).toEqual([{ kind: "none", items: ["!"] }]);
  });

  it("checks the first word and the length in words", () => {
    expect(checkText("## Usage\nRun it", [{ starts: ["usage"] }])).toEqual([]);
    expect(checkText("The tool", [{ starts: ["Use"] }])).toEqual([
      { kind: "starts", items: ["Use"] },
    ]);
    expect(checkText("One two three", [{ words: [4, 9] }])).toEqual([
      { kind: "words", count: 3, min: 4, max: 9 },
    ]);
  });
});

describe("Proto AI Engineering lessons: text", () => {
  function checkShape(course: Course, locale: string, text: EngLessonTexts) {
    const plans = engLessonPlans[course]!;
    const ru = lessonTexts.ru[course];
    expect(Object.keys(text).sort(), locale).toEqual(plans.map((l) => l.id).sort());
    for (const plan of plans) {
      const own = text[plan.id]!;
      const source = ru[plan.id]!;
      const at = `${course} ${locale} ${plan.id}`;
      // One theory block per example (an example may be null), one text per practice task.
      expect(own.blocks, at).toHaveLength(plan.examples.length);
      expect(own.practice, at).toHaveLength(plan.practice.length);
      expect(own.quiz, at).toHaveLength(plan.quiz.length);
      expect(own.mistakes, at).toHaveLength(source.mistakes.length);
      expect(Boolean(own.predict), at).toBe(Boolean(plan.predict));
      expect(Boolean(own.parsons), at).toBe(Boolean(plan.parsons));
      own.quiz.forEach((question, i) => {
        expect(question.options, `${at} quiz ${i}`).toHaveLength(source.quiz[i]!.options.length);
        expect(plan.quiz[i], `${at} answer ${i}`).toBeLessThan(question.options.length);
        expect(new Set(question.options).size, `${at} quiz ${i}`).toBe(question.options.length);
      });
    }
  }

  it.each(courses)("%s has the same shape in all five languages", (course) => {
    checkShape(course, "ru", lessonTexts.ru[course]);
    for (const locale of locales) checkShape(course, locale, lessonTexts[locale][course]);
  });

  it.each(courses)("%s is translated: no Russian is left in any other language", (course) => {
    const source = new Map(leaves(lessonTexts.ru[course]));
    for (const locale of locales) {
      for (const [path, value] of leaves(lessonTexts[locale][course])) {
        const prose = value.replace(/`[^`]*`/g, "");
        if (locale === "en" || locale === "uz") {
          expect(prose, `${locale}${path}`).not.toMatch(cyrillic);
        } else if (value === source.get(path) && cyrillic.test(value)) {
          const words = prose.split(/\s+/).filter((word) => cyrillic.test(word));
          expect(words.length, `${locale}${path}: ${value}`).toBeLessThan(3);
        }
      }
    }
  });

  it.each(courses)("%s keeps the numbers of every lesson in every language", (course) => {
    const differ: string[] = [];
    for (const locale of locales) {
      const text = lessonTexts[locale][course];
      for (const plan of engLessonPlans[course]!) {
        const own = numbers(text[plan.id]!).join(" ");
        const source = numbers(lessonTexts.ru[course][plan.id]!).join(" ");
        if (own !== source) differ.push(`${locale} ${plan.id}: ${own} ≠ ${source}`);
      }
    }
    expect(differ).toEqual([]);
  });

  it.each(courses)("%s names the code it explains: hint code matches Russian", (course) => {
    const code = (value: string) =>
      (value.match(/`[^`]*`/g) ?? []).filter((span) => !cyrillic.test(span)).sort();
    const differ: string[] = [];
    for (const locale of locales) {
      const text = lessonTexts[locale][course];
      for (const plan of engLessonPlans[course]!) {
        text[plan.id]!.practice.forEach((task, i) => {
          const own = code(task.hint).join(" ");
          const source = code(lessonTexts.ru[course][plan.id]!.practice[i]!.hint).join(" ");
          if (own !== source) differ.push(`${locale} ${plan.id} hint ${i}: ${own} ≠ ${source}`);
        });
      }
    }
    expect(differ).toEqual([]);
  });
});

describe("Proto AI Engineering lessons: route and marks", () => {
  const profile: EngProfile = { track: "web", minor: "ml", domain: "edu" };
  const core = python.filter((l) => l.kind === "core").map((l) => l.id);

  it("gives a student the core, their two directions and the project", () => {
    for (const id of courses.filter((course) => course !== "english")) {
      const own = engLessonPlans[id]!.filter((l) => l.kind === "core").map((l) => l.id);
      expect(lessonsFor(id, profile).map((l) => l.id)).toEqual([...own, "web", "ml", "project"]);
      expect(otherTrackLessons(id, profile).map((l) => l.id)).toEqual([
        "ai",
        "mobile",
        "iot",
        "fintech",
      ]);
      // Before a direction is chosen, the course is the core and the project.
      const none: EngProfile = { track: null, domain: null };
      expect(lessonsFor(id, none).map((l) => l.id)).toEqual([...own, "project"]);
    }
    // General English has no direction lessons: the core and the guide, whatever the profile.
    const general = english.filter((l) => l.kind === "core").map((l) => l.id);
    expect(lessonsFor("english", profile).map((l) => l.id)).toEqual([...general, "guide"]);
    expect(otherTrackLessons("english", profile)).toEqual([]);
    expect(lessonsFor(plain.id, profile)).toEqual([]);
  });

  it("accepts the marks of real lessons and tasks only", () => {
    expect(isEngineeringMark("eng.python", "l:values")).toBe(true);
    expect(isEngineeringMark("eng.python", "q:project")).toBe(true);
    expect(isEngineeringMark("eng.python", "t:values:2")).toBe(true);
    expect(isEngineeringMark("eng.python", "t:values:3")).toBe(false);
    expect(isEngineeringMark("eng.python", "l:nope")).toBe(false);
    expect(isEngineeringMark("eng.db", "l:relational")).toBe(true);
    expect(isEngineeringMark("eng.db", "q:fintech")).toBe(true);
    expect(isEngineeringMark("eng.db", "t:relational:2")).toBe(true);
    expect(isEngineeringMark("eng.db", "t:relational:3")).toBe(false);
    expect(isEngineeringMark("eng.db", "l:values")).toBe(false);
    expect(isEngineeringMark("eng.english", "l:family")).toBe(true);
    expect(isEngineeringMark("eng.english", "t:home:2")).toBe(true);
    expect(isEngineeringMark("eng.english", "q:guide")).toBe(true);
    // The professional lessons moved to their own discipline in semester 3.
    expect(isEngineeringMark("eng.english", "l:reading")).toBe(false);
    expect(isEngineeringMark("eng.prof-english", "l:reading")).toBe(true);
    expect(isEngineeringMark("eng.prof-english", "t:issues:2")).toBe(true);
    expect(isEngineeringMark("eng.prof-english", "t:web:2")).toBe(false);
    expect(isEngineeringMark(`eng.${plain.id}`, "l:values")).toBe(false);
    expect(isEngineeringMark("eng.profile", "minor:ml")).toBe(true);
    expect(isEngineeringMark("eng.profile", "minor:space")).toBe(false);
  });

  it("follows progress lesson by lesson", () => {
    expect(courseProgress("python", profile, {})).toMatchObject({
      done: 0,
      total: core.length + 3,
      started: false,
    });
    const steps = { "eng.python": ["l:values", "q:values", "t:values:1"] };
    expect(lessonState(steps, "python", findLesson("python", "values")!)).toEqual({
      done: true,
      quiz: true,
      tasks: [true, false],
    });
    expect(courseProgress("python", profile, steps)).toMatchObject({ done: 1, started: true });
    expect(courseProgress("python", profile, steps).next?.id).toBe("flow");
  });

  it("continues the course a student has started, then goes through the programme in order", () => {
    const marks = (id: string) => lessonsFor(id, profile).map((l) => `l:${l.id}`);
    const next = (steps: Record<string, string[]>) => {
      const found = nextLessonInProgram(profile, steps);
      return found && `${found.disciplineId}/${found.lesson.id}`;
    };
    // Nothing started: the first course of the programme, English of semester 1.
    expect(next({})).toBe("english/family");
    // Python of the same semester started: the card stays with it.
    expect(next({ "eng.python": ["l:values"] })).toBe("python/flow");
    // Python done: back to the first unfinished course, then the database course of year 2.
    expect(next({ "eng.python": marks("python") })).toBe("english/family");
    expect(next({ "eng.python": marks("python"), "eng.english": marks("english") })).toBe(
      "db/relational",
    );
    // Year 2: the database course, then Professional English of the same semester.
    const year1 = { "eng.python": marks("python"), "eng.english": marks("english") };
    expect(next({ ...year1, "eng.db": marks("db") })).toBe("prof-english/reading");
    expect(
      next({ ...year1, "eng.db": marks("db"), "eng.prof-english": marks("prof-english") }),
    ).toBeNull();
  });

  it("counts a topic and a direction as done when all their lessons are", () => {
    const plan = planById.get("python")!;
    const ruText = engineeringTexts.ru;
    const firstTopic = python.filter((l) => l.kind === "core" && l.topic === 0);
    const steps = { "eng.python": [...firstTopic.map((l) => `l:${l.id}`), "l:web"] };
    const progress = disciplineProgress(plan, ruText, profile, steps);
    expect(progress.core).toBe(1);
    expect(progress.project).toBe(1);
    // Python teaches no industry facet and is no elective: one topic per direction.
    expect(progress.projectTotal).toBe(2);
  });

  it("brings back earlier questions for spaced review", () => {
    const ids = (id: Course, lessonId: string) =>
      reviewSources(id, lessonId, profile).map((l) => l.id);
    expect(ids("python", "values")).toEqual([]);
    expect(ids("python", "flow")).toEqual(["values"]);
    expect(ids("python", "functions")).toEqual(["values"]);
    expect(ids("python", "dicts")).toEqual(["functions", "values"]);
    expect(ids("python", "web")).toEqual([]);
    expect(ids("db", "normal-forms")).toEqual(["relational"]);
    expect(ids("db", "app")).toEqual(["migrations", "relational"]);
    expect(ids("english", "health")).toEqual(["family"]);
    expect(ids("english", "world")).toEqual(["home", "family"]);
    expect(ids("prof-english", "readme")).toEqual(["doc-types", "reading"]);
  });

  it("puts English and Python where the programme starts, and databases and Professional English in year 2", () => {
    expect(engPlan.filter((plan) => hasLessons(plan.id)).map((plan) => plan.id)).toEqual([
      "english",
      "python",
      "db",
      "prof-english",
    ]);
    expect(planById.get("english")?.semesters).toEqual([1, 2]);
    // The third semester of English (ПОИЯ), after the general course.
    expect(planById.get("prof-english")?.semesters).toEqual([3]);
    expect(planById.get("prof-english")?.after).toEqual(["english"]);
    expect(planById.get("python")?.semesters[0]).toBe(1);
  });
});

describe("Proto AI Engineering lessons: loading by language", () => {
  it("loads the lesson text of one course in one language at a time and keeps it", async () => {
    for (const locale of ["ru", ...locales] as const) {
      for (const id of courses) {
        expect(await loadLessonTexts(locale, id), `${locale} ${id}`).toBe(lessonTexts[locale][id]);
      }
    }
    expect(loadLessonTexts("kk", "db")).toBe(loadLessonTexts("kk", "db"));
    expect(await loadLessonTexts("ru", plain.id)).toBeUndefined();
  });

  it("gives a lesson page its text, the titles and the questions for review", async () => {
    const page = await lessonPage("kk", "python", "dicts");
    const discipline = engineeringTexts.kk.disciplines["python"]!;
    expect(page?.title).toBe(`${kkPython["dicts"]!.title} — ${discipline.title}`);
    expect(page?.text).toBe(kkPython["dicts"]);
    expect(page?.titles["web"]).toBe(kkPython["web"]!.title);
    expect(Object.keys(page?.review ?? {})).toEqual(["functions", "values"]);
    expect(page?.review["values"]).toBe(kkPython["values"]!.quiz);

    const sql = await lessonPage("ky", "db", "select");
    expect(sql?.title).toBe(
      `${kyDb["select"]!.title} — ${engineeringTexts.ky.disciplines["db"]!.title}`,
    );
    expect(sql?.text).toBe(kyDb["select"]);
    expect(Object.keys(sql?.review ?? {})).toEqual(["normal-forms", "relational"]);

    const writing = await lessonPage("uz", "prof-english", "issues");
    expect(writing?.title).toBe(
      `${uzProfEnglish["issues"]!.title} — ${engineeringTexts.uz.disciplines["prof-english"]!.title}`,
    );
    expect(Object.keys(writing?.review ?? {})).toEqual(["api-reference", "reading"]);

    const general = await lessonPage("kk", "english", "world");
    expect(general?.text).toBe(kkEnglish["world"]);
    expect(Object.keys(general?.review ?? {})).toEqual(["home", "family"]);
    expect(await lessonPage("ru", "python", "nope")).toBeNull();
    expect(await lessonPage("ru", "db", "values")).toBeNull();
    expect(await lessonPage("ru", plain.id, "values")).toBeNull();
  });

  it("gives a course page its title and the lesson titles", async () => {
    for (const id of courses) {
      const page = await coursePage("en", id);
      expect(Object.keys(page?.titles ?? {}), id).toHaveLength(engLessonPlans[id]!.length);
      expect(page?.title, id).toContain(engineeringTexts.en.disciplines[id]!.title);
    }
    expect((await coursePage("en", "python"))?.titles["values"]).toBe(enPython["values"]!.title);
    expect((await coursePage("uz", "db"))?.titles["relational"]).toBe(uzDb["relational"]!.title);
    expect((await coursePage("en", plain.id))?.titles).toEqual({});
    expect(await coursePage("en", "nope")).toBeNull();
  });
});
