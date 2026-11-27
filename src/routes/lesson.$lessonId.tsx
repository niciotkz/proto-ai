import { Fragment, useMemo } from "react";
import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, TriangleAlert } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { LessonQuiz } from "@/components/lesson-quiz";
import { TheoryBlockView } from "@/components/lesson-theory";
import {
  AssignmentCallout,
  LessonCommunity,
  LessonStatusBar,
} from "@/components/lms/lesson-extras";
import { LessonPlayer } from "@/components/lms/lesson-player";
import { LlmSimulator } from "@/components/llm-simulator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { englishLessonIds, getContent } from "@/content";
import { EnglishLessonProvider, useI18n } from "@/lib/i18n";
import { lessonFlow } from "@/lib/lesson-flow";
import { getLessonEnglish, localeNames, saveLessonEnglish } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { cn } from "@/lib/utils";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/lesson/$lessonId")({
  // The stage of a lesson taken in stages.
  validateSearch: ({ step }: Record<string, unknown>): { step?: string } =>
    typeof step === "string" ? { step } : {},
  loader: ({ params, context }) => {
    // A module 1 lesson opens in English when the reader chose it.
    // English is also a site language: the switch only matters for the others.
    const english =
      context.locale !== "en" && englishLessonIds.has(params.lessonId) && getLessonEnglish();
    const lesson = getContent(english ? "en" : context.locale).allLessons.find(
      (l) => l.id === params.lessonId,
    );
    if (!lesson) throw notFound();
    return { ...lesson, english };
  },
  head: ({ loaderData, match }) => {
    const strings = loaderData?.english ? ui.en : ui[match.context.locale];
    const t = strings.lesson;
    const title = t.numbered(loaderData?.num ?? 0, loaderData?.title ?? t.fallbackTitle);
    return {
      meta: [
        { title: `${title} | ${strings.brand}` },
        { name: "description", content: loaderData?.goal ?? t.fallbackDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData?.goal ?? t.fallbackDescription },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const lesson = Route.useLoaderData();
  const { step } = Route.useSearch();
  const { locale } = useI18n();
  const textLocale = lesson.english ? "en" : locale;
  const flow = useMemo(() => lessonFlow(lesson, textLocale), [lesson, textLocale]);
  // A lesson written as a route of steps is taken in stages; the others read as one page.
  return flow ? (
    <EnglishLessonProvider value={lesson.english}>
      <div lang={textLocale}>
        <LessonPlayer
          key={lesson.id}
          lesson={lesson}
          flow={flow}
          step={step}
          extra={
            locale !== "en" &&
            englishLessonIds.has(lesson.id) && <LessonLanguage english={lesson.english} />
          }
        />
      </div>
    </EnglishLessonProvider>
  ) : (
    <ClassicLesson />
  );
}

// Switches a lesson that has a translation between the site language and English.
function LessonLanguage({ english }: { english: boolean }) {
  const router = useRouter();
  const { locale } = useI18n();
  const choose = (next: boolean) => {
    if (next === english) return;
    saveLessonEnglish(next);
    void router.invalidate();
  };
  const option = (active: boolean) =>
    cn(
      "press min-h-8 rounded-lg px-2.5 text-xs font-semibold transition-colors duration-150",
      active
        ? "bg-background text-foreground shadow-sm"
        : "text-muted-foreground hover:text-foreground",
    );
  return (
    <div
      role="group"
      aria-label={ui[english ? "en" : locale].chrome.languageLabel}
      className="ml-auto flex items-center rounded-[10px] bg-secondary p-0.5"
    >
      <button
        type="button"
        aria-pressed={!english}
        onClick={() => choose(false)}
        className={option(!english)}
      >
        {localeNames[locale]}
      </button>
      <button
        type="button"
        aria-pressed={english}
        onClick={() => choose(true)}
        lang="en"
        className={option(english)}
      >
        EN
      </button>
    </div>
  );
}

function ClassicLesson() {
  const lesson = Route.useLoaderData();
  const { t, lms, content, locale } = useI18n();
  const { allLessons, modules, templates: allTemplates } = content;
  const mod = modules.find((m) => m.id === lesson.moduleId)!;
  const { state, toggleCompleted, recordQuiz } = useProgress();

  const indexInCourse = allLessons.findIndex((l) => l.id === lesson.id);
  const prev = indexInCourse > 0 ? allLessons[indexInCourse - 1] : null;
  const next = indexInCourse < allLessons.length - 1 ? allLessons[indexInCourse + 1] : null;
  const isDone = Boolean(state.completed[lesson.id]);
  const quizRecord = state.quiz[lesson.id];
  const lessonTemplates = (lesson.templates ?? []).concat(
    allTemplates.filter(
      (t) => t.lessonId === lesson.id && !(lesson.templates ?? []).some((lt) => lt.name === t.name),
    ),
  );
  const theoryMinutes = lesson.hours * 45 - lesson.practice.minutes;
  const sections = [
    { id: "theory", label: t.lesson.sections.theory, show: true },
    {
      id: "simulator",
      label: t.lesson.sections.simulator,
      show: lesson.theory.some((block) => block.widget),
    },
    { id: "terms", label: t.lesson.sections.terms, show: true },
    { id: "templates", label: t.lesson.sections.templates, show: lessonTemplates.length > 0 },
    { id: "practice", label: t.lesson.sections.practice, show: true },
    { id: "homework", label: t.lesson.sections.homework, show: Boolean(lesson.homework?.length) },
    {
      id: "checklist",
      label: t.lesson.sections.checklist,
      show: Boolean(lesson.checklist?.length),
    },
    { id: "mistakes", label: t.lesson.sections.mistakes, show: Boolean(lesson.mistakes?.length) },
    { id: "quiz", label: t.lesson.sections.quiz, show: true },
    { id: "discussion", label: lms.lesson.discussion, show: true },
  ].filter((section) => section.show);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link
          to="/module/$moduleId"
          params={{ moduleId: mod.id }}
          className="underline-offset-4 hover:text-primary hover:underline"
        >
          {mod.code} · {mod.title}
        </Link>
        <span>/</span>
        <span>{t.lesson.number(lesson.num)}</span>
      </div>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.lesson.numbered(lesson.num, lesson.title)}
          </h1>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="size-4" /> {t.lesson.hours(lesson.hours)}
          {quizRecord && (
            <Badge variant="secondary" className="ml-2">
              {t.lesson.quizScore(quizRecord.best, quizRecord.total)}
            </Badge>
          )}
        </div>
        <LessonStatusBar lessonId={lesson.id} />
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">
              {t.lesson.goal}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-foreground">{lesson.goal}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">
              {t.lesson.outcome}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-foreground">{lesson.outcome}</CardContent>
        </Card>
      </div>

      <nav aria-label={t.lesson.sectionsLabel} className="mt-6 flex flex-wrap gap-2">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`rounded-md border px-3 py-1.5 text-sm transition-colors hover:border-primary/50 hover:text-primary ${
              section.id === "simulator"
                ? "border-primary/40 bg-secondary font-medium text-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            {section.label}
          </a>
        ))}
      </nav>

      <section id="theory" className="mt-10 scroll-mt-24 md:scroll-mt-20">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t.lesson.sections.theory}
          <span className="ml-2 align-middle text-sm font-medium text-muted-foreground">
            {t.lesson.minutes(theoryMinutes)}
          </span>
        </h2>
        <div className="mt-4 space-y-6">
          {lesson.theory.map((block, i) => (
            <Fragment key={i}>
              <TheoryBlockView block={block} />
              {/* The chat's language is part of its state, so a language switch starts it over. */}
              {block.widget === "llm-simulator" && <LlmSimulator key={locale} />}
            </Fragment>
          ))}
        </div>
      </section>

      <section id="terms" className="mt-10 scroll-mt-24 md:scroll-mt-20">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t.lesson.termsTitle}
        </h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {lesson.terms.map(([term, def]) => (
            <div key={term} className="rounded-xl border border-border bg-card p-4">
              <dt className="font-display text-sm font-semibold text-primary">{term}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{def}</dd>
            </div>
          ))}
        </dl>
      </section>

      {lessonTemplates.length > 0 && (
        <section id="templates" className="mt-10 scroll-mt-24 md:scroll-mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {t.lesson.sections.templates}
          </h2>
          <div className="mt-4 space-y-3">
            {lessonTemplates.map((template) => (
              <div key={template.name} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-sm font-semibold text-foreground">
                    {template.name}
                  </p>
                  <CopyButton text={template.body} />
                </div>
                <p className="mt-2 whitespace-pre-wrap font-mono text-sm text-muted-foreground">
                  {template.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="practice" className="mt-10 scroll-mt-24 md:scroll-mt-20">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t.lesson.sections.practice}
          <span className="ml-2 align-middle text-sm font-medium text-muted-foreground">
            {t.lesson.minutes(lesson.practice.minutes)}
          </span>
        </h2>
        <p className="mt-1 font-display text-base font-semibold text-foreground">
          {lesson.practice.title}
        </p>
        <ol className="rule-list mt-4 space-y-3 text-sm text-muted-foreground sm:text-base">
          {lesson.practice.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm text-secondary-foreground">
          <span className="font-semibold text-primary">{t.lesson.practiceResult}</span>{" "}
          {lesson.practice.deliverable}
        </p>
        <AssignmentCallout lessonId={lesson.id} />
      </section>

      {lesson.homework && lesson.homework.length > 0 && (
        <section id="homework" className="mt-10 scroll-mt-24 md:scroll-mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {t.lesson.sections.homework}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
            {lesson.homework.map((task, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {task}
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.checklist && lesson.checklist.length > 0 && (
        <section id="checklist" className="mt-10 scroll-mt-24 md:scroll-mt-20">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {t.lesson.checklistTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{t.lesson.checklistText}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
            {lesson.checklist.map((item, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.mistakes && lesson.mistakes.length > 0 && (
        <section id="mistakes" className="mt-10 scroll-mt-24 md:scroll-mt-20">
          <Card className="border-destructive/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <TriangleAlert className="size-5 text-destructive" />
                {t.lesson.mistakesTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {lesson.mistakes.map((mistake, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive" />
                    {mistake}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      <section id="quiz" className="mt-10 scroll-mt-24 md:scroll-mt-20">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t.lesson.quizTitle}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.lesson.quizText}</p>
        <div className="mt-4">
          <LessonQuiz lessonId={lesson.id} items={lesson.quiz} onScore={recordQuiz} />
        </div>
      </section>

      <section id="discussion" className="mt-10 scroll-mt-24">
        <h2 className="mb-4 font-display text-2xl font-bold tracking-tight text-foreground">
          {lms.lesson.discussion}
        </h2>
        <LessonCommunity lessonId={lesson.id} />
      </section>

      <section className="mt-10 border-t border-border pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button
            variant={isDone ? "outline" : "default"}
            size="lg"
            onClick={() => toggleCompleted(lesson.id)}
          >
            {isDone ? (
              <>
                <CheckCircle2 className="size-5 text-success" />
                {t.lesson.undoDone}
              </>
            ) : (
              <>
                <Circle className="size-5" />
                {t.lesson.markDone}
              </>
            )}
          </Button>
        </div>

        <nav className="mt-8 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: prev.id }}
              className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
            >
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ArrowLeft className="size-3.5" />
                {t.lesson.previous}
              </span>
              <span className="mt-1 block font-display text-sm font-semibold text-foreground group-hover:text-primary">
                {t.lesson.numbered(prev.num, prev.title)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: next.id }}
              className="group rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary/50"
            >
              <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                {t.lesson.next}
                <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-1 block font-display text-sm font-semibold text-foreground group-hover:text-primary">
                {t.lesson.numbered(next.num, next.title)}
              </span>
            </Link>
          )}
        </nav>
      </section>
    </div>
  );
}
