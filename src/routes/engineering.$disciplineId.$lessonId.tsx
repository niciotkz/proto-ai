import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Layers3,
  ListChecks,
  PenLine,
  Puzzle,
  Sparkles,
  Target,
  TriangleAlert,
} from "lucide-react";

import { AiLevelBadge } from "@/components/lms/campus-ui";
import {
  CodeExample,
  LessonQuiz,
  ParsonsBlock,
  PracticeTask,
  PredictBlock,
  type QuizQuestion,
  WritingTask,
} from "@/components/lms/eng-lesson-ui";
import { sectionClass, useEngineering } from "@/components/lms/engineering-ui";
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { Markdown } from "@/components/lms/markdown";
import {
  courseProgress,
  findLesson,
  lessonState,
  lessonsFor,
  reviewSources,
} from "@/lib/eng-lessons";
import { engLessonId, lessonMark, quizMark, taskMark } from "@/lib/engineering-marks";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/engineering/$disciplineId/$lessonId")({
  // Rendered in the browser only: the server bundle (a Worker with a 3 MiB limit) carries no
  // lesson or syllabus text (lib/eng-lessons.ts, lib/eng-syllabus.ts).
  ssr: false,
  pendingComponent: EngPageSkeleton,
  // The lesson text comes in the reader's language only; a language switch reloads it. The
  // import is dynamic so that the route tree every page loads carries none of it.
  loader: async ({ params, context }) => {
    const { lessonPage } = await import("@/lib/eng-pages");
    const page = await lessonPage(context.locale, params.disciplineId, params.lessonId);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    const title = loaderData?.title ?? e.meta.title;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData?.text.goal ?? e.meta.description },
        { property: "og:title", content: title },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { disciplineId, lessonId, text: t, titles, review } = Route.useLoaderData();
  const { e, text, steps, profile, setStep, hydrated } = useEngineering();
  const lesson = findLesson(disciplineId, lessonId);
  if (!lesson) return null;

  const d = text.disciplines[disciplineId];
  const list = lessonsFor(disciplineId, profile);
  const index = list.findIndex((item) => item.id === lessonId);
  const next = index >= 0 ? list[index + 1] : undefined;
  const state = lessonState(steps, disciplineId, lesson);
  const key = engLessonId(disciplineId);
  const progress = courseProgress(disciplineId, profile, steps);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");

  const label =
    lesson.kind === "core" && lesson.topic !== undefined
      ? `${e.course.topic(lesson.topic + 1)} · ${d?.core[lesson.topic] ?? ""}`
      : lesson.kind === "track" && lesson.track
        ? `${e.course.forDirection} · ${text.tracks[lesson.track].name}`
        : e.course.project;

  // The lesson's own questions, then one question from two earlier lessons (spaced review).
  const questions: QuizQuestion[] = [
    ...t.quiz.map((question, i) => ({ ...question, correct: lesson.quiz[i] ?? 0 })),
    ...reviewSources(disciplineId, lessonId, profile).flatMap((source, k) => {
      const quiz = review[source.id] ?? [];
      if (quiz.length === 0) return [];
      const qi = (Math.max(index, 0) + k) % quiz.length;
      const question = quiz[qi];
      return question ? [{ ...question, correct: source.quiz[qi] ?? 0, review: true }] : [];
    }),
  ];

  return (
    <div className="grid gap-8 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden xl:block">
        <div className="sticky top-6 space-y-3">
          <Link
            to="/engineering/$disciplineId"
            params={{ disciplineId }}
            className="block font-display text-base font-bold text-foreground hover:text-primary"
          >
            {d?.title}
          </Link>
          <p className={cn("text-xs text-muted-foreground", reveal)}>
            {e.route.lessonsDone(progress.done, progress.total)}
          </p>
          <ol className="space-y-0.5">
            {list.map((item, i) => {
              const done = lessonState(steps, disciplineId, item).done;
              const current = item.id === lessonId;
              return (
                <li key={item.id}>
                  <Link
                    to="/engineering/$disciplineId/$lessonId"
                    params={{ disciplineId, lessonId: item.id }}
                    className={cn(
                      "flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors duration-150",
                      current
                        ? "bg-primary/10 font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border text-[9px] tabular-nums",
                        hydrated && done ? "border-success bg-success text-white" : "border-border",
                      )}
                    >
                      {hydrated && done ? <Check className="size-2.5" strokeWidth={4} /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1 leading-snug">{titles[item.id]}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <article className="min-w-0 max-w-3xl space-y-10">
        <header>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link
              to="/engineering/$disciplineId"
              params={{ disciplineId }}
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <ArrowLeft className="size-4" />
              {e.lesson.back}
            </Link>
            {index >= 0 && (
              <>
                <span aria-hidden>·</span>
                <span>{e.lesson.of(index + 1, list.length)}</span>
              </>
            )}
          </nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
            {label}
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground">
            {t.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {e.course.minutes(lesson.minutes)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {e.lesson.aiLevel}
              <AiLevelBadge level={lesson.ai} />
            </span>
            {hydrated && state.done && (
              <span className="inline-flex items-center gap-1 font-semibold text-success">
                <CheckCircle2 className="size-4" />
                {e.lesson.completed}
              </span>
            )}
          </div>
        </header>

        <section className="rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Target className="size-4" />
            {e.lesson.goal}
          </p>
          <div className="mt-1.5 text-pretty text-foreground">
            <Markdown text={t.goal} />
          </div>
        </section>

        <section aria-labelledby="lesson-theory" className="space-y-8">
          <h2 id="lesson-theory" className={sectionClass()}>
            <BookOpenCheck className="size-5 shrink-0 text-primary" />
            {e.lesson.theory}
          </h2>
          {t.blocks.map((block, i) => {
            const example = lesson.examples[i];
            return (
              <div key={block.title} className="space-y-3">
                <h3 className="font-display text-lg font-bold text-foreground">
                  <span className="mr-2 text-primary/50">{i + 1}.</span>
                  {block.title}
                </h3>
                <Markdown text={block.text} className="text-pretty leading-relaxed" />
                {example && <CodeExample example={example} setup={lesson.sql} />}
              </div>
            );
          })}
        </section>

        {lesson.predict && t.predict && (
          <section aria-labelledby="lesson-predict" className="space-y-3">
            <h2 id="lesson-predict" className={sectionClass()}>
              <Sparkles className="size-5 shrink-0 text-primary" />
              {e.lesson.predict}
            </h2>
            <p className="text-sm text-muted-foreground">{e.lesson.predictLead}</p>
            <PredictBlock
              code={lesson.predict.code}
              output={lesson.predict.output}
              question={t.predict.question}
              explain={t.predict.explain}
              setup={lesson.sql}
            />
          </section>
        )}

        {lesson.parsons && t.parsons && (
          <section aria-labelledby="lesson-parsons" className="space-y-3">
            <h2 id="lesson-parsons" className={sectionClass()}>
              <Puzzle className="size-5 shrink-0 text-primary" />
              {lesson.language ? e.lesson.parsonsText : e.lesson.parsons}
            </h2>
            <p className="text-sm text-muted-foreground">{e.lesson.parsonsLead}</p>
            <ParsonsBlock
              lines={lesson.parsons}
              task={t.parsons}
              seed={`${disciplineId}.${lessonId}`}
              setup={lesson.sql}
              text={lesson.language !== undefined}
            />
          </section>
        )}

        <section aria-labelledby="lesson-practice" className="space-y-4">
          <h2 id="lesson-practice" className={sectionClass()}>
            {lesson.language ? (
              <PenLine className="size-5 shrink-0 text-primary" />
            ) : (
              <Code2 className="size-5 shrink-0 text-primary" />
            )}
            {e.lesson.practice}
          </h2>
          {lesson.practice.map((task, i) =>
            "rules" in task ? (
              <WritingTask
                key={`${lessonId}-${i}`}
                number={i + 1}
                task={t.practice[i]?.task ?? ""}
                hint={t.practice[i]?.hint ?? ""}
                starter={task.starter}
                solution={task.solution}
                rules={task.rules}
                solved={hydrated && Boolean(state.tasks[i])}
                onSolved={() => setStep(key, taskMark(lessonId, i), true)}
              />
            ) : (
              <PracticeTask
                key={`${lessonId}-${i}`}
                number={i + 1}
                task={t.practice[i]?.task ?? ""}
                hint={t.practice[i]?.hint ?? ""}
                starter={task.starter}
                solution={task.solution}
                check={task.check}
                setup={lesson.sql === undefined ? undefined : (task.setup ?? lesson.sql)}
                solved={hydrated && Boolean(state.tasks[i])}
                onSolved={() => setStep(key, taskMark(lessonId, i), true)}
              />
            ),
          )}
        </section>

        <section aria-labelledby="lesson-mistakes" className="space-y-3">
          <h2 id="lesson-mistakes" className={sectionClass()}>
            <TriangleAlert className="size-5 shrink-0 text-primary" />
            {e.lesson.mistakes}
          </h2>
          <ul className="space-y-2">
            {t.mistakes.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-pretty text-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive/70" />
                <Markdown text={line} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="lesson-quiz" className="space-y-3">
          <h2 id="lesson-quiz" className={sectionClass()}>
            <ListChecks className="size-5 shrink-0 text-primary" />
            {e.lesson.quiz}
          </h2>
          <p className="text-sm text-muted-foreground">{e.lesson.quizLead}</p>
          <LessonQuiz
            key={lessonId}
            questions={questions}
            passed={hydrated && state.quiz}
            onPassed={() => setStep(key, quizMark(lessonId), true)}
          />
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Layers3 className="size-4" />
            {e.lesson.layer}
          </p>
          <div className="mt-1.5 text-pretty text-foreground">
            <Markdown text={t.layer} />
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => setStep(key, lessonMark(lessonId), !state.done)}
            className={cn(
              "press inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold",
              hydrated && state.done
                ? "bg-success/15 text-success hover:bg-success/25"
                : "bg-secondary text-secondary-foreground hover:bg-accent",
            )}
          >
            <CheckCircle2 className="size-4" />
            {hydrated && state.done ? e.lesson.completed : e.lesson.complete}
          </button>
          {next ? (
            <Link
              to="/engineering/$disciplineId/$lessonId"
              params={{ disciplineId, lessonId: next.id }}
              onClick={() => {
                if (!state.done) setStep(key, lessonMark(lessonId), true);
              }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.next}: {titles[next.id]}
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link
              to="/engineering/$disciplineId"
              params={{ disciplineId }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.toCourse}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </footer>
      </article>
    </div>
  );
}
