// The course of every Proto AI Engineering discipline as a university syllabus: five modules that
// follow the discipline's five core topics (src/content/engineering.ts), three weeks each with a
// lecture and a practical class, a self-study task (СРО) per module, and project topics. Russian
// text; kk/, en/, uz/ and ky/ have the same shape (eng-course-build.ts). Materials and which
// projects a discipline offers (by product type or by industry) are language-neutral:
// eng-materials.ts.
import type { EngCoursesText } from "./eng-course-build";
import { year1 } from "./eng-course-1";
import { year2 } from "./eng-course-2";
import { year3 } from "./eng-course-3";
import { year4 } from "./eng-course-4";

export type { EngCourseText, EngCoursesText, EngModule, EngWeek } from "./eng-course-build";

export const engCourses: EngCoursesText = { ...year1, ...year2, ...year3, ...year4 };
