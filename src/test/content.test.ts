import { describe, expect, it } from "vitest";

import { allLessons, getContent, grading, modules, totalHours } from "@/content";
import { m1 } from "@/content/m1";
import type { Lesson } from "@/content/types";

describe("Course content", () => {
  it("keeps the course at 36 hours and module hours in sync with their lessons", () => {
    expect(modules).toHaveLength(5);
    expect(totalHours).toBe(36);
    for (const mod of modules) {
      const lessonHours = mod.lessons.reduce((sum, lesson) => sum + lesson.hours, 0);
      expect(lessonHours, mod.id).toBe(mod.hours);
    }
  });

  it("gives lessons unique ids and consecutive numbers", () => {
    expect(new Set(allLessons.map((lesson) => lesson.id)).size).toBe(allLessons.length);
    expect(allLessons.map((lesson) => lesson.num)).toEqual(allLessons.map((_, i) => i + 1));
  });

  it("lists grading rows in course order and at existing lessons", () => {
    const nums = grading.map(([, , lesson]) => Number(lesson.replace("Урок ", "")));
    expect(nums).toEqual([...nums].sort((a, b) => a - b));
    for (const num of nums) {
      expect(
        allLessons.some((lesson) => lesson.num === num),
        String(num),
      ).toBe(true);
    }
  });

  it("points every quiz answer at an existing option", () => {
    for (const lesson of allLessons) {
      for (const item of lesson.quiz) {
        expect(item.options[item.correct], `${lesson.id}: ${item.q}`).toBeDefined();
      }
    }
  });

  it("leaves time for theory after practice", () => {
    for (const lesson of allLessons) {
      expect(lesson.practice.minutes, lesson.id).toBeLessThan(lesson.hours * 45);
    }
  });

  it("keeps every theory table rectangular", () => {
    for (const lesson of allLessons) {
      for (const block of lesson.theory) {
        for (const row of block.table?.rows ?? []) {
          expect(row.length, `${lesson.id}: ${block.h}`).toBe(block.table?.head.length);
        }
      }
    }
  });
});

describe("Lessons", () => {
  const lessons = modules.flatMap((mod) => mod.lessons);

  it("times practice steps to add up to the announced minutes", () => {
    for (const lesson of lessons) {
      const minutes = lesson.practice.steps.map((step) =>
        Number(step.match(/\((\d+) мин\)$/)?.[1]),
      );
      expect(
        minutes.reduce((sum, value) => sum + value, 0),
        lesson.id,
      ).toBe(lesson.practice.minutes);
    }
  });

  it("splits the passport rubric into the points the course grades it for", () => {
    const passport = m1.lessons
      .at(-1)
      ?.theory.find((block) => block.h === "Шаг 5. Паспорт проблемы: что сдаём");
    const rubric = passport?.table?.rows.reduce((sum, row) => sum + Number(row[2]), 0);
    expect(rubric).toBe(grading[0]?.[1]);
  });

  it("gives every lesson homework, a readiness checklist and a real quiz", () => {
    for (const lesson of lessons) {
      expect(lesson.homework?.length, lesson.id).toBeGreaterThan(0);
      expect(lesson.checklist?.length, lesson.id).toBeGreaterThan(0);
      expect(lesson.quiz.length, lesson.id).toBeGreaterThanOrEqual(5);
    }
  });
});

describe("Kazakh translation", () => {
  const ru = getContent("ru");
  const kk = getContent("kk");

  // A figure's kind and numbers; only its wording may differ.
  const figureShape = (figure: NonNullable<Lesson["theory"][number]["figure"]>) =>
    JSON.stringify(figure, (key, value) =>
      typeof value === "string" && key !== "kind" && key !== "tone" ? "" : value,
    );

  // Everything but the wording: a translation must not change what a student does or scores.
  const lessonShape = (lesson: Lesson) => ({
    id: lesson.id,
    num: lesson.num,
    hours: lesson.hours,
    theory: lesson.theory.map((block) => ({
      p: block.p?.length,
      list: block.list?.length,
      columns: block.table?.head.length,
      rows: block.table?.rows.map((row) => row.length),
      rule: Boolean(block.rule),
      example: Boolean(block.example),
      widget: block.widget,
      figure: block.figure && figureShape(block.figure),
    })),
    terms: lesson.terms.length,
    templates: lesson.templates?.length,
    minutes: lesson.practice.minutes,
    steps: lesson.practice.steps.map((step) => step.match(/\((\d+) мин\)$/)?.[1]),
    homework: lesson.homework?.length,
    checklist: lesson.checklist?.length,
    mistakes: lesson.mistakes?.length,
    quiz: lesson.quiz.map((item) => [item.options.length, item.correct]),
  });

  it("has the same modules as the Russian course", () => {
    const shape = (mod: (typeof ru.modules)[number]) => [
      mod.id,
      mod.code,
      mod.hours,
      mod.intro?.length,
    ];
    expect(kk.modules.map(shape)).toEqual(ru.modules.map(shape));
    expect(kk.totalHours).toBe(ru.totalHours);
  });

  it("keeps every lesson's structure, timing and quiz answers", () => {
    expect(kk.allLessons.map(lessonShape)).toEqual(ru.allLessons.map(lessonShape));
  });

  it("awards the same points at the same lessons", () => {
    const row = (lesson: string) => lesson.match(/\d+/)?.[0];
    expect(kk.grading.map(([, points, lesson]) => [points, row(lesson)])).toEqual(
      ru.grading.map(([, points, lesson]) => [points, row(lesson)]),
    );
    expect(kk.safetyRules).toHaveLength(ru.safetyRules.length);
  });

  it("keeps module presentations in step: a cover, every lesson and the graded total", () => {
    const deckShape = (mod: (typeof ru.modules)[number]) =>
      mod.deck?.map((slide) => ({
        kind: slide.kind,
        robot: slide.robot,
        ...(slide.kind === "cover" && { route: slide.route.length }),
        ...(slide.kind === "theory" && {
          lessonId: slide.lessonId,
          hook: slide.hook.value,
          ideas: slide.ideas.length,
        }),
        ...(slide.kind === "practice" && { lessonId: slide.lessonId, steps: slide.steps.length }),
        ...(slide.kind === "final" && { parts: slide.parts.map((part) => part.points) }),
      }));
    expect(kk.modules.map(deckShape)).toEqual(ru.modules.map(deckShape));
    for (const mod of ru.modules) {
      if (!mod.deck) continue;
      // Every lesson gets its theory first and its practice right after.
      const lessons = mod.deck.flatMap((slide) =>
        slide.kind === "theory" || slide.kind === "practice"
          ? [`${slide.lessonId} ${slide.kind}`]
          : [],
      );
      expect(lessons, mod.id).toEqual(
        mod.lessons.flatMap((lesson) => [`${lesson.id} theory`, `${lesson.id} practice`]),
      );
      const chapters = new Set(mod.deck.map((slide) => slide.nav));
      const cover = mod.deck[0];
      expect(cover?.kind === "cover" && cover.route.length, mod.id).toBe(chapters.size - 1);
    }
    const final = m1.deck?.at(-1);
    const points =
      final?.kind === "final" ? final.parts.reduce((sum, part) => sum + part.points, 0) : 0;
    expect(points).toBe(grading[0]?.[1]);
  });

  it("actually translates the lesson text", () => {
    kk.allLessons.forEach((lesson, i) => {
      const source = ru.allLessons[i];
      // Whole sentences: short headings can be loanwords spelled the same in both languages.
      expect(lesson.goal, lesson.id).not.toBe(source?.goal);
      expect(lesson.outcome, lesson.id).not.toBe(source?.outcome);
      expect(lesson.quiz[0]?.q, lesson.id).not.toBe(source?.quiz[0]?.q);
    });
  });
});
