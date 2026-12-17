// The lessons drawn with 3D scenes (src/components/lms/lesson-pictures.ts). A scene stands by a line
// of the lesson's text, so every infographic, step and slide has as many scenes as it has items, in
// every language, and every scene has its file. A lesson whose text gets another item fails here
// until a scene is chosen for it.
import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  lessonArt,
  picture,
  type FigureArt,
  type SlideArt,
} from "@/components/lms/lesson-pictures";
import { allLessons, getContent } from "@/content";
import { protoSlides as en } from "@/content/en/proto-slides";
import { protoSlides as fr } from "@/content/fr/proto-slides";
import { protoSlides as itSlides } from "@/content/it/proto-slides";
import { protoSlides as kk } from "@/content/kk/proto-slides";
import { protoSlides as ky } from "@/content/ky/proto-slides";
import { protoSlides as ru } from "@/content/proto-slides";
import type { DeckSlide, Figure } from "@/content/types";
import { protoSlides as uz } from "@/content/uz/proto-slides";
import { lessonFlow } from "@/lib/lesson-flow";
import {
  bind,
  blockOf,
  divide,
  factOf,
  fieldsOf,
  gapsOf,
  growthOf,
  isTime,
  isWeek,
  matrixOf,
  measureOf,
  ownNumber,
  readLegend,
  ribbons,
  unquoted,
} from "@/lib/lesson-text";

const art = Object.entries(lessonArt).flatMap(([id, own]) => (own ? [{ id, own }] : []));
const files = readdirSync("src/assets/lesson-art").map((file) => file.replace(/\.webp$/, ""));

// How many scenes an infographic needs.
function scenesOf(
  figure: Figure,
  { look, against, floor, counted, overlap, by, items }: FigureArt,
): number {
  switch (figure.kind) {
    case "bars":
      return against || floor ? figure.groups.flatMap((group) => group.bars).length : 0;
    case "equation":
      // Counted cards may all be drawn by one scene.
      return counted ? Math.min(items?.length ?? 0, 1) : figure.items.length;
    case "formula":
      return look === "hub" || look === "trail"
        ? figure.parts.length + 1
        : look === "talk"
          ? new Set(figure.parts.map((part) => part.label)).size
          : look === "loop"
            ? 2
            : figure.parts.length;
    case "contrast":
      return 2;
    case "chain":
      // A way through blocks: what goes in, every block and what comes out.
      return by ? figure.items.length + 2 : 1;
    case "funnel":
      return overlap ? 0 : 1;
    case "timeline":
    case "venn":
      return 1;
    case "matrix":
      return figure.rows.length;
    default:
      return "items" in figure ? figure.items.length : 0;
  }
}

// How many scenes the items of a slide need; its own large scene is counted apart.
function itemsOf(slide: DeckSlide): number {
  switch (slide.kind) {
    case "points":
    case "route":
    case "cards":
    case "scores":
    case "outcomes":
    case "nest":
      return slide.items.length;
    case "stat":
      // A fact in percent is drawn as twenty shops or as a hundred balls.
      return slide.facts.filter((fact) => !fact.value.includes("%")).length;
    case "form":
      return slide.fields.length;
    case "equation":
      return slide.lines.reduce((count, line) => count + line.factors.length + 1, 0);
    case "matrix":
      return slide.rows.length;
    case "evidence":
      return 2 + slide.quotes.length;
    case "compare":
      return 2;
    case "formula":
      return slide.parts.length;
    case "quote":
      // A part for every gap; a phrase without gaps is one part.
      return gapsOf(slide.template).length;
    case "tasks":
      return slide.groups.length;
    default:
      return 0;
  }
}

// These slides stand on one large scene; a matrix has it beside its conclusion.
const single = new Set([
  "lesson-title",
  "stat",
  "timeline",
  "chain",
  "funnel",
  "matrix",
  "venn",
  "summary",
  "bars",
]);

describe("lessons drawn with 3D scenes", () => {
  it.each(art)("$id has a scene for every item of its infographics and steps", ({ id, own }) => {
    const lesson = allLessons.find((item) => item.id === id);
    expect(lesson, id).toBeDefined();
    const figures = lesson!.theory.flatMap((block) => (block.figure ? [block.figure] : []));
    expect(own.figures).toHaveLength(figures.length);
    figures.forEach((figure, i) => {
      const scenes: FigureArt = own.figures[i]!;
      expect(scenes.items ?? [], `${figure.kind}: ${figure.title}`).toHaveLength(
        scenesOf(figure, scenes),
      );
      // Bars on both sides of one zero line: some run forward, and some turn back.
      if (scenes.against) {
        const bars = figure.kind === "bars" ? figure.groups.flatMap((group) => group.bars) : [];
        expect(figure.kind === "bars" && figure.groups).toHaveLength(1);
        expect(scenes.against.length).toBeGreaterThan(0);
        expect(scenes.against.length).toBeLessThan(bars.length);
        for (const bar of scenes.against) expect(bars[bar]).toBeDefined();
      }
      // A card for each thing counted: the piles are whole numbers and make the sum beside them, or
      // what is left when the others are taken from the first.
      if (scenes.counted) {
        const counts = figure.kind === "equation" ? figure.items.map((x) => Number(x.value)) : [];
        const sign = figure.kind === "equation" && figure.ops.includes("−") ? -1 : 1;
        expect(counts.length).toBeGreaterThan(2);
        expect(counts.every(Number.isInteger)).toBe(true);
        expect(counts.slice(0, -1).reduce((sum, count) => sum + sign * count)).toBe(counts.at(-1));
      }
      // Two sets and what they share, which is no larger than either.
      if (scenes.overlap) {
        const [found, there, both, ...more] = figure.kind === "funnel" ? figure.items : [];
        expect(more).toHaveLength(0);
        expect(both!.value).toBeGreaterThan(0);
        expect(both!.value).toBeLessThan(Math.min(found!.value, there!.value));
      }
      // A bar to clear stands at its percent.
      if (scenes.floor) {
        const bars = figure.kind === "bars" ? figure.groups.flatMap((group) => group.bars) : [];
        for (const bar of bars) expect(bar.value > 0 && bar.value <= 100, bar.label).toBe(true);
      }
      // Who takes a stop is said for every stop, and the stops under one tag are taken by one. The
      // same goes for the blocks of a chain and the words that name who does their work.
      if (scenes.by) {
        const tags =
          figure.kind === "route"
            ? figure.items.map((stop) => stop.tag)
            : figure.kind === "chain"
              ? figure.items.map((item) => blockOf(item).who)
              : [];
        expect(scenes.by).toHaveLength(tags.length);
        expect(tags).not.toContain("");
        const takers = new Set(tags.map((tag, j) => `${tag} ${scenes.by![j]}`));
        expect(takers.size).toBe(new Set(tags).size);
      }
      // Browser, server, model and database, in this order.
      if (scenes.look === "layers") {
        expect(figure.kind === "formula" && figure.parts).toHaveLength(4);
      }
      // Every state of the screen has its own phone with the words a person sees there.
      if (scenes.screens) {
        const notes = figure.kind === "cards" ? figure.items.map((item) => item.note) : [];
        expect(scenes.screens).toHaveLength(notes.length);
      }
      // A conversation has two sides; a loop has steps to go round and one exit.
      if (figure.kind === "formula" && scenes.look === "talk") {
        expect(new Set(figure.parts.map((part) => part.label)).size).toBe(2);
      }
      if (figure.kind === "formula" && scenes.look === "loop") {
        expect(figure.parts.length).toBeGreaterThanOrEqual(3);
      }
      if (figure.kind === "bars" && scenes.units) {
        const first = figure.groups[0]!.bars;
        expect(scenes.units).toHaveLength(first.length);
        // One organisation stands for 5%.
        for (const bar of first) expect(bar.value % 5, bar.label).toBe(0);
      }
      // One ball stands for one of a hundred.
      if (scenes.hundred) {
        const bars = figure.kind === "bars" ? figure.groups.flatMap((group) => group.bars) : [];
        expect(bars.length).toBeGreaterThan(0);
        for (const bar of bars) expect(Number.isInteger(bar.value), bar.label).toBe(true);
      }
      if (scenes.main || scenes.ban) expect(figure.kind).toBe("cards");
      if (figure.kind === "formula" && scenes.numbers) {
        expect(scenes.numbers).toHaveLength(figure.parts.length);
        scenes.numbers.forEach((number, j) => {
          if (number) expect(figure.parts[j]!.value).toContain(number);
        });
      }
      // Before the fixes and after them, a shield for every mark.
      if (scenes.shields) {
        expect(figure.kind === "matrix" && figure.head).toHaveLength(3);
        const marks = figure.kind === "matrix" ? figure.rows.flatMap((row) => row.cells) : [];
        for (const mark of marks) expect(["+", "±", "−"]).toContain(mark);
      } else if (figure.kind === "matrix") {
        // The conclusion under the marks is about these criteria.
        expect(readLegend(figure.legend).end).not.toBe("");
        expect(scenes.end).toBeDefined();
        for (const column of scenes.focus ?? []) expect(figure.head[column + 1]).toBeDefined();
      }
    });
    const steps = lessonFlow(lesson!, "ru")!.filter((stage) => stage.kind === "step");
    expect(own.steps).toHaveLength(steps.length);
  });

  it.each(art)("$id has scenes for every slide in every language", ({ id, own }) => {
    for (const [locale, decks] of Object.entries({ ru, kk, en, uz, ky, fr, it: itSlides })) {
      const slides = decks[id] ?? [];
      expect(own.deck, locale).toHaveLength(slides.length);
      slides.forEach((slide, i) => {
        const scenes: SlideArt = own.deck[i]!;
        const place = `${locale} ${i + 1} ${slide.kind}`;
        expect(scenes.items ?? [], place).toHaveLength(itemsOf(slide));
        // The balls of a percent take the place of the scene beside it.
        if (single.has(slide.kind) && !scenes.hundred) {
          expect(scenes.scene, place).toBeDefined();
        }
        if (scenes.hundred)
          expect(slide.kind === "stat" && slide.value, place).toMatch(/^\d+\s?%$/);
        // The number every aim has to reach or to keep is drawn large.
        if (scenes.main) {
          const notes = slide.kind === "cards" ? slide.items.map((item) => item.note) : [];
          expect(notes.map(measureOf), place).toHaveLength(scenes.items!.length);
          expect(notes.map(measureOf), place).not.toContain(undefined);
        }
        if (slide.kind === "quote") {
          expect(gapsOf(slide.template), place).toHaveLength(scenes.items!.length);
        }
      });
    }
  });

  it("has a file with the right proportions for every scene and no spare files", () => {
    const named = files.map((name) => picture(name as Parameters<typeof picture>[0]));
    for (const [i, { src, width, height }] of named.entries()) {
      expect(src, files[i]).toBeTruthy();
      expect(width * height, files[i]).toBeGreaterThan(0);
    }
    const used = new Set(JSON.stringify(lessonArt).match(/[a-z]+/g));
    // Drawn by the components themselves: the marks of rules, examples, places and checks, and the
    // shields of an agent under attack.
    const built = [
      "shield",
      "dented",
      "pierced",
      "open",
      "closed",
      "pin",
      "rule",
      "bulb",
      "quizb",
      "clip",
      "bullseye",
      "signpost",
    ];
    for (const name of files) expect(used.has(name) || built.includes(name), name).toBe(true);
  });
});

describe("readings of the lesson's text", () => {
  it("keeps short words, ranges and dashes where a line may not break", () => {
    expect(bind("40 минут на 10 работ")).toBe("40\u00a0минут на\u00a010\u00a0работ");
    expect(bind("выделить 1–2 пятна")).toBe("выделить 1–\u20602\u00a0пятна");
    expect(bind("точные — медленные")).toBe("точные\u00a0— медленные");
    expect(bind("общий ИИ-чат")).toBe("общий ИИ-\u2060чат");
    expect(bind("Wi-Fi дома")).toBe("Wi-\u2060Fi дома");
    expect(bind("после 3-минутного видео")).toBe("после 3-\u2060минутного видео");
    expect(bind("as it is")).toBe("as it is");
    expect(bind("пропусков ≤ 13%")).toBe("пропусков ≤\u00a013%");
  });

  it("divides only long words, and only between syllables", () => {
    const parts = (text: string) => divide(text).split("\u00ad");
    expect(parts("Документтериңизге таянуу")).toEqual(["Доку", "мент", "те", "ри", "ңизге таянуу"]);
    expect(parts("Anonimlashtirish")).toEqual(["Ano", "nim", "lash", "ti", "rish"]);
    expect(parts("Опора на ваши документы")).toEqual(["Опора на ваши документы"]);
  });

  it("finds the number to draw large, with its sign and with what it turns into", () => {
    expect(measureOf("43 → ≤ 26 мин")).toBe("43 → ≤ 26");
    expect(measureOf("> 34 минут или > 13% пропусков")).toBe("> 34");
    expect(measureOf("пропусков ≤ 13%")).toBe("≤ 13%");
    expect(measureOf("0 имён и классов в запросах")).toBe("0");
    expect(measureOf("без числа")).toBeUndefined();
  });

  it("splits a phrase into a part for every gap, whichever side its words stand on", () => {
    expect(gapsOf("Когда [ситуация], я хочу [действие], чтобы [результат]")).toEqual([
      "Когда [ситуация]",
      "я хочу [действие]",
      "чтобы [результат]",
    ]);
    expect(gapsOf("Мы верим, что [решение] изменит [метрику] с [база] до [цель]")).toEqual([
      "Мы верим, что [решение]",
      "изменит [метрику]",
      "с [база]",
      "до [цель]",
    ]);
    expect(gapsOf("Biz ishonamizki, [yechim] [baza]dan [maqsad]gacha oʻzgartiradi")).toEqual([
      "Biz ishonamizki, [yechim]",
      "[baza]dan",
      "[maqsad]gacha oʻzgartiradi",
    ]);
    expect(gapsOf("Хорошая модель, без пробелов")).toEqual(["Хорошая модель, без пробелов"]);
  });

  it("tells the number of a fact from its label and from an ordinal", () => {
    expect(factOf("Практика — 70 минут")).toEqual({
      value: "70 минут",
      number: "70",
      label: "Практика",
    });
    expect(factOf("Бастау нүктесі — 1-сабақтағы 3 сұхбат").number).toBe("3");
    expect(factOf("2 академических часа").label).toBeUndefined();
  });

  it("joins neighbouring places over a road and keeps the minutes of every step", () => {
    const tags = (names: string[]) => ribbons(names.map((tag) => ({ tag }))).map((r) => r.count);
    expect(tags(["На занятии", "На занятии", "Дома"])).toEqual([2, 1]);
    expect(tags(["10 мин", "10 мин", "15 мин"])).toEqual([1, 1, 1]);
  });

  it("tells a week of the course from minutes", () => {
    for (const week of ["Неделя 11", "11-апта", "Week 11", "11-hafta", "Semaine 11"]) {
      expect([week, isWeek(week), isTime(week)]).toEqual([week, true, false]);
    }
    for (const time of ["15 мин", "15 min", "15 daq"]) {
      expect([time, isWeek(time), isTime(time)]).toEqual([time, false, true]);
    }
    expect([isWeek("Дома"), isTime("Дома")]).toEqual([false, false]);
  });

  it("reads a number that grew, the fields of a record and the words on a screen", () => {
    for (const text of ["5 000 → 75 000", "5,000 → 75,000", "5.000 → 75.000"]) {
      expect(growthOf(text)?.map((side) => side.count)).toEqual([5000, 75000]);
    }
    expect(growthOf("43 → 26")).toBeNull();
    expect(growthOf("≈ 6")).toBeNull();
    expect(fieldsOf("Шаг, цитата, причина")).toEqual(["Шаг", "Цитата", "Причина"]);
    expect(unquoted("«Разбираем решение…»")).toBe("Разбираем решение…");
    expect(unquoted("«\u202fAnalyse de la solution…\u202f»")).toBe("Analyse de la solution…");
    expect(unquoted("Таблица разбора с цитатами")).toBe("Таблица разбора с цитатами");
  });

  it("splits the blocks of a scheme in every language the same way", () => {
    expect(blockOf("Обезличивание — код, новизна")).toEqual({
      title: "Обезличивание",
      who: "код",
      mark: "новизна",
    });
    const schemes = (["ru", "kk", "en", "uz", "ky", "fr", "it"] as const).map((locale) => {
      const lesson = getContent(locale).allLessons.find(({ id }) => id === "m2-l6");
      const chain = lesson!.theory.find(({ figure }) => figure?.kind === "chain")!.figure!;
      const blocks = chain.kind === "chain" ? chain.items.map(blockOf) : [];
      // Who does the work, as the number of the first block done by the same one.
      const same = blocks.map(({ who }) => blocks.findIndex((block) => block.who === who));
      return { same, novel: blocks.map(({ mark }) => Boolean(mark)) };
    });
    for (const scheme of schemes) {
      expect(scheme.same).toEqual([0, 0, 2, 0, 4]);
      expect(scheme.novel).toEqual([true, false, true, false, false]);
    }
  });

  it("reads the marks of a legend and its conclusion", () => {
    expect(readLegend("+ хорошо · − плохо. Быстрых способов нет.")).toEqual({
      marks: [
        ["+", "хорошо"],
        ["−", "плохо"],
      ],
      end: "Быстрых способов нет.",
    });
    expect(readLegend("+ ловит, ± отчасти, − не ловит. Вывод.")).toEqual({
      marks: [
        ["+", "ловит"],
        ["±", "отчасти"],
        ["−", "не ловит"],
      ],
      end: "Вывод.",
    });
    expect(readLegend("Оценки студента").marks).toEqual([]);
  });

  it("reads the marks of the attacks in every language, without the full stop after them", () => {
    for (const locale of ["ru", "kk", "en", "uz", "ky", "fr", "it"] as const) {
      const lesson = getContent(locale).allLessons.find(({ id }) => id === "m2-l7");
      const attacks = lesson!.theory.find(({ figure }) => figure?.kind === "matrix")!.figure!;
      const { marks, end } = readLegend(attacks.kind === "matrix" ? attacks.legend : "");
      expect(
        marks.map(([mark]) => mark),
        locale,
      ).toEqual(["+", "±", "−"]);
      for (const [, text] of marks) expect(text, locale).toMatch(/\p{L}$/u);
      expect(end, locale).toBe("");
    }
  });

  it("takes the number a stage carries in its own title", () => {
    expect(ownNumber("0 — подсказчик")).toEqual({ number: "0", title: "подсказчик" });
    expect(ownNumber("Проблема")).toEqual({ number: null, title: "Проблема" });
  });

  it("merges a matrix with its table only when both hold the same marks", () => {
    const block = allLessons
      .find((lesson) => lesson.id === "m1-l2")!
      .theory.find(({ figure }) => figure?.kind === "matrix")!;
    const merged = matrixOf(block)!;
    expect(merged.rows.map((row) => row.name)).toEqual(block.table!.rows.map((row) => row[0]));
    const other = block.table!.rows.map((row, i) =>
      i ? row : [row[0]!, ...row.slice(1).fill("?")],
    );
    expect(matrixOf({ ...block, table: { ...block.table!, rows: other } })).toBeNull();
  });
});
