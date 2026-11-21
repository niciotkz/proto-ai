import type { ContentLocale } from "@/lib/locale";

import { m1 as enM1 } from "./en/m1";
import { m1Checks as enChecks } from "./en/m1-checks";
import { m1Studio as enStudio } from "./en/m1-studio";

import { kkGrading, kkModules, kkSafetyRules } from "./kk";
import { kkLlmSim } from "./kk/llm-sim";
import { m1Checks as kkChecks } from "./kk/m1-checks";
import { m1Studio as kkStudio } from "./kk/m1-studio";
import { m2Checks as kkChecks2 } from "./kk/m2-checks";
import { m2Studio as kkStudio2 } from "./kk/m2-studio";
import { m3Checks as kkChecks3 } from "./kk/m3-checks";
import { m3Studio as kkStudio3 } from "./kk/m3-studio";
import { m4Checks as kkChecks4 } from "./kk/m4-checks";
import { m4Studio as kkStudio4 } from "./kk/m4-studio";
import { m5Checks as kkChecks5 } from "./kk/m5-checks";
import { m5Studio as kkStudio5 } from "./kk/m5-studio";
import { kkSyllabus } from "./kk/syllabus";
import { kkTracks } from "./kk/tracks";
import { llmSim } from "./llm-sim";
import { syllabus } from "./syllabus";
import { tracks } from "./tracks";
import { m1 } from "./m1";
import { m1Checks } from "./m1-checks";
import { m1Studio } from "./m1-studio";
import { m2 } from "./m2";
import { m2Checks } from "./m2-checks";
import { m2Studio } from "./m2-studio";
import { m3 } from "./m3";
import { m3Checks } from "./m3-checks";
import { m3Studio } from "./m3-studio";
import { m4 } from "./m4";
import { m4Checks } from "./m4-checks";
import { m4Studio } from "./m4-studio";
import { m5 } from "./m5";
import { m5Checks } from "./m5-checks";
import { m5Studio } from "./m5-studio";
import type { GradingRow, Lesson, Module } from "./types";

export const modules: Module[] = [m1, m2, m3, m4, m5];
export const allLessons: (Lesson & { moduleId: string; moduleCode: string })[] = modules.flatMap(
  (m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleCode: m.code })),
);
// The workshop steps of the lessons that have one, by lesson id.
export const studio: Readonly<Record<string, (typeof m1Studio)[string]>> = {
  ...m1Studio,
  ...m2Studio,
  ...m3Studio,
  ...m4Studio,
  ...m5Studio,
};
// One quick question for every workshop step, by lesson id.
export const checks: Readonly<Record<string, (typeof m1Checks)[string]>> = {
  ...m1Checks,
  ...m2Checks,
  ...m3Checks,
  ...m4Checks,
  ...m5Checks,
};
export const totalHours = allLessons.reduce((s, l) => s + l.hours, 0);

// An opening quote is not part of the term: «Белое пятно» sorts and groups under «Б».
export const glossaryKey = (term: string) => term.replace(/^«/, "");

export const glossary = modules
  .flatMap((m) =>
    m.lessons.flatMap((l) => l.terms.map(([t, d]) => ({ t, d, code: m.code, lessonId: l.id }))),
  )
  .sort((a, b) => glossaryKey(a.t).localeCompare(glossaryKey(b.t), "ru"));

export const templates = modules.flatMap((m) =>
  m.lessons.flatMap((l) =>
    (l.templates ?? []).map((t) => ({ ...t, code: m.code, lessonId: l.id, lesson: l.title })),
  ),
);

export const safetyRules = [
  "Только обезличенные или синтетические данные — в приложении и в чате с агентом.",
  "Ключи, пароли и строки подключения — только в переменных окружения.",
  "Доступ агента — только к нужному репозиторию (минимальные права).",
  "Результат ИИ «непроверенный», пока вы его не проверили.",
  "Необратимые действия — только с подтверждением человека.",
  "Ведите журнал работы с агентом и честно раскрывайте использование ИИ.",
];

export const grading: readonly GradingRow[] = [
  ["Паспорт проблемы, аналоги, гипотеза", 10, "Урок 3"],
  ["Контекст проекта и журнал работы с агентом", 10, "Урок 8"],
  ["MVP и промежуточная защита", 15, "Урок 9"],
  ["Отчёт о верификации и тестировании", 15, "Урок 10"],
  ["Итоговый прототип", 25, "Урок 11"],
  ["Защита и понимание архитектуры", 10, "Урок 12"],
  ["Апробация и подтверждение новизны", 15, "Урок 14"],
];

const kkAllLessons: typeof allLessons = kkModules.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleCode: m.code })),
);

// The Kazakh alphabet's own order: browser collation puts І after И and Ү before Ұ,
// and could differ between the server and a visitor's browser.
const kkOrder = "0123456789аәбвгғдеёжзийкқлмнңоөпрстуұүфхһцчшщъыіьэюяabcdefghijklmnopqrstuvwxyz";
const kkSortKey = (term: string) =>
  [...glossaryKey(term).toLowerCase()]
    .map((char) => String.fromCharCode(kkOrder.indexOf(char) + 1))
    .join("");
const compareKk = (a: string, b: string) => {
  const [left, right] = [kkSortKey(a), kkSortKey(b)];
  return left < right ? -1 : left > right ? 1 : 0;
};

// English exists for module 1 only; the other modules stay in Russian in this set and are
// never shown in English, because only a lesson that has a translation switches to it.
const enModules: Module[] = [enM1, ...modules.filter((m) => m.id !== enM1.id)];
const enAllLessons: typeof allLessons = enModules.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleCode: m.code })),
);

// The lessons a reader can switch to English.
export const englishLessonIds: ReadonlySet<string> = new Set(enM1.lessons.map((l) => l.id));

const ru = {
  studio,
  checks,
  modules,
  allLessons,
  totalHours,
  glossary,
  templates,
  safetyRules,
  grading,
  llmSim,
  tracks,
  syllabus,
};

const content = {
  ru,
  en: {
    ...ru,
    studio: { ...studio, ...enStudio } as typeof studio,
    checks: { ...checks, ...enChecks } as typeof checks,
    modules: enModules,
    allLessons: enAllLessons,
    templates: enModules.flatMap((m) =>
      m.lessons.flatMap((l) =>
        (l.templates ?? []).map((t) => ({ ...t, code: m.code, lessonId: l.id, lesson: l.title })),
      ),
    ),
  },
  kk: {
    studio: { ...kkStudio, ...kkStudio2, ...kkStudio3, ...kkStudio4, ...kkStudio5 } as typeof studio,
    checks: { ...kkChecks, ...kkChecks2, ...kkChecks3, ...kkChecks4, ...kkChecks5 } as typeof checks,
    syllabus: kkSyllabus,
    tracks: kkTracks,
    modules: kkModules,
    allLessons: kkAllLessons,
    totalHours: kkAllLessons.reduce((s, l) => s + l.hours, 0),
    glossary: kkModules
      .flatMap((m) =>
        m.lessons.flatMap((l) => l.terms.map(([t, d]) => ({ t, d, code: m.code, lessonId: l.id }))),
      )
      .sort((a, b) => compareKk(a.t, b.t)),
    templates: kkModules.flatMap((m) =>
      m.lessons.flatMap((l) =>
        (l.templates ?? []).map((t) => ({ ...t, code: m.code, lessonId: l.id, lesson: l.title })),
      ),
    ),
    safetyRules: kkSafetyRules,
    grading: kkGrading,
    llmSim: kkLlmSim,
  },
};

export function getContent(locale: ContentLocale) {
  return content[locale];
}
