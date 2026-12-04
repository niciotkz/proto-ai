// The discipline catalog (/disciplines): the structure in src/content/edu-catalog-plan.ts, the
// sample plans and the search in src/lib/edu-catalog-model.ts, and its text in five languages.
import { describe, expect, it } from "vitest";

import { eduCatalogText as ru, type EduCatalogText } from "@/content/edu-catalog";
import { eduStructure } from "@/content/edu-catalog-plan";
import { eduCatalogText as en } from "@/content/en/edu-catalog";
import { eduCatalogText as kk } from "@/content/kk/edu-catalog";
import { eduCatalogText as ky } from "@/content/ky/edu-catalog";
import { eduCatalogText as uz } from "@/content/uz/edu-catalog";
import { loadEduCatalog } from "@/lib/edu-catalog";
import {
  ENGINEERING_GROUP,
  allDisciplines,
  areaOf,
  eduAreaCodes,
  eduDirections,
  eduGroups,
  eduOod,
  findGroup,
  groupPlan,
  groupsIn,
  keyDisciplines,
  planCredits,
  searchGroups,
} from "@/lib/edu-catalog-model";
import { lmsStrings } from "@/lms/strings";

const texts = { ru, kk, en, uz, ky } as const;
type CatalogLocale = keyof typeof texts;
const locales = Object.keys(texts) as CatalogLocale[];

const valuesOf = (text: EduCatalogText) => [
  ...Object.values(text.areas).flatMap((area) => [area.name, area.about]),
  ...Object.values(text.directions),
  ...Object.values(text.groups),
  ...Object.values(text.disciplines),
];
const sum = (rows: readonly { credits: number }[]) =>
  rows.reduce((total, row) => total + row.credits, 0);

describe("Discipline catalog: structure", () => {
  it("covers the 12 areas, 43 directions and 137 groups of bachelor's programmes", () => {
    expect(eduAreaCodes).toHaveLength(12);
    expect(eduDirections).toHaveLength(43);
    expect(eduGroups).toHaveLength(137);
  });

  it("gives every code once and puts every group under a direction of an area", () => {
    const unique = (codes: readonly string[]) => new Set(codes).size === codes.length;
    expect(unique(eduDirections.map((direction) => direction.code))).toBe(true);
    expect(unique(eduGroups.map((group) => group.code))).toBe(true);
    for (const direction of eduDirections) {
      expect(eduAreaCodes, direction.code).toContain(areaOf(direction.code));
      expect(direction.isced, direction.code).toMatch(/^\d{4}$/);
      expect(
        eduGroups.some((group) => group.dir === direction.code),
        direction.code,
      ).toBe(true);
    }
    for (const group of eduGroups) {
      expect(group.code).toMatch(/^B\d{3}$/);
      expect(
        eduDirections.some((direction) => direction.code === group.dir),
        group.code,
      ).toBe(true);
    }
    for (const area of eduAreaCodes) expect(groupsIn(area).length, area).toBeGreaterThan(0);
  });

  it("follows the ГОСО: 240 credits, general education 56 (51 mandatory), attestation 8", () => {
    expect(eduStructure).toEqual({ ood: 56, bdpd: 176, ia: 8, total: 240 });
    expect(sum(eduOod)).toBe(56);
    expect(sum(eduOod.filter((row) => row.component === "ok"))).toBe(51);
    for (const group of eduGroups) {
      const plan = groupPlan(group);
      expect(sum(plan.filter((row) => row.cycle === "ood")), group.code).toBe(56);
      expect(sum(plan.filter((row) => row.cycle === "ia")), group.code).toBe(8);
      expect(planCredits(plan), group.code).toBeLessThanOrEqual(eduStructure.total);
      expect(new Set(plan.map((row) => row.id)).size, group.code).toBe(plan.length);
      const starts = plan.map((row) => row.semesters[0] ?? 0);
      expect(starts, group.code).toEqual([...starts].sort((a, b) => a - b));
      for (const row of plan) {
        for (const semester of row.semesters) {
          expect(semester, `${group.code} ${row.id}`).toBeGreaterThanOrEqual(1);
          expect(semester, `${group.code} ${row.id}`).toBeLessThanOrEqual(8);
        }
      }
      // Every specialty has basic and major disciplines of its own.
      const { bd, pd } = keyDisciplines(group);
      expect(bd.length, group.code).toBeGreaterThan(0);
      expect(pd.length, group.code).toBeGreaterThan(0);
      expect(
        pd.some((id) => bd.includes(id)),
        group.code,
      ).toBe(false);
    }
  });

  it("marks only medicine, dentistry and paediatrics as integrated programmes", () => {
    expect(eduGroups.filter((group) => group.integrated).map((group) => group.code)).toEqual([
      "B086",
      "B087",
      "B088",
    ]);
  });

  it("keeps Proto AI Engineering under information technologies", () => {
    expect(findGroup(ENGINEERING_GROUP)?.dir).toBe("6B061");
  });
});

describe("Discipline catalog: text", () => {
  it("names every area, direction, group and discipline in all five languages", () => {
    for (const locale of locales) {
      const text = texts[locale];
      expect(sorted(Object.keys(text.areas)), locale).toEqual(sorted(eduAreaCodes));
      expect(sorted(Object.keys(text.directions)), locale).toEqual(
        sorted(eduDirections.map((direction) => direction.code)),
      );
      expect(sorted(Object.keys(text.groups)), locale).toEqual(
        sorted(eduGroups.map((group) => group.code)),
      );
      expect(sorted(Object.keys(text.disciplines)), locale).toEqual(
        sorted(Object.keys(ru.disciplines)),
      );
      for (const value of valuesOf(text)) {
        expect(value.trim(), locale).not.toBe("");
        expect(value, locale).toBe(value.trim());
      }
    }
  });

  it("names only the disciplines that some plan uses", () => {
    expect(sorted(allDisciplines())).toEqual(sorted(Object.keys(ru.disciplines)));
  });

  it("translates the names rather than copying the Russian", () => {
    for (const locale of ["kk", "ky"] as const) {
      const text = valuesOf(texts[locale]);
      const russian = valuesOf(ru);
      const same = text.filter((value, i) => value === russian[i]).length;
      // Words such as «Химия» or «Психология» are the same in Kazakh and Kyrgyz; little else is.
      expect(same / text.length, locale).toBeLessThan(0.2);
    }
    for (const locale of ["en", "uz"] as const) {
      for (const value of valuesOf(texts[locale])) {
        expect(value, `${locale}: ${value}`).not.toMatch(/[А-Яа-яЁё]/);
      }
    }
  });

  it("writes Uzbek with the project's ʻ (oʻ, gʻ) and ʼ, never a plain apostrophe", () => {
    for (const value of valuesOf(uz)) {
      expect(value, value).not.toMatch(/['‘’`]/);
    }
  });

  it("has the catalog's interface text in every language", () => {
    for (const [locale, strings] of Object.entries(lmsStrings)) {
      const c = strings.engineering.catalog;
      expect(c.lead(12, 137), locale).toMatch(/12[\s\S]*137/);
      expect(c.eng.text("B057", "IT", 49), locale).toMatch(/B057[\s\S]*49/);
      expect(c.results(3), locale).toContain("3");
    }
  });
});

describe("Discipline catalog: search and loading", () => {
  it("finds a specialty by code, by name or by one of its disciplines", () => {
    expect(searchGroups(ru, "b057").map((match) => match.group.code)).toEqual(["B057"]);
    expect(searchGroups(ru, "   ")).toEqual([]);
    const byDiscipline = searchGroups(ru, "сопротивление материалов");
    expect(byDiscipline.length).toBeGreaterThan(0);
    for (const match of byDiscipline) {
      expect(match.byName).toBe(false);
      expect(match.disciplines).toContain("strength");
    }
    // ё and е are one letter for the search.
    expect(searchGroups(ru, "летная").map((match) => match.group.code)).toContain("B167");
    // Matches by name come before those found by a discipline.
    const mixed = searchGroups(ru, "биолог");
    const firstByDiscipline = mixed.findIndex((match) => !match.byName);
    expect(mixed.slice(firstByDiscipline).every((match) => !match.byName)).toBe(true);
  });

  it("searches in the reader's language", () => {
    for (const locale of locales) {
      const text = texts[locale];
      const codes = searchGroups(text, text.groups[ENGINEERING_GROUP]).map(
        (match) => match.group.code,
      );
      expect(codes, locale).toContain(ENGINEERING_GROUP);
    }
  });

  it("loads the structure with the text of the reader's language", async () => {
    for (const locale of locales) {
      const catalog = await loadEduCatalog(locale);
      expect(catalog.text, locale).toBe(texts[locale]);
      expect(catalog.model.eduGroups, locale).toBe(eduGroups);
    }
  });
});

function sorted(keys: readonly string[]) {
  return [...keys].sort();
}
