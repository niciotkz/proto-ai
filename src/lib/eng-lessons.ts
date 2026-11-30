// Lessons of Proto AI Engineering disciplines: which lessons a student takes and how far they
// are (marks in engineering-marks.ts). The lesson text comes in one chunk per course and language,
// loaded by the page that shows it (loadLessonTexts), so no page carries other courses or languages.
import { engLessonPlans, type EngLessonPlan, type EngLessonTexts } from "@/content/eng-lessons";
import { engPlan } from "@/content/engineering-plan";
import type { ContentLocale } from "@/lib/locale";

import { profileTracks, type EngProfile } from "./engineering";
import { engLessonId, lessonMark, quizMark, taskMark } from "./engineering-marks";

type Steps = Readonly<Record<string, readonly string[]>>;

type TextModules = Readonly<Record<ContentLocale, () => Promise<EngLessonTexts>>>;

// The course and lesson pages render in the browser only (ssr: false on their routes), so the
// server bundle, a Cloudflare Worker with a 3 MiB limit, leaves the lesson text out.
const textModules: Readonly<Record<string, TextModules>> = import.meta.env.SSR
  ? {}
  : {
      python: {
        ru: () => import("@/content/eng-python").then((module) => module.pythonText),
        kk: () => import("@/content/kk/eng-python").then((module) => module.pythonText),
        en: () => import("@/content/en/eng-python").then((module) => module.pythonText),
        uz: () => import("@/content/uz/eng-python").then((module) => module.pythonText),
        ky: () => import("@/content/ky/eng-python").then((module) => module.pythonText),
      },
      db: {
        ru: () => import("@/content/eng-db").then((module) => module.dbText),
        kk: () => import("@/content/kk/eng-db").then((module) => module.dbText),
        en: () => import("@/content/en/eng-db").then((module) => module.dbText),
        uz: () => import("@/content/uz/eng-db").then((module) => module.dbText),
        ky: () => import("@/content/ky/eng-db").then((module) => module.dbText),
      },
      english: {
        ru: () => import("@/content/eng-english").then((module) => module.englishText),
        kk: () => import("@/content/kk/eng-english").then((module) => module.englishText),
        en: () => import("@/content/en/eng-english").then((module) => module.englishText),
        uz: () => import("@/content/uz/eng-english").then((module) => module.englishText),
        ky: () => import("@/content/ky/eng-english").then((module) => module.englishText),
      },
      "prof-english": {
        ru: () => import("@/content/eng-prof-english").then((module) => module.profEnglishText),
        kk: () => import("@/content/kk/eng-prof-english").then((module) => module.profEnglishText),
        en: () => import("@/content/en/eng-prof-english").then((module) => module.profEnglishText),
        uz: () => import("@/content/uz/eng-prof-english").then((module) => module.profEnglishText),
        ky: () => import("@/content/ky/eng-prof-english").then((module) => module.profEnglishText),
      },
    };

const loaded = new Map<string, Promise<EngLessonTexts | undefined>>();

/** The lesson text of one course in one language; undefined for a discipline without lessons. */
export function loadLessonTexts(
  locale: ContentLocale,
  disciplineId: string,
): Promise<EngLessonTexts | undefined> {
  const modules = textModules[disciplineId];
  if (!modules) return Promise.resolve(undefined);
  const key = `${disciplineId}/${locale}`;
  let texts = loaded.get(key);
  if (!texts) {
    texts = modules[locale]();
    // A download that failed (offline) is tried again the next time.
    texts.catch(() => loaded.delete(key));
    loaded.set(key, texts);
  }
  return texts;
}

export const titlesOf = (texts: EngLessonTexts | undefined): Record<string, string> =>
  Object.fromEntries(Object.entries(texts ?? {}).map(([id, text]) => [id, text.title]));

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

// The lesson to continue with: the next lesson of the first course in programme order that the
// student has started and not finished; when none is started, the first lesson of the first
// unfinished course. Two courses of one semester (English and Python) do not pull the student
// away from the one they are taking.
export function nextLessonInProgram(profile: EngProfile, steps: Steps) {
  let first = null;
  for (const plan of engPlan) {
    if (!hasLessons(plan.id)) continue;
    const progress = courseProgress(plan.id, profile, steps);
    if (!progress.next) continue;
    const item = { disciplineId: plan.id, lesson: progress.next, progress };
    if (progress.started) return item;
    first ??= item;
  }
  return first;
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
