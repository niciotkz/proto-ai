import { describe, expect, it } from "vitest";

import { aieCode } from "@/content/aie-code";
import { aieLessons as ru } from "@/content/aie-lessons";
import { aieMaterials } from "@/content/aie-materials";
import { aieOutline as ruOutline } from "@/content/aie-outline";
import { aieLessons as en } from "@/content/en/aie-lessons";
import { aieOutline as enOutline } from "@/content/en/aie-outline";
import type { AieOutline, EngLessonTexts } from "@/content/eng-lessons";
import { aieLessons as kk } from "@/content/kk/aie-lessons";
import { aieOutline as kkOutline } from "@/content/kk/aie-outline";
import { aieLessons as ky } from "@/content/ky/aie-lessons";
import { aieOutline as kyOutline } from "@/content/ky/aie-outline";
import { aieLessons as uz } from "@/content/uz/aie-lessons";
import { aieOutline as uzOutline } from "@/content/uz/aie-outline";
import { LAST_WEEK, MODULE_COUNT, RK1_WEEK } from "@/lib/aie";
import {
  AIE_ID,
  AIE_LESSONS,
  AIE_PRODUCT_ITEMS,
  AIE_TASKS,
  isEngineeringMark,
  lessonMark,
  productMark,
  quizMark,
  taskMark,
} from "@/lib/engineering-marks";

const translations: Record<string, [EngLessonTexts, AieOutline]> = {
  kk: [kk, kkOutline],
  en: [en, enOutline],
  uz: [uz, uzOutline],
  ky: [ky, kyOutline],
};

// Numbers as a sorted list: a translation may reorder a sentence but keeps every number.
const numbers = (text: string) => (text.match(/\d+/g) ?? []).sort().join(" ");
const cyrillic = /\p{Script=Cyrillic}/u;
// Words that Kazakh and Kyrgyz write as Russian does (the landing's level names use them too).
const sameInTranslation = new Set(["Продакшен"]);
// Code spans without Cyrillic are code and stay as they are; a span with Cyrillic is translated.
const codeSpans = (text: string) =>
  (text.match(/`[^`]+`/g) ?? []).filter((span) => !cyrillic.test(span));

// Every string of a Russian value paired with the same place in a translation.
function pairs(a: unknown, b: unknown, where: string, out: [string, string, string][] = []) {
  if (typeof a === "string") {
    out.push([where, a, typeof b === "string" ? b : ""]);
  } else if (Array.isArray(a)) {
    a.forEach((item, i) => pairs(item, Array.isArray(b) ? b[i] : undefined, `${where}[${i}]`, out));
  } else if (a && typeof a === "object") {
    for (const [key, value] of Object.entries(a)) {
      pairs(value, (b as Record<string, unknown> | undefined)?.[key], `${where}.${key}`, out);
    }
  }
  return out;
}

describe("Proto AI Engineering", () => {
  it("lists the lessons of the code in the marks module, one a week", () => {
    expect(aieCode.map((lesson) => lesson.id)).toEqual([...AIE_LESSONS]);
    expect(aieCode.map((lesson) => lesson.week)).toEqual(aieCode.map((_, i) => i + 1));
    expect(LAST_WEEK).toBe(15);
    expect(RK1_WEEK).toBe(7);
    expect(MODULE_COUNT).toBe(5);
    const modules = aieCode.map((lesson) => lesson.module);
    expect(modules).toEqual([...modules].sort((a, b) => a - b));
  });

  it("gives every lesson its examples, tasks, quiz and product step", () => {
    for (const lesson of aieCode) {
      const text = ru[lesson.id];
      if (!text) throw new Error(`${lesson.id} has no text`);
      expect(text.blocks.length, lesson.id).toBe(lesson.examples.length);
      expect(lesson.practice.length, lesson.id).toBe(AIE_TASKS);
      expect(text.practice.length, lesson.id).toBe(AIE_TASKS);
      expect(lesson.product, lesson.id).toBe(AIE_PRODUCT_ITEMS);
      expect(text.quiz.length, lesson.id).toBe(lesson.quiz.length);
      text.quiz.forEach((question, i) => {
        const answer = question.options[lesson.quiz[i] ?? -1];
        expect(answer, `${lesson.id} quiz ${i + 1}`).toBeDefined();
      });
      expect(ruOutline.lessons[lesson.id]?.checklist.length, lesson.id).toBe(lesson.product);
    }
    expect(Object.keys(ru)).toEqual([...AIE_LESSONS]);
    expect(Object.keys(ruOutline.lessons)).toEqual([...AIE_LESSONS]);
    expect(ruOutline.modules).toHaveLength(MODULE_COUNT);
  });

  for (const [lang, [texts, outline]] of Object.entries(translations)) {
    it(`translates every lesson and the outline into ${lang}`, () => {
      expect(Object.keys(texts)).toEqual(Object.keys(ru));
      expect(Object.keys(outline.lessons)).toEqual(Object.keys(ruOutline.lessons));
      const all = [...pairs(ru, texts, lang), ...pairs(ruOutline, outline, `${lang}.outline`)];
      for (const [where, a, b] of all) {
        expect(b, where).not.toBe("");
        expect(numbers(b), where).toBe(numbers(a));
        for (const span of codeSpans(a)) expect(b, `${where}: ${span}`).toContain(span);
        if (cyrillic.test(a.replace(/`[^`]*`/g, "")) && !sameInTranslation.has(a)) {
          expect(b, where).not.toBe(a);
        }
      }
    });
  }

  it("writes Uzbek oʻ, gʻ and the apostrophe with the modifier letters", () => {
    const text = JSON.stringify([uz, uzOutline]);
    expect(text).not.toMatch(/[a-zA-Z]['‘’`][a-zA-Z]/);
  });

  it("accepts the course's marks and nothing else", () => {
    for (const id of AIE_LESSONS) {
      expect(isEngineeringMark(AIE_ID, lessonMark(id))).toBe(true);
      expect(isEngineeringMark(AIE_ID, quizMark(id))).toBe(true);
      expect(isEngineeringMark(AIE_ID, taskMark(id, AIE_TASKS - 1))).toBe(true);
      expect(isEngineeringMark(AIE_ID, taskMark(id, AIE_TASKS))).toBe(false);
      expect(isEngineeringMark(AIE_ID, productMark(id, AIE_PRODUCT_ITEMS - 1))).toBe(true);
      expect(isEngineeringMark(AIE_ID, productMark(id, AIE_PRODUCT_ITEMS))).toBe(false);
    }
    expect(isEngineeringMark(AIE_ID, "l:nope")).toBe(false);
    expect(isEngineeringMark("eng.python", lessonMark("path"))).toBe(false);
  });

  it("cites sources only in lessons that exist", () => {
    for (const material of aieMaterials) {
      expect(material.url, material.title).toMatch(/^https:\/\//);
      expect(material.lessons.length, material.title).toBeGreaterThan(0);
      for (const id of material.lessons) expect(AIE_LESSONS, material.title).toContain(id);
    }
  });
});
