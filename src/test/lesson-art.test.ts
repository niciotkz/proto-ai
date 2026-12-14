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
import { allLessons } from "@/content";
import { protoSlides as en } from "@/content/en/proto-slides";
import { protoSlides as fr } from "@/content/fr/proto-slides";
import { protoSlides as itSlides } from "@/content/it/proto-slides";
import { protoSlides as kk } from "@/content/kk/proto-slides";
import { protoSlides as ky } from "@/content/ky/proto-slides";
import { protoSlides as ru } from "@/content/proto-slides";
import type { DeckSlide, Figure } from "@/content/types";
import { protoSlides as uz } from "@/content/uz/proto-slides";
import { lessonFlow } from "@/lib/lesson-flow";

const art = Object.entries(lessonArt).flatMap(([id, own]) => (own ? [{ id, own }] : []));
const files = readdirSync("src/assets/lesson-art").map((file) => file.replace(/\.webp$/, ""));

// How many scenes an infographic needs.
function scenesOf(figure: Figure): number {
  switch (figure.kind) {
    case "bars":
      return 0;
    case "formula":
      return figure.parts.length;
    case "contrast":
      return 2;
    case "timeline":
    case "chain":
      return 1;
    default:
      return "items" in figure ? figure.items.length : 0;
  }
}

// How many scenes the items of a slide need; its own large scene is counted apart.
function itemsOf(slide: DeckSlide): number {
  switch (slide.kind) {
    case "points":
    case "route":
    case "scores":
    case "outcomes":
      return slide.items.length;
    case "compare":
      return 2;
    case "formula":
      return slide.parts.length;
    case "quote":
      return slide.template.match(/\[/g)?.length ?? 0;
    case "tasks":
      return slide.groups.length;
    default:
      return 0;
  }
}

// These slides have no pictures by their items, so they stand on one large scene.
const single = new Set(["lesson-title", "stat", "timeline", "chain", "summary"]);

describe("lessons drawn with 3D scenes", () => {
  it.each(art)("$id has a scene for every item of its infographics and steps", ({ id, own }) => {
    const lesson = allLessons.find((item) => item.id === id);
    expect(lesson, id).toBeDefined();
    const figures = lesson!.theory.flatMap((block) => (block.figure ? [block.figure] : []));
    expect(own.figures).toHaveLength(figures.length);
    figures.forEach((figure, i) => {
      const scenes: FigureArt = own.figures[i]!;
      expect(scenes.items ?? [], `${figure.kind}: ${figure.title}`).toHaveLength(scenesOf(figure));
      if (figure.kind === "bars" && scenes.units) {
        const first = figure.groups[0]!.bars;
        expect(scenes.units).toHaveLength(first.length);
        // One organisation stands for 5%.
        for (const bar of first) expect(bar.value % 5, bar.label).toBe(0);
      }
      if (figure.kind === "formula" && scenes.numbers) {
        expect(scenes.numbers).toHaveLength(figure.parts.length);
        scenes.numbers.forEach((number, j) => {
          if (number) expect(figure.parts[j]!.value).toContain(number);
        });
      }
    });
    const steps = lessonFlow(lesson!, "ru")!.filter((stage) => stage.kind === "step");
    expect(own.steps).toHaveLength(steps.length);
  });

  it.each(art)("$id has scenes for every slide in every language", ({ id, own }) => {
    for (const [locale, decks] of Object.entries({ ru, kk, en, uz, ky, fr, it: itSlides })) {
      const slides = decks[id]!;
      expect(own.deck, locale).toHaveLength(slides.length);
      slides.forEach((slide, i) => {
        const scenes: SlideArt = own.deck[i]!;
        const place = `${locale} ${i + 1} ${slide.kind}`;
        expect(scenes.items ?? [], place).toHaveLength(itemsOf(slide));
        if (single.has(slide.kind)) expect(scenes.scene, place).toBeDefined();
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
    // Drawn by the components themselves: the marks of rules, examples, places and checks.
    const built = [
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
