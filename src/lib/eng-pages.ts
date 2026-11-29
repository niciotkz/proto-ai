// What the Proto AI Engineering course and lesson routes need before they render: the page title
// and the lesson text in the reader's language. Route loaders import this module dynamically, so
// the programme and its texts stay out of the bundle that every page of the site loads.
import { planById } from "@/content/engineering-plan";
import type { ContentLocale } from "@/lib/locale";

import { findLesson, hasLessons, loadLessonTexts, reviewSources, titlesOf } from "./eng-lessons";
import { loadCourseTexts } from "./eng-syllabus";
import { engineeringTexts } from "./engineering";

export async function coursePage(locale: ContentLocale, disciplineId: string) {
  const plan = planById.get(disciplineId);
  if (!plan) return null;
  const text = engineeringTexts[locale];
  const discipline = text.disciplines[plan.id];
  const [lessons, courses] = await Promise.all([
    hasLessons(plan.id) ? loadLessonTexts(locale).then((all) => all[plan.id]) : undefined,
    loadCourseTexts(locale),
  ]);
  return {
    id: plan.id,
    title: discipline ? `${discipline.title} — ${text.name}` : null,
    description: discipline?.layer ?? null,
    titles: titlesOf(lessons),
    // Weeks, self-study and project topics of this discipline only, in the reader's language.
    syllabus: courses[plan.id] ?? null,
  };
}

export async function lessonPage(locale: ContentLocale, disciplineId: string, lessonId: string) {
  const plan = planById.get(disciplineId);
  const lesson = plan ? findLesson(plan.id, lessonId) : undefined;
  if (!plan || !lesson) return null;
  const texts = (await loadLessonTexts(locale))[plan.id];
  const text = texts?.[lesson.id];
  if (!texts || !text) return null;
  const discipline = engineeringTexts[locale].disciplines[plan.id];
  // Quizzes of the earlier lessons whose questions come back for review. Only core lessons have
  // them, and the core is the same for every direction.
  const review = reviewSources(plan.id, lesson.id, { track: null, domain: null }).map(
    (source) => [source.id, texts[source.id]?.quiz ?? []] as const,
  );
  return {
    disciplineId: plan.id,
    lessonId: lesson.id,
    title: discipline ? `${text.title} — ${discipline.title}` : text.title,
    text,
    titles: titlesOf(texts),
    review: Object.fromEntries(review),
  };
}
