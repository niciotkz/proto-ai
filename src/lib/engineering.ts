// Proto AI Engineering in the browser: the text in the reader's language and the progress
// computed from the marks (see engineering-marks.ts for where they are kept).
import { engLessonPlans } from "@/content/eng-lessons";
import { engineering as ru, type EngineeringText } from "@/content/engineering";
import { engineering as en } from "@/content/en/engineering";
import {
  engDomains,
  engPlan,
  engTracks,
  engYears,
  planById,
  type DomainFacet,
  type EngDisciplinePlan,
  type EngDomain,
  type EngTrack,
} from "@/content/engineering-plan";
import { engineering as kk } from "@/content/kk/engineering";
import { engineering as ky } from "@/content/ky/engineering";
import { engineering as uz } from "@/content/uz/engineering";
import type { ContentLocale } from "@/lib/locale";

import {
  coreMark,
  domainMark,
  electiveMark,
  ENG_PROFILE,
  engLessonId,
  engYearId,
  facetOf,
  gateMark,
  LAYER_MARK,
  lessonMark,
  minorMark,
  trackMark,
} from "./engineering-marks";

export const engineeringTexts: Readonly<Record<ContentLocale, EngineeringText>> = {
  ru,
  kk,
  en,
  uz,
  ky,
};

type Steps = Readonly<Record<string, readonly string[]>>;

// The main direction (track), an optional second one (minor, ГОСО п. 12: Major and Minor) and
// the industry.
export type EngProfile = {
  track: EngTrack | null;
  minor?: EngTrack | null;
  domain: EngDomain | null;
};

// The latest mark wins: an account's marks come back in the order they were set.
export function profileOf(steps: Steps): EngProfile {
  const marks = steps[ENG_PROFILE] ?? [];
  const last = <T extends string>(ids: readonly T[], mark: (id: T) => string) =>
    [...marks]
      .reverse()
      .map((m) => ids.find((id) => mark(id) === m))
      .find(Boolean) ?? null;
  const track = last(engTracks, trackMark);
  const minor = last(engTracks, minorMark);
  return {
    track,
    minor: minor && minor !== track ? minor : null,
    domain: last(engDomains, domainMark),
  };
}

// The directions of a profile, the main one first.
export const profileTracks = (profile: EngProfile): EngTrack[] =>
  [profile.track, profile.minor].filter((track): track is EngTrack => Boolean(track));

// Elective blocks I and III follow the main direction; block II follows the second one if chosen.
export const electiveTrack = (elective: 1 | 2 | 3, profile: EngProfile): EngTrack | null =>
  elective === 2 && profile.minor ? profile.minor : profile.track;

export type ProjectItem = {
  mark: string;
  kind: "track" | "domain" | "elective";
  text: string;
  facet?: DomainFacet;
  track?: EngTrack;
};

// What a student learns in a discipline beyond the core, given their project.
export function projectItems(
  plan: EngDisciplinePlan,
  text: EngineeringText,
  profile: EngProfile,
): ProjectItem[] {
  const items: ProjectItem[] = [];
  const own = text.disciplines[plan.id];
  const { domain } = profile;
  if (plan.byTrack && own?.tracks) {
    for (const track of profileTracks(profile)) {
      items.push({ mark: trackMark(track), kind: "track", text: own.tracks[track], track });
    }
  }
  const facet = facetOf(plan.id);
  if (facet && domain) {
    items.push({
      mark: domainMark(domain),
      kind: "domain",
      text: text.domains[domain].facets[facet],
      facet,
    });
  }
  const track = plan.elective ? electiveTrack(plan.elective, profile) : null;
  if (plan.elective && track) {
    text.tracks[track].electives[plan.elective - 1]?.topics.forEach((topic, i) =>
      items.push({ mark: electiveMark(track, i), kind: "elective", text: topic, track }),
    );
  }
  return items;
}

export type DisciplineProgress = {
  core: number;
  coreTotal: number;
  project: number;
  projectTotal: number;
  layer: boolean;
  done: number;
  total: number;
};

export function disciplineProgress(
  plan: EngDisciplinePlan,
  text: EngineeringText,
  profile: EngProfile,
  steps: Steps,
): DisciplineProgress {
  const marks = new Set(steps[engLessonId(plan.id)] ?? []);
  const core = text.disciplines[plan.id]?.core ?? [];
  // In a discipline that is a course, a topic or a direction's topic also counts as done when all
  // its lessons are.
  const lessons = engLessonPlans[plan.id] ?? [];
  const allDone = (list: typeof lessons) =>
    list.length > 0 && list.every((lesson) => marks.has(lessonMark(lesson.id)));
  const coreDone = core.filter(
    (_, i) =>
      marks.has(coreMark(i)) || allDone(lessons.filter((l) => l.kind === "core" && l.topic === i)),
  ).length;
  const items = projectItems(plan, text, profile);
  const projectDone = items.filter(
    (item) =>
      marks.has(item.mark) ||
      (item.kind === "track" && allDone(lessons.filter((l) => l.track === item.track))),
  ).length;
  const layer = marks.has(LAYER_MARK);
  return {
    core: coreDone,
    coreTotal: core.length,
    project: projectDone,
    projectTotal: items.length,
    layer,
    done: coreDone + projectDone + (layer ? 1 : 0),
    total: core.length + items.length + 1,
  };
}

export function gateProgress(year: number, text: EngineeringText, steps: Steps) {
  const marks = new Set(steps[engYearId(year)] ?? []);
  const criteria = text.years[year - 1]?.criteria ?? [];
  return {
    marks,
    done: criteria.filter((_, i) => marks.has(gateMark(i))).length,
    total: criteria.length,
  };
}

// How many years in a row have passed their gate: 0 before the first demo day, 4 at graduation.
export function levelReached(text: EngineeringText, steps: Steps) {
  let level = 0;
  for (const { year } of engYears) {
    const gate = gateProgress(year, text, steps);
    if (gate.total === 0 || gate.done < gate.total) break;
    level = year;
  }
  return level;
}

export function programProgress(text: EngineeringText, profile: EngProfile, steps: Steps) {
  let layers = 0;
  let core = 0;
  let coreTotal = 0;
  let project = 0;
  let projectTotal = 0;
  for (const plan of engPlan) {
    const p = disciplineProgress(plan, text, profile, steps);
    if (p.layer) layers += 1;
    core += p.core;
    coreTotal += p.coreTotal;
    project += p.project;
    projectTotal += p.projectTotal;
  }
  return { layers, layersTotal: engPlan.length, core, coreTotal, project, projectTotal };
}

// The project theory a profile adds over the whole programme.
export function projectTheoryCount(text: EngineeringText, profile: EngProfile) {
  return engPlan.reduce((sum, plan) => sum + projectItems(plan, text, profile).length, 0);
}

export const disciplinesIn = (semester: number) =>
  engPlan.filter((plan) => plan.semesters.includes(semester));

export const dependentsOf = (id: string) => engPlan.filter((plan) => plan.after.includes(id));

export const yearOf = (plan: EngDisciplinePlan) => Math.ceil((plan.semesters[0] ?? 1) / 2);

// Programme order, for "previous" and "next".
export function neighbours(id: string) {
  const i = engPlan.findIndex((plan) => plan.id === id);
  return { prev: i > 0 ? engPlan[i - 1] : undefined, next: engPlan[i + 1] };
}

export { planById };
