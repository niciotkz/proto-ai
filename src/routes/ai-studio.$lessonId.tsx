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
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { Markdown } from "@/components/lms/markdown";
import { STUDIO_ID } from "@/content/ai-studio";
import { useI18n } from "@/lib/i18n";
import { studioLessonState, studioModuleOf, studioProgress, studioReview } from "@/lib/studio";
import { studioLessonMark, studioQuizMark, studioTaskMark } from "@/lib/studio-marks";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";
import { lmsStrings } from "@/lms/strings";

const sectionClass =
  "flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-foreground";

export const Route = createFileRoute("/ai-studio/$lessonId")({
  // Rendered in the browser only, like the course page: the lesson text loads in the reader's
  // language (lib/studio-load.ts) and never reaches the server bundle.
  ssr: false,
  pendingComponent: EngPageSkeleton,
  loader: async ({ params, context }) => {
    const { loadStudio } = await import("@/lib/studio-load");
    const data = await loadStudio(context.locale);
    const text = data.text.lessons[params.lessonId];
    if (!text || !data.plans.some((plan) => plan.id === params.lessonId)) throw notFound();
    return { ...data, lessonId: params.lessonId, title: text.title, goal: text.goal };
  },
  head: ({ loaderData, match }) => {
    const s = lmsStrings[match.context.locale].studio;
    const title = loaderData ? `${loaderData.title} — ${s.title}` : s.title;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData?.goal ?? s.description },
        { property: "og:title", content: title },
      ],
    };
  },
  component: StudioLessonPage,
});

function StudioLessonPage() {
  const { plans, text: course, lessonId } = Route.useLoaderData();
  const { lms } = useI18n();
  const s = lms.studio;
  const e = lms.engineering;
  const { progress, hydrated, setStep } = useLms();
  const steps = progress.steps;
  const index = plans.findIndex((plan) => plan.id === lessonId);
  const lesson = plans[index];
  const t = course.lessons[lessonId];
  if (!lesson || !t) return null;

  const next = plans[index + 1];
  const state = studioLessonState(steps, lesson);
  const total = studioProgress(steps, plans);
  const module = studioModuleOf(lessonId);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  const mark = (stepId: string, done: boolean) => void setStep(STUDIO_ID, stepId, done);

  // The lesson's own questions, then one question from two earlier lessons (spaced review).
  const questions: QuizQuestion[] = [
    ...t.quiz.map((question, i) => ({ ...question, correct: lesson.quiz[i] ?? 0 })),
    ...studioReview(plans, lessonId).flatMap((source, k) => {
      const quiz = course.lessons[source.id]?.quiz ?? [];
      if (quiz.length === 0) return [];
      const qi = (index + k) % quiz.length;
      const question = quiz[qi];
      return question ? [{ ...question, correct: source.quiz[qi] ?? 0, review: true }] : [];
    }),
  ];

  return (
    <div className="grid gap-8 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden xl:block">
        <div className="sticky top-6 space-y-3">
          <Link
            to="/ai-studio"
            className="block font-display text-base font-bold text-foreground hover:text-primary"
          >
            {s.title}
          </Link>
          <p className={cn("text-xs text-muted-foreground", reveal)}>
            {s.done(total.done, total.total)}
          </p>
          <ol className="space-y-0.5">
            {plans.map((item, i) => {
              const done = studioLessonState(steps, item).done;
              const current = item.id === lessonId;
              return (
                <li key={item.id}>
                  <Link
                    to="/ai-studio/$lessonId"
                    params={{ lessonId: item.id }}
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
                    <span className="min-w-0 flex-1 leading-snug">
                      {course.lessons[item.id]?.title}
                    </span>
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
            <Link to="/ai-studio" className="inline-flex items-center gap-1.5 hover:text-primary">
              <ArrowLeft className="size-4" />
              {e.lesson.back}
            </Link>
            <span aria-hidden>·</span>
            <span>{e.lesson.of(index + 1, plans.length)}</span>
          </nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
            {lesson.kind === "project"
              ? s.project
              : `${s.module(module + 1)} · ${course.modules[module]?.title ?? ""}`}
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
          <h2 id="lesson-theory" className={sectionClass}>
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
                {example && <CodeExample example={example} />}
              </div>
            );
          })}
        </section>

        {lesson.predict && t.predict && (
          <section aria-labelledby="lesson-predict" className="space-y-3">
            <h2 id="lesson-predict" className={sectionClass}>
              <Sparkles className="size-5 shrink-0 text-primary" />
              {e.lesson.predict}
            </h2>
            <p className="text-sm text-muted-foreground">{e.lesson.predictLead}</p>
            <PredictBlock
              code={lesson.predict.code}
              output={lesson.predict.output}
              question={t.predict.question}
              explain={t.predict.explain}
            />
          </section>
        )}

        {lesson.parsons && t.parsons && (
          <section aria-labelledby="lesson-parsons" className="space-y-3">
            <h2 id="lesson-parsons" className={sectionClass}>
              <Puzzle className="size-5 shrink-0 text-primary" />
              {lesson.parsonsText ? e.lesson.parsonsText : e.lesson.parsons}
            </h2>
            <p className="text-sm text-muted-foreground">{e.lesson.parsonsLead}</p>
            <ParsonsBlock
              lines={lesson.parsons}
              task={t.parsons}
              seed={`${STUDIO_ID}.${lessonId}`}
              text={lesson.parsonsText === true}
            />
          </section>
        )}

        <section aria-labelledby="lesson-practice" className="space-y-4">
          <h2 id="lesson-practice" className={sectionClass}>
            <Code2 className="size-5 shrink-0 text-primary" />
            {e.lesson.practice}
          </h2>
          {lesson.practice.map((task, i) => {
            const own = t.practice[i];
            const solved = hydrated && Boolean(state.tasks[i]);
            const onSolved = () => mark(studioTaskMark(lessonId, i), true);
            return "rules" in task ? (
              <WritingTask
                key={`${lessonId}-${i}`}
                number={i + 1}
                task={own?.task ?? ""}
                hint={own?.hint ?? ""}
                starter={own?.starter ?? ""}
                solution={own?.sample ?? ""}
                rules={[...task.rules, ...(own?.rules ?? [])]}
                solved={solved}
                onSolved={onSolved}
              />
            ) : (
              <PracticeTask
                key={`${lessonId}-${i}`}
                number={i + 1}
                task={own?.task ?? ""}
                hint={own?.hint ?? ""}
                starter={task.starter}
                solution={task.solution}
                check={task.check}
                solved={solved}
                onSolved={onSolved}
              />
            );
          })}
        </section>

        <section aria-labelledby="lesson-mistakes" className="space-y-3">
          <h2 id="lesson-mistakes" className={sectionClass}>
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
          <h2 id="lesson-quiz" className={sectionClass}>
            <ListChecks className="size-5 shrink-0 text-primary" />
            {e.lesson.quiz}
          </h2>
          <p className="text-sm text-muted-foreground">{e.lesson.quizLead}</p>
          <LessonQuiz
            key={lessonId}
            questions={questions}
            passed={hydrated && state.quiz}
            onPassed={() => mark(studioQuizMark(lessonId), true)}
          />
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Layers3 className="size-4" />
            {s.layer}
          </p>
          <div className="mt-1.5 text-pretty text-foreground">
            <Markdown text={t.layer} />
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => mark(studioLessonMark(lessonId), !state.done)}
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
              to="/ai-studio/$lessonId"
              params={{ lessonId: next.id }}
              onClick={() => {
                if (!state.done) mark(studioLessonMark(lessonId), true);
              }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.next}: {course.lessons[next.id]?.title}
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link
              to="/ai-studio"
              onClick={() => {
                if (!state.done) mark(studioLessonMark(lessonId), true);
              }}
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
