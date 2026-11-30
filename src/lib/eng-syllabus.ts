// The syllabus of a Proto AI Engineering discipline: its text comes in one chunk per language
// (loadCourseTexts), and the week grid and checkpoints follow the credit system used in Kazakhstan:
// a semester of 15 weeks with midterms (РК1, РК2) in weeks 7 and 15 and an exam in the session.
import type { EngCoursesText } from "@/content/eng-courses";
import type { EngDisciplinePlan } from "@/content/engineering-plan";
import type { ContentLocale } from "@/lib/locale";

// Only the course page reads the syllabus, and it renders in the browser (ssr: false on its route),
// so the server bundle leaves these chunks out.
const courseModules: Readonly<Partial<Record<ContentLocale, () => Promise<EngCoursesText>>>> =
  import.meta.env.SSR
    ? {}
    : {
        ru: () => import("@/content/eng-courses").then((module) => module.engCourses),
        kk: () => import("@/content/kk/eng-courses").then((module) => module.engCourses),
        en: () => import("@/content/en/eng-courses").then((module) => module.engCourses),
        uz: () => import("@/content/uz/eng-courses").then((module) => module.engCourses),
        ky: () => import("@/content/ky/eng-courses").then((module) => module.engCourses),
      };

const loaded = new Map<ContentLocale, Promise<EngCoursesText>>();

export function loadCourseTexts(locale: ContentLocale): Promise<EngCoursesText> {
  const load = courseModules[locale];
  if (!load) return Promise.resolve({});
  let texts = loaded.get(locale);
  if (!texts) {
    texts = load();
    // A download that failed (offline) is tried again the next time.
    texts.catch(() => loaded.delete(locale));
    loaded.set(locale, texts);
  }
  return texts;
}

export const SEMESTER_WEEKS = 15;
const MIDTERM_WEEKS = [7, 15] as const;

// A course runs on lectures and is graded by midterms and an exam; studios, practices and the
// diploma have stages that end in a defence.
export const isLectureCourse = (plan: EngDisciplinePlan) =>
  plan.kind === "course" || plan.kind === "elective";

// The weeks of topic `index` (0–14): a discipline taught over n semesters gives each of its 15
// topics n weeks.
export function topicWeeks(plan: EngDisciplinePlan, index: number) {
  const span = plan.semesters.length;
  return { from: index * span + 1, to: (index + 1) * span };
}

export const totalWeeks = (plan: EngDisciplinePlan) => SEMESTER_WEEKS * plan.semesters.length;

export type Checkpoint = { kind: "rk1" | "rk2" | "exam"; semester: number | null };

// The checkpoints that fall at the end of topic `index`: the midterms of every semester and the
// exam after its last week. Only lecture courses have them.
export function checkpointsAfter(plan: EngDisciplinePlan, index: number): Checkpoint[] {
  if (!isLectureCourse(plan)) return [];
  const { from, to } = topicWeeks(plan, index);
  const many = plan.semesters.length > 1;
  const result: Checkpoint[] = [];
  plan.semesters.forEach((semester, i) => {
    const start = i * SEMESTER_WEEKS;
    const label = many ? semester : null;
    MIDTERM_WEEKS.forEach((week, n) => {
      const at = start + week;
      if (at >= from && at <= to) result.push({ kind: n === 0 ? "rk1" : "rk2", semester: label });
    });
    const last = start + SEMESTER_WEEKS;
    if (last >= from && last <= to) result.push({ kind: "exam", semester: label });
  });
  return result;
}
