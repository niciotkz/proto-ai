// Lessons of Proto AI Engineering disciplines in the browser: the text in the reader's language,
// which lessons a student takes and how far they are (marks in engineering-marks.ts).
import { engLessonPlans, type EngLessonPlan, type EngLessonTexts } from "@/content/eng-lessons";
import { pythonText as en } from "@/content/en/eng-python";
import { pythonText as ru } from "@/content/eng-python";
import { engPlan } from "@/content/engineering-plan";
import { pythonText as kk } from "@/content/kk/eng-python";
import { pythonText as ky } from "@/content/ky/eng-python";
import { pythonText as uz } from "@/content/uz/eng-python";
import type { ContentLocale } from "@/lib/locale";

import { profileTracks, type EngProfile } from "./engineering";
import { engLessonId, lessonMark, quizMark, taskMark } from "./engineering-marks";

type Steps = Readonly<Record<string, readonly string[]>>;

export const lessonTexts: Readonly<
  Record<ContentLocale, Readonly<Record<string, EngLessonTexts>>>
> = {
  ru: { python: ru },
  kk: { python: kk },
  en: { python: en },
  uz: { python: uz },
  ky: { python: ky },
};

export const hasLessons = (disciplineId: string) => (engLessonPlans[disciplineId]?.length ?? 0) > 0;

export const findLesson = (disciplineId: string, lessonId: string) =>
  engLessonPlans[disciplineId]?.find((lesson) => lesson.id === lessonId);

// What a student takes in a discipline: the core lessons, the lessons of their directions (main
// first) and the project lesson that builds the product layer.
export function lessonsFor(disciplineId: string, profile: EngProfile): EngLessonPlan[] {
  const all = engLessonPlans[disciplineId] ?? [];
  return [
    ...all.filter((lesson) => lesson.kind === "core"),
    ...profileTracks(profile).flatMap((track) =>
      all.filter((lesson) => lesson.kind === "track" && lesson.track === track),
    ),
    ...all.filter((lesson) => lesson.kind === "project"),
  ];
}

export const otherTrackLessons = (disciplineId: string, profile: EngProfile) => {
  const mine = new Set(profileTracks(profile));
  return (engLessonPlans[disciplineId] ?? []).filter(
    (lesson) => lesson.kind === "track" && (!lesson.track || !mine.has(lesson.track)),
  );
};

export function lessonState(steps: Steps, disciplineId: string, lesson: EngLessonPlan) {
  const marks = new Set(steps[engLessonId(disciplineId)] ?? []);
  return {
    done: marks.has(lessonMark(lesson.id)),
    quiz: marks.has(quizMark(lesson.id)),
    tasks: lesson.practice.map((_, i) => marks.has(taskMark(lesson.id, i))),
  };
}

export function courseProgress(disciplineId: string, profile: EngProfile, steps: Steps) {
  const marks = new Set(steps[engLessonId(disciplineId)] ?? []);
  const list = lessonsFor(disciplineId, profile);
  const done = list.filter((lesson) => marks.has(lessonMark(lesson.id))).length;
  return {
    done,
    total: list.length,
    next: list.find((lesson) => !marks.has(lessonMark(lesson.id))),
    started: [...marks].some((mark) => /^[lqt]:/.test(mark)),
  };
}

// The next lesson in programme order: the first discipline with lessons that is not finished.
export function nextLessonInProgram(profile: EngProfile, steps: Steps) {
  for (const plan of engPlan) {
    if (!hasLessons(plan.id)) continue;
    const progress = courseProgress(plan.id, profile, steps);
    if (progress.next) return { disciplineId: plan.id, lesson: progress.next, progress };
  }
  return null;
}

// Earlier lessons whose quiz questions come back for spaced review.
export function reviewSources(disciplineId: string, lessonId: string, profile: EngProfile) {
  const list = lessonsFor(disciplineId, profile).filter((lesson) => lesson.kind === "core");
  const index = list.findIndex((lesson) => lesson.id === lessonId);
  if (index <= 0) return [];
  // Two lessons back and the first lesson of the course: one recent topic and one old one.
  return [list[index - 2], list[0]]
    .filter((lesson): lesson is EngLessonPlan => Boolean(lesson) && lesson!.id !== lessonId)
    .filter((lesson, i, all) => all.findIndex((other) => other.id === lesson.id) === i);
}
