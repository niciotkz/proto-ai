import type { Locale } from "@/lib/locale";

import { campus } from "./campus";
import { common } from "./common";
import { handin } from "./handin";
import { kumis } from "./kumis";
import { landing } from "./landing";
import { learn } from "./learn";
import { teach } from "./teach";

const strings = {
  ru: {
    ...common.ru,
    ...learn.ru,
    teach: teach.ru,
    landing: landing.ru,
    campus: campus.ru,
    handin: handin.ru,
    kumis: kumis.ru,
  },
  kk: {
    ...common.kk,
    ...learn.kk,
    teach: teach.kk,
    landing: landing.kk,
    campus: campus.kk,
    handin: handin.kk,
    kumis: kumis.kk,
  },
};

export type LmsStrings = (typeof strings)["ru"];

export const lmsStrings: Record<Locale, LmsStrings> = strings;

// English covers only translated lessons (module 1), so only what a lesson page shows is in English.
export const lmsEn: LmsStrings = {
  ...strings.ru,
  nav: { ...strings.ru.nav, signIn: "Sign in" },
  status: {
    draft: "Draft",
    submitted: "Under review",
    returned: "Returned for revision",
    accepted: "Accepted",
    none: "Not started",
    present: "Present",
    late: "Late",
    excused: "Excused",
    absent: "Absent",
    planned: "Planned",
    open: "In progress",
    closed: "Finished",
  },
  lesson: {
    attendance: "Class attendance",
    attended: (status) => `Your mark: ${status}`,
    notMarked: "No mark for this lesson",
    assignment: "Lesson assignment",
    assignmentText: "Hand in the result of the practice: the teacher checks it against the checklist.",
    openAssignment: "Open the assignment",
    points: (n) => `${n} ${n === 1 ? "point" : "points"}`,
    notes: "My notes",
    notesHint: "Only you can see them. Saved automatically.",
    notesSaved: "Saved",
    discussion: "Discussion",
    discussionHint: "Questions and findings about the lesson. The teacher answers here too.",
    writeComment: "Your question or thought…",
    send: "Send",
    remove: "Delete",
    signInToJoin: "Sign in to join the discussion and keep your progress on the server.",
    complete: "Mark the lesson as done",
    completed: "Lesson done",
  },
};
