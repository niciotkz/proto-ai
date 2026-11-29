import { describe, expect, it } from "vitest";
import type { EngCourseText, EngCoursesText } from "@/content/eng-course-build";
import { engCourses as ru } from "@/content/eng-courses";
import { engCourses as kk } from "@/content/kk/eng-courses";
import { engCourses as en } from "@/content/en/eng-courses";
import { engCourses as uz } from "@/content/uz/eng-courses";
import { engCourses as ky } from "@/content/ky/eng-courses";
import {
  engMaterials,
  engProjectBasis,
  engTrackMaterials,
  type EngMaterial,
} from "@/content/eng-materials";
import { engDomains, engPlan, engTracks, planById } from "@/content/engineering-plan";
import {
  checkpointsAfter,
  isLectureCourse,
  loadCourseTexts,
  SEMESTER_WEEKS,
  topicWeeks,
  totalWeeks,
} from "@/lib/eng-syllabus";
import type { ContentLocale } from "@/lib/locale";

const translations: Record<Exclude<ContentLocale, "ru">, EngCoursesText> = { kk, en, uz, ky };

const textsOf = (course: EngCourseText) => [
  ...course.modules.flatMap((m) => [...m.weeks.flatMap((w) => [w.lecture, w.practice]), m.sro]),
  ...Object.values(course.projects),
];

// Digits of a course in sorted order; "25 000" and "25,000" count as one number.
const numbersOf = (course: EngCourseText) =>
  (
    textsOf(course)
      .join(" ")
      .replace(/(\d)[\s,](?=\d{3}(?!\d))/g, "$1")
      .match(/\d+/g) ?? []
  ).sort();

const plan = (id: string) => {
  const found = planById.get(id);
  if (!found) throw new Error(`no discipline ${id}`);
  return found;
};

describe("engineering course plans", () => {
  it("every discipline of the programme has a plan, and only those", () => {
    expect(Object.keys(ru).sort()).toEqual(engPlan.map((p) => p.id).sort());
    expect(Object.keys(engProjectBasis).sort()).toEqual(engPlan.map((p) => p.id).sort());
  });

  it("every Russian plan has five modules of three filled weeks", () => {
    for (const [id, course] of Object.entries(ru)) {
      expect(course.modules, id).toHaveLength(5);
      for (const module of course.modules) expect(module.weeks, id).toHaveLength(3);
      for (const text of textsOf(course)) expect(text.trim(), id).not.toBe("");
    }
  });

  it("project topics follow the basis of each discipline: product types or industries", () => {
    for (const [id, course] of Object.entries(ru)) {
      const keys = engProjectBasis[id] === "domain" ? engDomains : engTracks;
      expect(Object.keys(course.projects), id).toEqual([...keys]);
    }
  });

  for (const [lang, courses] of Object.entries(translations)) {
    it(`${lang} keeps the disciplines, shape and numbers of the Russian plans`, () => {
      expect(Object.keys(courses)).toEqual(Object.keys(ru));
      for (const [id, course] of Object.entries(ru)) {
        const other = courses[id]!;
        const where = `${lang} ${id}`;
        expect(Object.keys(other.projects), where).toEqual(Object.keys(course.projects));
        expect(textsOf(other).length, where).toBe(textsOf(course).length);
        expect(numbersOf(other), where).toEqual(numbersOf(course));
        // Loanwords («Ретроспектива», «Контент-маркетинг») may match Russian; whole plans may not.
        const russian = new Set(textsOf(course));
        const same = textsOf(other).filter((text) => russian.has(text));
        expect(same.length, `${where}: ${same.join(" | ")}`).toBeLessThanOrEqual(3);
      }
    });
  }

  it("English has no Cyrillic, and Uzbek keeps only ИП and ТОО in Cyrillic", () => {
    for (const course of Object.values(en)) {
      for (const text of textsOf(course)) expect(text).not.toMatch(/[А-Яа-яЁё]/);
    }
    for (const course of Object.values(uz)) {
      for (const text of textsOf(course)) {
        expect(text.replace(/ИП|ТОО/g, "")).not.toMatch(/[А-Яа-яЁё]/);
        // oʻ and gʻ take U+02BB, the apostrophe U+02BC; no ASCII or typographic quotes.
        expect(text).not.toMatch(/['‘’]/);
        expect(text).not.toMatch(/[oOgG]ʼ/);
        expect(text).not.toMatch(/(?<![oOgG])ʻ/);
      }
    }
  });

  it("loads the plans of one language at a time", async () => {
    expect(await loadCourseTexts("ru")).toEqual(ru);
    for (const [lang, courses] of Object.entries(translations)) {
      expect(await loadCourseTexts(lang as ContentLocale)).toEqual(courses);
    }
  });
});

describe("engineering materials", () => {
  const check = (where: string, material: EngMaterial) => {
    expect(["book", "course", "docs", "paper", "portal", "law"], where).toContain(material.kind);
    expect(material.title.trim(), where).not.toBe("");
    if (material.page) expect(material.url, where).toMatch(/^\/[a-z]/);
    else if (material.url) expect(material.url, where).toMatch(/^https:\/\/[^\s]+$/);
  };

  it("every discipline has at least three sources with valid links", () => {
    for (const { id } of engPlan) {
      const list = engMaterials[id] ?? [];
      expect(list.length, id).toBeGreaterThanOrEqual(3);
      for (const material of list) check(`${id}: ${material.title}`, material);
    }
  });

  it("every product type has its own sources for the elective blocks", () => {
    for (const track of engTracks) {
      const list = engTrackMaterials[track];
      expect(list.length, track).toBeGreaterThanOrEqual(2);
      for (const material of list) check(`${track}: ${material.title}`, material);
    }
  });
});

describe("engineering syllabus weeks", () => {
  it("a one-semester course has a midterm after week 7 and week 15, then the exam", () => {
    const db = plan("db");
    expect(totalWeeks(db)).toBe(SEMESTER_WEEKS);
    expect(topicWeeks(db, 0)).toEqual({ from: 1, to: 1 });
    expect(topicWeeks(db, 14)).toEqual({ from: 15, to: 15 });
    expect(checkpointsAfter(db, 6)).toEqual([{ kind: "rk1", semester: null }]);
    expect(checkpointsAfter(db, 14)).toEqual([
      { kind: "rk2", semester: null },
      { kind: "exam", semester: null },
    ]);
    for (const index of [0, 5, 7, 13]) expect(checkpointsAfter(db, index)).toEqual([]);
  });

  it("a course of several semesters spreads its topics and repeats the checkpoints", () => {
    const pe = plan("pe");
    expect(totalWeeks(pe)).toBe(60);
    expect(topicWeeks(pe, 0)).toEqual({ from: 1, to: 4 });
    expect(topicWeeks(pe, 14)).toEqual({ from: 57, to: 60 });
    expect(checkpointsAfter(pe, 1)).toEqual([{ kind: "rk1", semester: 1 }]);
    expect(checkpointsAfter(pe, 3)).toEqual([
      { kind: "rk2", semester: 1 },
      { kind: "exam", semester: 1 },
    ]);
    const lang = plan("lang");
    expect(checkpointsAfter(lang, 7)).toEqual([
      { kind: "rk2", semester: 1 },
      { kind: "exam", semester: 1 },
    ]);
  });

  it("every lecture course gets two midterms and an exam per semester; other kinds get none", () => {
    for (const discipline of engPlan) {
      const all = Array.from({ length: 15 }, (_, i) => checkpointsAfter(discipline, i)).flat();
      if (isLectureCourse(discipline)) {
        expect(all, discipline.id).toHaveLength(discipline.semesters.length * 3);
      } else {
        expect(all, discipline.id).toEqual([]);
      }
      const weeks = Array.from({ length: 15 }, (_, i) => topicWeeks(discipline, i));
      expect(weeks[0]!.from, discipline.id).toBe(1);
      expect(weeks[14]!.to, discipline.id).toBe(totalWeeks(discipline));
    }
  });
});
