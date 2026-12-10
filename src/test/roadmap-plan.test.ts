import { describe, expect, it } from "vitest";
import { roadmap } from "@/content/roadmap";
import { roadmapContent } from "@/content/roadmap-languages";
import { locales } from "@/lib/locale";
import { buildRoadmap, exportRoadmap, type RoadmapContent } from "@/lib/roadmap-plan";
import { lmsStrings } from "@/lms/strings";

const example = roadmap.example;

describe("prototype roadmap", () => {
  it("covers exactly three years and six semesters", () => {
    const plan = buildRoadmap(example, roadmap);
    expect(plan.semesters.map((s) => s.year)).toEqual([1, 1, 2, 2, 3, 3]);
    expect(plan.semesters.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it("layers Python, ML, marketing, ethics and production onto the same prototype", () => {
    const tasks = buildRoadmap(example, roadmap).semesters.flatMap((s) => s.tasks);
    for (const name of [
      "Python и алгоритмы",
      "Машинное обучение",
      "Маркетинг и позиционирование",
      "Этика и критическое мышление",
      "Production-инженерия",
    ])
      expect(tasks.some((t) => t.discipline === name)).toBe(true);
    expect(tasks.every((t) => t.application.includes("ИИ-агент учителя"))).toBe(true);
  });
  it("uses the student brief, audience and specialty in the generated result", () => {
    const plan = buildRoadmap(
      {
        ...example,
        name: "Помощник магазина",
        description: "Сортирует обращения покупателей и готовит ответы для проверки продавцом.",
        audience: "Продавцы небольших магазинов",
        sector: "business",
      },
      roadmap,
    );
    const output = exportRoadmap(plan, roadmap);
    expect(output).toContain("Помощник магазина");
    expect(output).toContain("Сортирует обращения покупателей");
    expect(output).toContain("Продавцы небольших магазинов");
    expect(output).toContain("Менеджмент и бизнес-процессы");
    expect(output).not.toContain("ИИ-агент учителя");
  });
  it("adds supplied university disciplines without duplicates", () => {
    const plan = buildRoadmap(
      { ...example, disciplines: "Философия, История; Философия" },
      roadmap,
    );
    const tasks = plan.semesters.flatMap((s) => s.tasks);
    expect(tasks.filter((t) => t.discipline === "Философия")).toHaveLength(1);
    expect(tasks.filter((t) => t.discipline === "История")).toHaveLength(1);
  });
  it("rejects an empty prototype instead of generating a meaningless plan", () => {
    expect(() => buildRoadmap({ ...example, description: "   " }, roadmap)).toThrow(
      roadmap.invalid,
    );
  });
  it("keeps dependencies valid and exports every artifact", () => {
    const plan = buildRoadmap(example, roadmap);
    const tasks = plan.semesters.flatMap((s) => s.tasks);
    const ids = new Set(tasks.map((t) => t.id));
    expect(tasks.flatMap((t) => t.dependsOn).every((id) => ids.has(id))).toBe(true);
    expect(ids.size).toBe(24);
    const output = exportRoadmap(plan, roadmap);
    for (const task of tasks) expect(output).toContain(task.artifact);
  });
  it("lists the marked results only when something is marked", () => {
    const plan = buildRoadmap(example, roadmap);
    expect(exportRoadmap(plan, roadmap)).not.toContain(roadmap.markdown.marked);
    const first = plan.semesters[0]!.tasks[0]!;
    expect(exportRoadmap(plan, roadmap, new Set([first.id]))).toContain(
      `## ${roadmap.markdown.marked}\n- [x] ${first.discipline}: ${first.artifact}`,
    );
  });
});

// Every string a value holds, with functions called on sample arguments.
function texts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "function")
    return [String((value as (...a: unknown[]) => unknown)(1, 2, "x"))];
  if (value && typeof value === "object") return Object.values(value).flatMap(texts);
  return [];
}
// Whole sentences, which a translation always rewords (single words such as «Интеллект» may not).
const sentences = (c: RoadmapContent) => [
  c.example.description,
  ...c.semesters.flatMap((s) => [
    s.outcome,
    ...s.disciplines.flatMap((d) => [d.application, ...d.checks]),
  ]),
  ...Object.values(c.sectors).map((s) => s.example),
  c.invalid,
  c.markdown.note,
];
const shape = (c: RoadmapContent) =>
  c.semesters.map((s) => s.disciplines.map((d) => [d.category, d.checks.length, !!d.domain]));
const cyrillic = /[А-Яа-яЁё]/;
const latinScript = new Set(["en", "uz", "fr", "it"]);

describe("roadmap in every language", () => {
  for (const locale of locales) {
    const content = roadmapContent[locale];
    it(`${locale}: has the Russian plan's structure`, () => {
      expect(shape(content)).toEqual(shape(roadmap));
      expect(Object.keys(content.sectors)).toEqual(Object.keys(roadmap.sectors));
      expect(content.extra.checks).toHaveLength(roadmap.extra.checks.length);
      expect(content.example.sector).toBe(example.sector);
      expect(content.example.disciplines).toBe("");
    });
    it(`${locale}: builds and exports its own example`, () => {
      const plan = buildRoadmap({ ...content.example, disciplines: "A, B" }, content);
      const tasks = plan.semesters.flatMap((s) => s.tasks);
      expect(tasks).toHaveLength(26);
      expect(tasks.every((t) => t.application.includes(content.example.name))).toBe(true);
      expect(tasks.some((t) => t.discipline === content.sectors.education.subject)).toBe(true);
      expect(tasks[0]!.checks.at(-1)).toBe(content.briefCheck(content.example.description));
      const output = exportRoadmap(plan, content, new Set(["s1-t1"]));
      expect(output).toContain(content.markdown.title(content.example.name));
      expect(output).toContain(`## ${content.markdown.marked}`);
      expect(() => buildRoadmap({ ...content.example, name: " " }, content)).toThrow(
        content.invalid,
      );
    });
    if (locale === "ru") continue;
    it(`${locale}: has nothing left in Russian`, () => {
      const ui = lmsStrings[locale].roadmap;
      if (latinScript.has(locale)) {
        expect(texts(content).filter((s) => cyrillic.test(s))).toEqual([]);
        expect(texts(ui).filter((s) => cyrillic.test(s))).toEqual([]);
      }
      const ru = sentences(roadmap);
      expect(sentences(content).filter((s, i) => s === ru[i])).toEqual([]);
      const ruUi = lmsStrings.ru.roadmap;
      for (const key of ["lead", "privacy", "briefNote"] as const)
        expect(ui.form[key]).not.toBe(ruUi.form[key]);
      expect(ui.release.note).not.toBe(ruUi.release.note);
      expect(ui.plan.disclaimer).not.toBe(ruUi.plan.disclaimer);
    });
  }
});
