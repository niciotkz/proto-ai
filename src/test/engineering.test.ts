import { describe, expect, it } from "vitest";

import { engineering as ru, type EngineeringText } from "@/content/engineering";
import {
  CREDIT_HOURS,
  ENG_TOTAL_CREDITS,
  GOSO_CYCLES,
  creditsIn,
  domainFacets,
  engDomains,
  engPlan,
  engStrands,
  engTracks,
  facetDiscipline,
  planById,
} from "@/content/engineering-plan";
import {
  disciplineProgress,
  electiveTrack,
  engineeringTexts,
  levelReached,
  profileOf,
  projectItems,
  projectTheoryCount,
} from "@/lib/engineering";
import { isEngineeringId, isEngineeringMark } from "@/lib/engineering-marks";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const translations = (["kk", "en", "uz", "ky"] as const).map(
  (locale) => [locale, engineeringTexts[locale]] as const,
);

// Every string of a text with its path, to compare languages leaf by leaf.
function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, `${path}.${key}`));
  }
  return [];
}

const cyrillic = /[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/;

describe("Proto AI Engineering plan", () => {
  it("adds up to the state standard: 240 credits, 30 a semester, 56 / 176 / 8 by cycle", () => {
    expect(sum(engPlan.map((plan) => plan.credits))).toBe(ENG_TOTAL_CREDITS);
    for (let semester = 1; semester <= 8; semester++) {
      expect(sum(engPlan.map((plan) => creditsIn(plan, semester)))).toBe(30);
    }
    const byCycle = (cycles: string[]) =>
      sum(engPlan.filter((plan) => cycles.includes(plan.cycle)).map((plan) => plan.credits));
    expect(byCycle(["ood"])).toBe(GOSO_CYCLES.ood);
    expect(byCycle(["bd", "pd"])).toBe(GOSO_CYCLES.bdpd);
    expect(byCycle(["ia"])).toBe(GOSO_CYCLES.ia);
    // The mandatory component of the general cycle is 51 credits, its university part 5.
    const ood = engPlan.filter((plan) => plan.cycle === "ood");
    expect(sum(ood.filter((plan) => plan.component === "ok").map((plan) => plan.credits))).toBe(51);
    expect(ENG_TOTAL_CREDITS * CREDIT_HOURS).toBe(7200);
  });

  it("has unique ids, known strands and prerequisites that come first", () => {
    expect(planById.size).toBe(engPlan.length);
    for (const plan of engPlan) {
      expect(engStrands).toContain(plan.strand);
      expect(plan.ai.every((level) => level >= 1 && level <= 5)).toBe(true);
      for (const id of plan.after) {
        const before = planById.get(id);
        expect(before, `${plan.id} needs ${id}`).toBeDefined();
        expect(before!.semesters[0]).toBeLessThanOrEqual(plan.semesters[0]!);
      }
    }
    // Every industry facet is taught in a discipline of the plan; the three electives exist.
    for (const id of Object.values(facetDiscipline)) expect(planById.has(id)).toBe(true);
    expect(engPlan.filter((plan) => plan.elective).map((plan) => plan.elective)).toEqual([1, 2, 3]);
  });
});

describe("Proto AI Engineering text", () => {
  function checkShape(text: EngineeringText) {
    for (const plan of engPlan) {
      const own = text.disciplines[plan.id];
      expect(own, plan.id).toBeDefined();
      expect(own!.core).toHaveLength(ru.disciplines[plan.id]!.core.length);
      expect(own!.core).toHaveLength(5);
      expect(Boolean(own!.tracks), `${plan.id} tracks`).toBe(Boolean(plan.byTrack));
      if (plan.byTrack) expect(Object.keys(own!.tracks!).sort()).toEqual([...engTracks].sort());
    }
    expect(Object.keys(text.disciplines).sort()).toEqual(engPlan.map((plan) => plan.id).sort());
    for (const track of engTracks) {
      expect(text.tracks[track].electives).toHaveLength(3);
      text.tracks[track].electives.forEach((elective, i) =>
        expect(elective.topics).toHaveLength(ru.tracks[track].electives[i]!.topics.length),
      );
    }
    for (const domain of engDomains) {
      expect(Object.keys(text.domains[domain].facets).sort()).toEqual([...domainFacets].sort());
    }
    expect(Object.keys(text.strands).sort()).toEqual([...engStrands].sort());
    expect(text.years.map((year) => year.criteria.length)).toEqual(
      ru.years.map((year) => year.criteria.length),
    );
    expect(text.principles).toHaveLength(ru.principles.length);
    expect(text.research.map((item) => item.url)).toEqual(ru.research.map((item) => item.url));
  }

  it("has the same shape in all five languages", () => {
    checkShape(ru);
    for (const [, text] of translations) checkShape(text);
  });

  it("is translated: no Russian is left in any other language", () => {
    const source = new Map(leaves(ru));
    for (const [locale, text] of translations) {
      for (const [path, value] of leaves(text)) {
        if (path.endsWith(".url")) continue;
        if (locale === "en") {
          expect(value, `${locale}${path}`).not.toMatch(cyrillic);
        } else if (locale === "uz") {
          // Uzbek keeps Kazakhstan's ИП and ТОО as they are.
          expect(value.replace(/ИП|ТОО/g, ""), `${locale}${path}`).not.toMatch(cyrillic);
        } else if (value === source.get(path) && cyrillic.test(value)) {
          // A Cyrillic language may share a word or two with Russian, not a phrase.
          const words = value.split(/\s+/).filter((word) => cyrillic.test(word));
          expect(words.length, `${locale}${path}: ${value}`).toBeLessThan(3);
        }
      }
    }
  });

  it("keeps the running case numbers in every language", () => {
    const numbers = (text: EngineeringText) =>
      ["proto-ai", "practice-1", "practice-2", "finance", "marketing", "stats"].map((id) =>
        (text.disciplines[id]!.example.match(/\d[\d\s,.]*/g) ?? [])
          .map((n) => n.replace(/[\s,.]/g, ""))
          .sort(),
      );
    for (const [, text] of translations) expect(numbers(text)).toEqual(numbers(ru));
  });
});

describe("Proto AI Engineering marks and progress", () => {
  it("accepts the marks a discipline has and nothing else", () => {
    expect(isEngineeringId("eng.db")).toBe(true);
    expect(isEngineeringId("eng.y4")).toBe(true);
    expect(isEngineeringId("eng.profile")).toBe(true);
    expect(isEngineeringId("m1-l1")).toBe(false);
    expect(isEngineeringMark("eng.db", "core:5")).toBe(true);
    expect(isEngineeringMark("eng.db", "core:6")).toBe(false);
    expect(isEngineeringMark("eng.db", "track:iot")).toBe(true);
    expect(isEngineeringMark("eng.db", "domain:edu")).toBe(false);
    expect(isEngineeringMark("eng.law", "domain:health")).toBe(true);
    expect(isEngineeringMark("eng.track-2", "el:fintech:5")).toBe(true);
    expect(isEngineeringMark("eng.track-2", "el:fintech:6")).toBe(false);
    expect(isEngineeringMark("eng.diploma", "layer")).toBe(true);
    expect(isEngineeringMark("eng.y1", "gate:5")).toBe(true);
    expect(isEngineeringMark("eng.profile", "track:ai")).toBe(true);
    expect(isEngineeringMark("eng.profile", "layer")).toBe(false);
  });

  it("builds each student's project theory from the product type and the industry", () => {
    expect(profileOf({ "eng.profile": ["track:web", "domain:edu", "track:ai"] })).toEqual({
      track: "ai",
      minor: null,
      domain: "edu",
    });
    // A second direction is kept beside the main one, never equal to it.
    expect(profileOf({ "eng.profile": ["track:web", "minor:ml", "domain:edu"] })).toEqual({
      track: "web",
      minor: "ml",
      domain: "edu",
    });
    expect(profileOf({ "eng.profile": ["track:ml", "minor:ml"] }).minor).toBeNull();
    const profile = { track: "ai", domain: "edu" } as const;
    const db = planById.get("db")!;
    expect(projectItems(db, ru, profile).map((item) => item.text)).toEqual([
      ru.disciplines["db"]!.tracks!.ai,
    ]);
    const law = planById.get("law")!;
    expect(projectItems(law, ru, profile).map((item) => item.text)).toEqual([
      ru.domains.edu.facets.rules,
    ]);
    const elective = planById.get("track-1")!;
    expect(projectItems(elective, ru, profile)).toHaveLength(5);
    expect(projectItems(elective, ru, { track: null, domain: null })).toHaveLength(0);
    // 17 track topics, 6 industry facets and 3 electives of 5 topics.
    expect(projectTheoryCount(ru, profile)).toBe(17 + 6 + 15);

    // With a second direction each track topic comes twice, and elective II follows the minor.
    const both = { track: "web", minor: "ml", domain: "edu" } as const;
    expect(projectItems(db, ru, both).map((item) => item.track)).toEqual(["web", "ml"]);
    expect(electiveTrack(1, both)).toBe("web");
    expect(electiveTrack(2, both)).toBe("ml");
    expect(electiveTrack(3, both)).toBe("web");
    expect(electiveTrack(2, profile)).toBe("ai");
    expect(projectTheoryCount(ru, both)).toBe(17 * 2 + 6 + 15);

    const steps = { "eng.db": ["core:1", "core:2", "track:ai", "layer"] };
    expect(disciplineProgress(db, ru, profile, steps)).toMatchObject({
      core: 2,
      coreTotal: 5,
      project: 1,
      projectTotal: 1,
      layer: true,
      done: 4,
      total: 7,
    });
  });

  it("counts the maturity level by gates passed in a row", () => {
    const all = ["gate:1", "gate:2", "gate:3", "gate:4", "gate:5"];
    expect(levelReached(ru, {})).toBe(0);
    expect(levelReached(ru, { "eng.y1": all })).toBe(1);
    expect(levelReached(ru, { "eng.y1": all, "eng.y3": all })).toBe(1);
    expect(levelReached(ru, { "eng.y1": all, "eng.y2": all.slice(1) })).toBe(1);
  });
});
