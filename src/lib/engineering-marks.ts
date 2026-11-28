// The marks a student may set in Proto AI Engineering. They live in the same progress state as
// lesson stages (localStorage for guests, table lesson_steps for accounts), under ids that no
// course lesson uses: "eng.<discipline>", "eng.y1".."eng.y4" for the gates of the years and
// "eng.profile" for the chosen project. The server checks every mark against this list.
import { engLessonPlans } from "@/content/eng-lessons";
import { engineering } from "@/content/engineering";
import {
  engDomains,
  engPlan,
  engTracks,
  facetDiscipline,
  type EngDomain,
  type EngTrack,
} from "@/content/engineering-plan";

export const ENG_PROFILE = "eng.profile";
export const LAYER_MARK = "layer";

export const engLessonId = (disciplineId: string) => `eng.${disciplineId}`;
export const engYearId = (year: number) => `eng.y${year}`;

export const coreMark = (index: number) => `core:${index + 1}`;
export const trackMark = (track: EngTrack) => `track:${track}`;
export const domainMark = (domain: EngDomain) => `domain:${domain}`;
export const electiveMark = (track: EngTrack, index: number) => `el:${track}:${index + 1}`;
export const gateMark = (index: number) => `gate:${index + 1}`;
// The second direction (Minor, ГОСО п. 12) next to the main one, which is track:<id>.
export const minorMark = (track: EngTrack) => `minor:${track}`;
// Lessons of a discipline that is a course: done, quiz passed (70% or more), a practice task solved.
export const lessonMark = (lessonId: string) => `l:${lessonId}`;
export const quizMark = (lessonId: string) => `q:${lessonId}`;
export const taskMark = (lessonId: string, index: number) => `t:${lessonId}:${index + 1}`;

// The discipline that teaches each industry facet, looked up the other way round.
export const facetOf = (disciplineId: string) =>
  (Object.keys(facetDiscipline) as (keyof typeof facetDiscipline)[]).find(
    (facet) => facetDiscipline[facet] === disciplineId,
  );

const allowed = new Map<string, Set<string>>();

for (const plan of engPlan) {
  const text = engineering.disciplines[plan.id];
  const marks = new Set<string>([LAYER_MARK]);
  text?.core.forEach((_, i) => marks.add(coreMark(i)));
  if (plan.byTrack) engTracks.forEach((track) => marks.add(trackMark(track)));
  if (facetOf(plan.id)) engDomains.forEach((domain) => marks.add(domainMark(domain)));
  if (plan.elective) {
    for (const track of engTracks) {
      engineering.tracks[track].electives[plan.elective - 1]?.topics.forEach((_, i) =>
        marks.add(electiveMark(track, i)),
      );
    }
  }
  for (const lesson of engLessonPlans[plan.id] ?? []) {
    marks.add(lessonMark(lesson.id));
    marks.add(quizMark(lesson.id));
    lesson.practice.forEach((_, i) => marks.add(taskMark(lesson.id, i)));
  }
  allowed.set(engLessonId(plan.id), marks);
}

engineering.years.forEach((year, i) => {
  allowed.set(engYearId(i + 1), new Set(year.criteria.map((_, n) => gateMark(n))));
});

allowed.set(
  ENG_PROFILE,
  new Set([
    ...engTracks.map(trackMark),
    ...engTracks.map(minorMark),
    ...engDomains.map(domainMark),
  ]),
);

export const isEngineeringId = (lessonId: string) => allowed.has(lessonId);

export const isEngineeringMark = (lessonId: string, stepId: string) =>
  allowed.get(lessonId)?.has(stepId) ?? false;
