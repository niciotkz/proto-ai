// Proto AI Engineering дисциплиналарынын курстары, кыргызча текст. Түп нуска: ../eng-courses.ts.
import type { EngCoursesText } from "../eng-course-build";
import { year1 } from "./eng-course-1";
import { year2 } from "./eng-course-2";
import { year3 } from "./eng-course-3";
import { year4 } from "./eng-course-4";

export const engCourses: EngCoursesText = { ...year1, ...year2, ...year3, ...year4 };
