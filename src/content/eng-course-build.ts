// The shape of a Proto AI Engineering course (eng-courses.ts and its translations) and the
// helper every language writes it with. A module is three weeks — [lecture, practice] — and the
// self-study task (СРО) that closes it; five modules follow the discipline's five core topics. This
// file holds no text, so a language's chunk does not pull in another language.

export type EngWeek = {
  // The lecture (in a studio, a practice or the diploma: the work of the week).
  lecture: string;
  // The practical class or lab (in a studio, a practice or the diploma: what is handed in).
  practice: string;
};

export type EngModule = {
  weeks: readonly [EngWeek, EngWeek, EngWeek];
  // Self-study (СРО) that closes the module.
  sro: string;
};

export type EngCourseText = {
  modules: readonly [EngModule, EngModule, EngModule, EngModule, EngModule];
  // Project topics keyed by product type (engTracks) or by industry (engDomains), as
  // engProjectBasis in eng-materials.ts says for the discipline.
  projects: Readonly<Record<string, string>>;
};

export type EngCoursesText = Readonly<Record<string, EngCourseText>>;

type Week = readonly [lecture: string, practice: string];
type Module = readonly [Week, Week, Week, sro: string];

const week = ([lecture, practice]: Week): EngWeek => ({ lecture, practice });

export const course = (
  modules: readonly [Module, Module, Module, Module, Module],
  projects: Readonly<Record<string, string>>,
): EngCourseText => ({
  modules: modules.map(([first, second, third, sro]) => ({
    weeks: [week(first), week(second), week(third)] as const,
    sro,
  })) as unknown as EngCourseText["modules"],
  projects,
});
