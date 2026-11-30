// Progress through «Google AI Studio: от новичка до профи»: which lessons are done, what comes next and
// which earlier quiz questions come back for review. Pure functions over the plans the page loaded,
// so this module brings no lesson plan or text into any bundle.
import { STUDIO_ID, studioModules } from "@/content/ai-studio";
import type { StudioLessonPlan } from "@/content/ai-studio-plan";

import { studioLessonMark, studioQuizMark, studioTaskMark } from "./studio-marks";

type Steps = Readonly<Record<string, readonly string[]>>;

const marksOf = (steps: Steps) => new Set(steps[STUDIO_ID] ?? []);

export function studioLessonState(steps: Steps, lesson: StudioLessonPlan) {
  const marks = marksOf(steps);
  return {
    done: marks.has(studioLessonMark(lesson.id)),
    quiz: marks.has(studioQuizMark(lesson.id)),
    tasks: lesson.practice.map((_, i) => marks.has(studioTaskMark(lesson.id, i))),
  };
}

export function studioProgress(steps: Steps, plans: readonly StudioLessonPlan[]) {
  const marks = marksOf(steps);
  const done = plans.filter((lesson) => marks.has(studioLessonMark(lesson.id))).length;
  return {
    done,
    total: plans.length,
    next: plans.find((lesson) => !marks.has(studioLessonMark(lesson.id))),
    started: marks.size > 0,
  };
}

// The module (0-based) a lesson belongs to.
export const studioModuleOf = (lessonId: string) =>
  studioModules.findIndex((module) => module.lessons.some(([id]) => id === lessonId));

// Earlier lessons whose quiz questions come back: two lessons back and the first lesson of the course.
export function studioReview(plans: readonly StudioLessonPlan[], lessonId: string) {
  const index = plans.findIndex((lesson) => lesson.id === lessonId);
  if (index <= 0) return [];
  return [plans[index - 2], plans[0]]
    .filter((lesson): lesson is StudioLessonPlan => Boolean(lesson) && lesson!.id !== lessonId)
    .filter((lesson, i, all) => all.findIndex((other) => other.id === lesson.id) === i);
}

export const studioMinutes = (plans: readonly StudioLessonPlan[]) =>
  plans.reduce((sum, lesson) => sum + lesson.minutes, 0);
