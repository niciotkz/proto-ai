// Lessons of Proto AI Engineering disciplines: the plan in src/content/eng-lessons.ts and its
// text in five languages, which lessons a student takes and how marks count. The Python code of
// the examples and the practice checks is run in a real interpreter when it is written, not here.
import { describe, expect, it } from "vitest";

import { pythonText as enPython } from "@/content/en/eng-python";
import { engLessonPlans, type EngLessonText } from "@/content/eng-lessons";
import { pythonText as ruPython } from "@/content/eng-python";
import { engPlan, engTracks, planById } from "@/content/engineering-plan";
import { pythonText as kkPython } from "@/content/kk/eng-python";
import { pythonText as kyPython } from "@/content/ky/eng-python";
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
import { disciplineProgress, engineeringTexts, type EngProfile } from "@/lib/engineering";
import { isEngineeringMark } from "@/lib/engineering-marks";

const locales = ["kk", "en", "uz", "ky"] as const;
const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
const python = engLessonPlans["python"]!;
// The site loads one language at a time (loadLessonTexts); the tests compare all five.
const lessonTexts = {
  ru: { python: ruPython },
  kk: { python: kkPython },
  en: { python: enPython },
  uz: { python: uzPython },
  ky: { python: kyPython },
} as const;
const ru = ruPython;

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
  it("are written for Python, the first course of the programme", () => {
    expect(Object.keys(engLessonPlans)).toEqual(["python"]);
    for (const id of Object.keys(engLessonPlans)) expect(planById.has(id), id).toBe(true);
    expect(hasLessons("python")).toBe(true);
    expect(hasLessons("db")).toBe(false);
  });

  it("covers every core topic, every direction and the product layer", () => {
    const ids = python.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
    const topics = new Set(python.filter((l) => l.kind === "core").map((l) => l.topic));
    expect([...topics].sort()).toEqual([0, 1, 2, 3, 4]);
    expect(
      python
        .filter((l) => l.kind === "track")
        .map((l) => l.track)
        .sort(),
    ).toEqual([...engTracks].sort());
    expect(python.filter((l) => l.kind === "project")).toHaveLength(1);
  });

  it("gives each lesson worked examples, practice with checks and a quiz", () => {
    for (const lesson of python) {
      expect(lesson.examples.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.practice.length, lesson.id).toBeGreaterThanOrEqual(1);
      for (const task of lesson.practice) {
        expect(task.check.trim(), lesson.id).not.toBe("");
        expect(task.solution, lesson.id).not.toBe(task.starter);
      }
      expect(lesson.quiz.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.ai, lesson.id).toBeGreaterThanOrEqual(1);
      expect(lesson.ai, lesson.id).toBeLessThanOrEqual(5);
      expect(lesson.minutes, lesson.id).toBeGreaterThan(0);
      // Core lessons go from a prediction to writing code; Parsons puzzles have lines to order.
      if (lesson.kind === "core") expect(lesson.predict, lesson.id).toBeDefined();
      if (lesson.parsons) expect(lesson.parsons.length, lesson.id).toBeGreaterThanOrEqual(3);
    }
    // The basics are learnt without AI; the project layer is built with the coding agent.
    expect(python.filter((l) => l.kind === "core").every((l) => l.ai === 1)).toBe(true);
    expect(findLesson("python", "project")?.ai).toBe(4);
  });
});

describe("Proto AI Engineering lessons: text", () => {
  function checkShape(locale: string, text: Readonly<Record<string, EngLessonText>>) {
    expect(Object.keys(text).sort(), locale).toEqual(python.map((l) => l.id).sort());
    for (const plan of python) {
      const own = text[plan.id]!;
      const source = ru[plan.id]!;
      const at = `${locale} ${plan.id}`;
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

  it("has the same shape in all five languages", () => {
    checkShape("ru", ru);
    for (const locale of locales) checkShape(locale, lessonTexts[locale]["python"]!);
  });

  it("is translated: no Russian is left in any other language", () => {
    const source = new Map(leaves(ru));
    for (const locale of locales) {
      for (const [path, value] of leaves(lessonTexts[locale]["python"])) {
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

  it("keeps the numbers of every lesson in every language", () => {
    const differ: string[] = [];
    for (const locale of locales) {
      const text = lessonTexts[locale]["python"]!;
      for (const plan of python) {
        const own = numbers(text[plan.id]!).join(" ");
        const source = numbers(ru[plan.id]!).join(" ");
        if (own !== source) differ.push(`${locale} ${plan.id}: ${own} ≠ ${source}`);
      }
    }
    expect(differ).toEqual([]);
  });

  it("names the code it explains: inline code of practice hints matches Russian", () => {
    const code = (value: string) =>
      (value.match(/`[^`]*`/g) ?? []).filter((span) => !cyrillic.test(span)).sort();
    const differ: string[] = [];
    for (const locale of locales) {
      const text = lessonTexts[locale]["python"]!;
      for (const plan of python) {
        text[plan.id]!.practice.forEach((task, i) => {
          const own = code(task.hint).join(" ");
          const source = code(ru[plan.id]!.practice[i]!.hint).join(" ");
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
    expect(lessonsFor("python", profile).map((l) => l.id)).toEqual([
      ...core,
      "web",
      "ml",
      "project",
    ]);
    expect(otherTrackLessons("python", profile).map((l) => l.id)).toEqual([
      "ai",
      "mobile",
      "iot",
      "fintech",
    ]);
    // Before a direction is chosen, the course is the core and the project.
    const none: EngProfile = { track: null, domain: null };
    expect(lessonsFor("python", none).map((l) => l.id)).toEqual([...core, "project"]);
    expect(lessonsFor("db", profile)).toEqual([]);
  });

  it("accepts the marks of real lessons and tasks only", () => {
    expect(isEngineeringMark("eng.python", "l:values")).toBe(true);
    expect(isEngineeringMark("eng.python", "q:project")).toBe(true);
    expect(isEngineeringMark("eng.python", "t:values:2")).toBe(true);
    expect(isEngineeringMark("eng.python", "t:values:3")).toBe(false);
    expect(isEngineeringMark("eng.python", "l:nope")).toBe(false);
    expect(isEngineeringMark("eng.db", "l:values")).toBe(false);
    expect(isEngineeringMark("eng.profile", "minor:ml")).toBe(true);
    expect(isEngineeringMark("eng.profile", "minor:space")).toBe(false);
  });

  it("follows progress lesson by lesson and across the programme", () => {
    expect(nextLessonInProgram(profile, {})?.lesson.id).toBe("values");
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

    const all = { "eng.python": lessonsFor("python", profile).map((l) => `l:${l.id}`) };
    expect(nextLessonInProgram(profile, all)).toBeNull();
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
    const ids = (lessonId: string) => reviewSources("python", lessonId, profile).map((l) => l.id);
    expect(ids("values")).toEqual([]);
    expect(ids("flow")).toEqual(["values"]);
    expect(ids("functions")).toEqual(["values"]);
    expect(ids("dicts")).toEqual(["functions", "values"]);
    expect(ids("web")).toEqual([]);
  });

  it("puts Python where the programme starts", () => {
    const first = engPlan.find((plan) => hasLessons(plan.id));
    expect(first?.id).toBe("python");
    expect(first?.semesters[0]).toBe(1);
  });
});

describe("Proto AI Engineering lessons: loading by language", () => {
  it("loads the lesson text of one language at a time and keeps it", async () => {
    for (const locale of ["ru", ...locales] as const) {
      const texts = await loadLessonTexts(locale);
      expect(texts["python"], locale).toBe(lessonTexts[locale].python);
    }
    expect(loadLessonTexts("kk")).toBe(loadLessonTexts("kk"));
  });

  it("gives a lesson page its text, the titles and the questions for review", async () => {
    const page = await lessonPage("kk", "python", "dicts");
    const discipline = engineeringTexts.kk.disciplines["python"]!;
    expect(page?.title).toBe(`${kkPython["dicts"]!.title} — ${discipline.title}`);
    expect(page?.text).toBe(kkPython["dicts"]);
    expect(page?.titles["web"]).toBe(kkPython["web"]!.title);
    expect(Object.keys(page?.review ?? {})).toEqual(["functions", "values"]);
    expect(page?.review["values"]).toBe(kkPython["values"]!.quiz);
    expect(await lessonPage("ru", "python", "nope")).toBeNull();
    expect(await lessonPage("ru", "db", "values")).toBeNull();
  });

  it("gives a course page its title and the lesson titles", async () => {
    const page = await coursePage("en", "python");
    expect(page?.titles["values"]).toBe(enPython["values"]!.title);
    expect(Object.keys(page?.titles ?? {})).toHaveLength(python.length);
    expect(page?.title).toContain(engineeringTexts.en.disciplines["python"]!.title);
    expect((await coursePage("en", "db"))?.titles).toEqual({});
    expect(await coursePage("en", "nope")).toBeNull();
  });
});
