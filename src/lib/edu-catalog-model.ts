// The discipline catalog as the page reads it: fields, directions and groups in order, the sample
// plan of a specialty and the search. Loaded with the catalog (lib/edu-catalog.ts), never with
// the route tree, so neither the server bundle nor other pages carry it.
import type { EduCatalogText, EduDisciplineId } from "@/content/edu-catalog";
import {
  EDU_CREDITS,
  eduAreaBase,
  eduAreaCodes,
  eduAreaPractice,
  eduDirections,
  eduGroups,
  eduOod,
  eduStructure,
  type EduAreaCode,
  type EduDirectionCode,
  type EduGroupCode,
  type EduRow,
} from "@/content/edu-catalog-plan";

export { eduAreaCodes, eduDirections, eduGroups, eduOod, eduStructure };

export type EduGroupEntry = (typeof eduGroups)[number];
export type EduDirectionEntry = (typeof eduDirections)[number];

// The group whose programme on this platform is Proto AI Engineering.
export const ENGINEERING_GROUP: EduGroupCode = "B057";

export const areaOf = (code: string) => code.slice(0, 4) as EduAreaCode;

export const isArea = (code: string | undefined): code is EduAreaCode =>
  eduAreaCodes.some((area) => area === code);

export const findGroup = (code: string | undefined) =>
  eduGroups.find((group) => group.code === code);

export const directionsOf = (area: EduAreaCode) =>
  eduDirections.filter((direction) => areaOf(direction.code) === area);

export const groupsOf = (direction: EduDirectionCode) =>
  eduGroups.filter((group) => group.dir === direction);

export const groupsIn = (area: EduAreaCode) =>
  eduGroups.filter((group) => areaOf(group.dir) === area);

const directionOf = (group: EduGroupEntry) =>
  eduDirections.find((direction) => direction.code === group.dir);

/** The basic and major disciplines that make a specialty, shared ones first, each once. */
export function keyDisciplines(group: EduGroupEntry): {
  bd: EduDisciplineId[];
  pd: EduDisciplineId[];
} {
  const direction = directionOf(group);
  const shared: readonly EduDisciplineId[] = [
    ...(eduAreaBase[areaOf(group.dir)] ?? []),
    ...(direction && "base" in direction ? direction.base : []),
  ];
  const bd = [...new Set([...shared, ...group.bd])];
  const pd = group.pd.filter((id) => !bd.includes(id));
  return { bd, pd };
}

// n disciplines spread evenly over `span` semesters from `first`.
const spread = (i: number, n: number, first: number, span: number) =>
  first + Math.floor((i * span) / n);

/**
 * The sample plan of a specialty by semesters: general education by the ГОСО, the key basic
 * disciplines in semesters 2–5 and the major ones in 5–7 (the last of each by choice), the
 * practices and the final attestation.
 */
export function groupPlan(group: EduGroupEntry): EduRow[] {
  const { bd, pd } = keyDisciplines(group);
  const row = (
    id: EduDisciplineId,
    cycle: EduRow["cycle"],
    i: number,
    all: readonly unknown[],
    first: number,
    span: number,
  ): EduRow => ({
    id,
    cycle,
    component: i === all.length - 1 ? "kv" : "vk",
    credits: EDU_CREDITS,
    semesters: [spread(i, all.length, first, span)],
  });
  const plan: EduRow[] = [
    ...eduOod,
    { id: "pr-study", cycle: "bd", component: "vk", credits: 2, semesters: [2] },
    ...bd.map((id, i) => row(id, "bd", i, bd, 2, 4)),
    ...pd.map((id, i) => row(id, "pd", i, pd, 5, 3)),
    {
      id: eduAreaPractice[areaOf(group.dir)] ?? "pr-work",
      cycle: "pd",
      component: "vk",
      credits: 4,
      semesters: [6],
    },
    { id: "pr-final", cycle: "pd", component: "vk", credits: 4, semesters: [8] },
    { id: "ia", cycle: "ia", component: "vk", credits: 8, semesters: [8] },
  ];
  return plan.sort((a, b) => (a.semesters[0] ?? 0) - (b.semesters[0] ?? 0));
}

export const planCredits = (plan: readonly EduRow[]) =>
  plan.reduce((sum, row) => sum + row.credits, 0);

/** Every discipline the catalog names, each once: general education, practices, key ones. */
export function allDisciplines(): EduDisciplineId[] {
  return [...new Set(eduGroups.flatMap((group) => groupPlan(group).map((row) => row.id)))];
}

export type EduMatch = { group: EduGroupEntry; byName: boolean; disciplines: EduDisciplineId[] };

const fold = (value: string) => value.toLowerCase().replaceAll("ё", "е");

/**
 * Specialties that match a query in the reader's language: by code, name, direction or field,
 * or by one of their key disciplines (those are listed with the match).
 */
export function searchGroups(text: EduCatalogText, query: string): EduMatch[] {
  const q = fold(query.trim());
  if (!q) return [];
  const matches: EduMatch[] = [];
  for (const group of eduGroups) {
    const area = areaOf(group.dir);
    const own = fold(
      [
        group.code,
        text.groups[group.code],
        group.dir,
        text.directions[group.dir],
        area,
        text.areas[area].name,
      ].join(" "),
    );
    const { bd, pd } = keyDisciplines(group);
    const disciplines = [...bd, ...pd].filter((id) => fold(text.disciplines[id]).includes(q));
    const byName = own.includes(q);
    if (byName || disciplines.length > 0) matches.push({ group, byName, disciplines });
  }
  // Matches by name first, then those found by a discipline.
  return matches.sort((a, b) => Number(b.byName) - Number(a.byName));
}
