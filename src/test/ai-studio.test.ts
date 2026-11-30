// The course «Google AI Studio: от новичка до профи»: the skeleton the server knows, the lesson plans
// and their text in five languages, the writing tasks (prompts checked by rules in the browser),
// progress marks and loading by language. The Python of the plans (examples, predictions, Parsons
// answers, solutions and starters) is run in a real Python 3 when it is written, not here.
import { describe, expect, it } from "vitest";

import {
  STUDIO_ID,
  studioLessonIds,
  studioModules,
  type StudioLessonText,
  type StudioText,
} from "@/content/ai-studio";
import { studioPlans, studioSources } from "@/content/ai-studio-plan";
import { studioText as ru } from "@/content/ai-studio-text";
import { studioText as en } from "@/content/en/ai-studio-text";
import { studioText as kk } from "@/content/kk/ai-studio-text";
import { studioText as ky } from "@/content/ky/ai-studio-text";
import { studioText as uz } from "@/content/uz/ai-studio-text";
import { studioLessonState, studioModuleOf, studioProgress, studioReview } from "@/lib/studio";
import { loadStudio } from "@/lib/studio-load";
import { isStudioId, isStudioMark } from "@/lib/studio-marks";
import { checkText } from "@/lib/text-check";

const texts: Record<string, StudioText> = { ru, kk, en, uz, ky };
const translations = ["kk", "en", "uz", "ky"] as const;
const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
const isWriting = (task: (typeof studioPlans)[number]["practice"][number]) => "rules" in task;

// Every string with its path, to compare languages leaf by leaf.
function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, `${path}.${key}`));
  }
  return [];
}

// The numbers a lesson mentions outside its code spans: translations keep every one of them.
const numbers = (text: StudioLessonText) =>
  leaves(text)
    .flatMap(([, value]) => value.replace(/`[^`]*`/g, "").match(/\d+/g) ?? [])
    .sort();

describe("Google AI Studio course: plan", () => {
  it("has five modules of three lessons, from beginner to pro, and ends with the project", () => {
    expect(studioModules).toHaveLength(5);
    expect(studioModules.every((module) => module.lessons.length === 3)).toBe(true);
    expect(studioModules.map((module) => module.level)).toEqual([
      "beginner",
      "basic",
      "advanced",
      "pro",
      "pro",
    ]);
    expect(studioPlans.map((plan) => plan.id)).toEqual(studioLessonIds);
    expect(studioPlans.at(-1)?.kind).toBe("project");
    expect(studioPlans.filter((plan) => plan.kind === "project")).toHaveLength(1);
  });

  it("tells the server how many tasks every lesson has", () => {
    const counts = Object.fromEntries(
      studioModules.flatMap((module) => module.lessons.map(([id, tasks]) => [id, tasks])),
    );
    for (const plan of studioPlans) expect(counts[plan.id], plan.id).toBe(plan.practice.length);
  });

  it("gives every lesson theory with examples, practice, a quiz and a sane length", () => {
    for (const plan of studioPlans) {
      expect(plan.examples.length, plan.id).toBeGreaterThanOrEqual(3);
      expect(plan.practice.length, plan.id).toBeGreaterThanOrEqual(2);
      expect(plan.quiz.length, plan.id).toBe(4);
      expect(plan.ai, plan.id).toBeGreaterThanOrEqual(1);
      expect(plan.ai, plan.id).toBeLessThanOrEqual(5);
      expect(plan.minutes, plan.id).toBeGreaterThanOrEqual(30);
      for (const task of plan.practice) {
        if (!isWriting(task)) expect("starter" in task && task.starter !== task.solution).toBe(true);
      }
    }
    // Both kinds of practice: prompts checked by rules and code checked in Python.
    const all = studioPlans.flatMap((plan) => plan.practice);
    expect(all.filter(isWriting).length).toBeGreaterThanOrEqual(8);
    expect(all.filter((task) => !isWriting(task)).length).toBeGreaterThanOrEqual(20);
    expect(studioPlans.reduce((sum, plan) => sum + plan.minutes, 0)).toBe(720);
  });

  it("cites official Google pages", () => {
    expect(studioSources.length).toBeGreaterThanOrEqual(15);
    for (const source of studioSources) {
      expect(source.url, source.title).toMatch(/^https:\/\/(aistudio\.google\.com\/docs|blog\.google)\//);
    }
  });
});

describe("Google AI Studio course: text", () => {
  it.each(Object.keys(texts))("%s has the same shape as the plan", (locale) => {
    const text = texts[locale]!;
    expect(text.modules, locale).toHaveLength(studioModules.length);
    expect(text.intro.length, locale).toBeGreaterThan(200);
    expect(Object.keys(text.lessons).sort(), locale).toEqual([...studioLessonIds].sort());
    for (const plan of studioPlans) {
      const own = text.lessons[plan.id]!;
      const source = ru.lessons[plan.id]!;
      const at = `${locale} ${plan.id}`;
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
      plan.practice.forEach((task, i) => {
        const writing = own.practice[i]!;
        expect(Boolean(writing.starter && writing.sample), `${at} task ${i + 1}`).toBe(isWriting(task));
        expect(writing.rules?.length ?? 0, `${at} task ${i + 1} rules`).toBe(
          source.practice[i]!.rules?.length ?? 0,
        );
      });
    }
  });

  it.each(Object.keys(texts))("%s: every model answer passes its rules, every starter fails", (locale) => {
    const failing: string[] = [];
    for (const plan of studioPlans) {
      plan.practice.forEach((task, i) => {
        if (!isWriting(task)) return;
        const own = texts[locale]!.lessons[plan.id]!.practice[i]!;
        const rules = [...task.rules, ...(own.rules ?? [])];
        const at = `${plan.id} task ${i + 1}`;
        const broken = checkText(own.sample ?? "", rules);
        if (broken.length > 0) failing.push(`${at} sample: ${JSON.stringify(broken)}`);
        if (checkText(own.starter ?? "", rules).length === 0) failing.push(`${at} starter passes`);
      });
    }
    expect(failing).toEqual([]);
  });

  it("is translated: no Russian is left in any other language", () => {
    const source = new Map(leaves(ru));
    for (const locale of translations) {
      for (const [path, value] of leaves(texts[locale])) {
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
    for (const locale of translations) {
      for (const plan of studioPlans) {
        const own = numbers(texts[locale]!.lessons[plan.id]!).join(" ");
        const source = numbers(ru.lessons[plan.id]!).join(" ");
        if (own !== source) differ.push(`${locale} ${plan.id}: ${own} ≠ ${source}`);
      }
    }
    expect(differ).toEqual([]);
  });

  it("names the same code in the hints of every language", () => {
    const code = (value: string) =>
      (value.match(/`[^`]*`/g) ?? []).filter((span) => !cyrillic.test(span)).sort();
    const differ: string[] = [];
    for (const locale of translations) {
      for (const plan of studioPlans) {
        texts[locale]!.lessons[plan.id]!.practice.forEach((task, i) => {
          const own = code(task.hint).join(" ");
          const source = code(ru.lessons[plan.id]!.practice[i]!.hint).join(" ");
          if (own !== source) differ.push(`${locale} ${plan.id} hint ${i + 1}: ${own} ≠ ${source}`);
        });
      }
    }
    expect(differ).toEqual([]);
  });

  it("follows the language rules: ИИ, ЖИ, SI and the Uzbek letters", () => {
    const prose = (locale: string) =>
      leaves(texts[locale])
        .map(([, value]) => value.replace(/`[^`]*`/g, ""))
        .join("\n");
    // Uzbek oʻ and gʻ take U+02BB, never an ASCII or a typographic apostrophe.
    expect(prose("uz")).not.toMatch(/[OoGg]['‘’ʼ`]/);
    // Kazakh and Kyrgyz say ЖИ for AI, never the Russian ИИ.
    for (const locale of ["kk", "ky"]) expect(prose(locale), locale).not.toMatch(/(^|[^А-Яа-я])ИИ([^А-Яа-я]|$)/);
    expect(prose("uz")).not.toMatch(/\bII\b/);
  });
});

describe("Google AI Studio course: progress", () => {
  it("accepts the marks of real lessons and tasks only", () => {
    expect(isStudioId(STUDIO_ID)).toBe(true);
    expect(isStudioId("eng.python")).toBe(false);
    expect(isStudioMark(STUDIO_ID, "l:first-prompt")).toBe(true);
    expect(isStudioMark(STUDIO_ID, "q:final-project")).toBe(true);
    expect(isStudioMark(STUDIO_ID, "t:multimodal:3")).toBe(true);
    expect(isStudioMark(STUDIO_ID, "t:multimodal:4")).toBe(false);
    expect(isStudioMark(STUDIO_ID, "l:values")).toBe(false);
    expect(isStudioMark("eng.python", "l:first-prompt")).toBe(false);
  });

  it("follows progress lesson by lesson and brings back earlier questions", () => {
    const steps = { [STUDIO_ID]: ["l:first-prompt", "q:first-prompt", "t:first-prompt:2"] };
    const first = studioPlans[0]!;
    expect(studioLessonState(steps, first)).toEqual({ done: true, quiz: true, tasks: [false, true] });
    const progress = studioProgress(steps, studioPlans);
    expect(progress).toMatchObject({ done: 1, total: 15, started: true });
    expect(progress.next?.id).toBe("prompt-anatomy");
    expect(studioProgress({}, studioPlans)).toMatchObject({ done: 0, started: false });
    expect(studioModuleOf("grounding")).toBe(2);
    expect(studioReview(studioPlans, "first-prompt")).toEqual([]);
    expect(studioReview(studioPlans, "prompt-anatomy").map((plan) => plan.id)).toEqual([
      "first-prompt",
    ]);
    expect(studioReview(studioPlans, "evals").map((plan) => plan.id)).toEqual([
      "limits-pricing",
      "first-prompt",
    ]);
  });

  it("loads the plans and the text of one language", async () => {
    const data = await loadStudio("kk");
    expect(data.plans).toBe(studioPlans);
    expect(data.text).toBe(kk);
    expect((await loadStudio("uz")).text).toBe(uz);
  });
});
