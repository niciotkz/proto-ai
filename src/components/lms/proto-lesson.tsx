// A lesson of the Proto AI course, laid out like the Engineering lessons (Python, SQL, English):
// the goal, the theory with a quick check after every step, a puzzle that puts a process in order,
// two writing tasks on the running case checked in the browser, the student's own project (the
// workshop fields), the materials, the common mistakes and a quiz that brings back questions from
// earlier lessons. Progress is the course's own: the tasks and the checklist are marks in the
// lesson's steps, the quiz is the lesson's quiz result and the button closes the lesson.
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Flag,
  FolderKanban,
  Home,
  ListChecks,
  ListOrdered,
  MessagesSquare,
  PencilLine,
  School,
  Target,
  TriangleAlert,
} from "lucide-react";
import { Fragment, useMemo, type ReactNode } from "react";

import { CopyButton } from "@/components/copy-button";
import { TheoryBlockView } from "@/components/lesson-theory";
import {
  LessonQuiz,
  ParsonsBlock,
  type QuizQuestion,
  WritingTask,
} from "@/components/lms/eng-lesson-ui";
import {
  AssignmentCallout,
  LessonCommunity,
  LessonStatusBar,
} from "@/components/lms/lesson-extras";
import { CaseExample, QuickCheck, WorkFields } from "@/components/lms/lesson-workshop";
import { LlmSimulator } from "@/components/llm-simulator";
import { Checkbox } from "@/components/ui/checkbox";
import type { getContent } from "@/content";
import type { ProtoLessonTasks } from "@/content/proto-tasks";
import type { TheoryBlock } from "@/content/types";
import { useProgress } from "@/hooks/use-progress";
import { useI18n } from "@/lib/i18n";
import { checkId, lessonFlow, quizPassed, type StepStage } from "@/lib/lesson-flow";
import { protoTaskMark } from "@/lib/proto-marks";
import { protoLessonProgress } from "@/lib/proto-progress";
import { cn } from "@/lib/utils";
import { useAnswers } from "@/lms/answers";

type CourseLesson = ReturnType<typeof getContent>["allLessons"][number];

const sectionClass =
  "flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-foreground";
const iconClass = "size-5 shrink-0 text-primary";

// Earlier lessons whose quiz questions come back: two and five lessons back.
const reviewDistances = [2, 5];

function Blocks({ blocks, title }: { blocks: readonly TheoryBlock[]; title?: string }) {
  const { contentLocale } = useI18n();
  return blocks.map((block, i) => (
    <Fragment key={`${block.h}-${i}`}>
      <TheoryBlockView block={block} heading={block.h !== title} />
      {/* The chat's language is part of its state, so a language switch starts it over. */}
      {block.widget === "llm-simulator" && <LlmSimulator key={contentLocale} />}
    </Fragment>
  ));
}

function Bullets({
  items,
  icon,
  title,
}: {
  items: readonly string[];
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        {icon}
        {title}
      </p>
      <ul className="mt-2.5 space-y-2 text-sm sm:text-base">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span className="min-w-0 text-pretty text-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProtoLesson({
  lesson,
  tasks,
  extra,
}: {
  lesson: CourseLesson;
  tasks: ProtoLessonTasks | null;
  // The switch between the site language and English, where the lesson has a translation.
  extra?: ReactNode;
}) {
  const { t, lms, content, contentLocale } = useI18n();
  const e = lms.engineering;
  const f = t.lesson.flow;
  const { state, hydrated, toggleCompleted, recordQuiz, setStep } = useProgress();
  const work = useAnswers(lesson.id);
  const flow = useMemo(() => lessonFlow(lesson, contentLocale), [lesson, contentLocale]);

  const lessons = content.allLessons;
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const next = lessons[index + 1];
  const mod = content.modules.find((item) => item.id === lesson.moduleId);
  const studio = content.studio[lesson.id] ?? [];
  const checks = content.checks[lesson.id] ?? [];
  const marks = state.steps[lesson.id] ?? [];
  const done = Boolean(state.completed[lesson.id]);
  const progress = protoLessonProgress(lesson, state);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  const mark = (stepId: string, value: boolean) => void setStep(lesson.id, stepId, value);

  // A lesson written as a route of steps keeps them as the parts of its theory and its project;
  // a lesson without steps reads its theory as one list.
  const intro = flow ? (flow.find((stage) => stage.kind === "intro")?.blocks ?? []) : lesson.theory;
  const steps = (flow ?? []).filter((stage): stage is StepStage => stage.kind === "step");
  const after = flow?.find((stage) => stage.kind === "tools")?.blocks ?? [];
  const checklist = lesson.checklist ?? [];
  const own = lesson.templates ?? [];
  const templates = own.concat(
    content.templates.filter(
      (item) => item.lessonId === lesson.id && !own.some((mine) => mine.name === item.name),
    ),
  );

  // The lesson's own questions, then one question from each of two earlier lessons.
  const questions: QuizQuestion[] = [
    ...lesson.quiz.map((item) => ({ ...item })),
    ...reviewDistances.flatMap((distance, k) => {
      const source = index - distance >= 0 ? lessons[index - distance] : undefined;
      const quiz = source?.quiz ?? [];
      const item = quiz.length > 0 ? quiz[(index + k) % quiz.length] : undefined;
      return item ? [{ ...item, review: true }] : [];
    }),
  ];

  return (
    <div className="grid gap-8 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden xl:block">
        <nav
          aria-label={lms.campus.nav.protoAi}
          className="sticky top-6 max-h-[calc(100vh-3rem)] space-y-4 overflow-y-auto pr-1"
        >
          <Link
            to="/course"
            className="block font-display text-base font-bold text-foreground hover:text-primary"
          >
            {lms.campus.nav.protoAi}
          </Link>
          {content.modules.map((item) => (
            <div key={item.id}>
              <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {item.code}
              </p>
              <ol className="mt-1 space-y-0.5">
                {item.lessons.map((entry) => {
                  const current = entry.id === lesson.id;
                  const finished = hydrated && Boolean(state.completed[entry.id]);
                  return (
                    <li key={entry.id}>
                      <Link
                        to="/lesson/$lessonId"
                        params={{ lessonId: entry.id }}
                        aria-current={current ? "page" : undefined}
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
                            finished ? "border-success bg-success text-white" : "border-border",
                          )}
                        >
                          {finished ? <Check className="size-2.5" strokeWidth={4} /> : entry.num}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{entry.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </nav>
      </aside>

      <article className="min-w-0 max-w-3xl space-y-10">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link to="/course" className="inline-flex items-center gap-1.5 hover:text-primary">
              <ArrowLeft className="size-4" />
              {e.lesson.back}
            </Link>
            <span aria-hidden>·</span>
            <span>{e.lesson.of(index + 1, lessons.length)}</span>
            {extra}
          </div>
          {mod && (
            <Link
              to="/module/$moduleId"
              params={{ moduleId: mod.id }}
              className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
            >
              {mod.code} · {mod.title}
            </Link>
          )}
          <h1 className="mt-1.5 text-balance font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground">
            {lesson.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {t.lesson.number(lesson.num)} · {t.lesson.hours(lesson.hours)}
            </span>
            <span className={cn("tabular-nums", reveal)}>
              {t.module.flow.parts(progress.count, progress.total)}
            </span>
            {hydrated && done && (
              <span className="inline-flex items-center gap-1 font-semibold text-success">
                <CheckCircle2 className="size-4" />
                {e.lesson.completed}
              </span>
            )}
          </div>
          <LessonStatusBar lessonId={lesson.id} />
        </header>

        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Target className="size-4" />
              {e.lesson.goal}
            </p>
            <p className="mt-1.5 text-pretty text-foreground">{lesson.goal}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card px-5 py-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Flag className="size-4" />
              {t.lesson.outcome}
            </p>
            <p className="mt-1.5 text-pretty text-foreground">{lesson.outcome}</p>
          </div>
        </section>

        <section aria-labelledby="lesson-theory" className="space-y-8">
          <h2 id="lesson-theory" className={sectionClass}>
            <BookOpenCheck className={iconClass} />
            {e.lesson.theory}
          </h2>
          {intro.length > 0 && (
            <div className="space-y-6">
              <Blocks blocks={intro} />
            </div>
          )}
          {steps.map((step) => {
            const check = checks[step.num - 1];
            return (
              <div key={step.id} className="space-y-5">
                <h3 className="text-balance font-display text-xl font-bold text-foreground">
                  <span className="mr-2 text-primary/50">{step.num}.</span>
                  {step.title}
                </h3>
                <div className="space-y-6">
                  <Blocks blocks={step.blocks} title={step.title} />
                </div>
                {check && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                      {f.checkTitle}
                    </p>
                    <QuickCheck item={check} />
                  </div>
                )}
              </div>
            );
          })}
          {after.length > 0 && (
            <div className="space-y-6">
              <Blocks blocks={after} />
            </div>
          )}
          {lesson.terms.length > 0 && (
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {t.lesson.termsTitle}
              </h3>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {lesson.terms.map(([term, definition]) => (
                  <div key={term} className="rounded-xl border border-border bg-card p-4">
                    <dt className="font-display text-sm font-semibold text-primary">{term}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{definition}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>

        {tasks && (
          <section aria-labelledby="lesson-order" className="space-y-3">
            <h2 id="lesson-order" className={sectionClass}>
              <ListOrdered className={iconClass} />
              {t.lesson.orderTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{e.lesson.parsonsLead}</p>
            <ParsonsBlock
              lines={tasks.order.lines}
              task={tasks.order.task}
              seed={`proto.${lesson.id}`}
              text
            />
          </section>
        )}

        {tasks && (
          <section aria-labelledby="lesson-tasks" className="space-y-4">
            <h2 id="lesson-tasks" className={sectionClass}>
              <PencilLine className={iconClass} />
              {e.lesson.practice}
            </h2>
            <p className="text-sm text-muted-foreground">{t.lesson.tasksLead}</p>
            {tasks.tasks.map((task, i) => (
              <WritingTask
                // A language switch brings the starter and the rules of the other language.
                key={`${lesson.id}-${contentLocale}-${i}`}
                number={i + 1}
                task={task.task}
                hint={task.hint}
                starter={task.starter}
                solution={task.sample}
                rules={task.rules}
                solved={hydrated && marks.includes(protoTaskMark(i))}
                onSolved={() => mark(protoTaskMark(i), true)}
              />
            ))}
          </section>
        )}

        <section aria-labelledby="lesson-project" className="space-y-4">
          <h2 id="lesson-project" className={sectionClass}>
            <FolderKanban className={iconClass} />
            {f.workTitle}
          </h2>
          <p className="text-sm text-muted-foreground">{f.workHint}</p>
          {steps.length === 0 && lesson.practice.steps.length > 0 && (
            <Bullets
              items={lesson.practice.steps}
              icon={<School className="size-4 text-primary" />}
              title={f.inClass}
            />
          )}
          {steps.map((step) => {
            const workshop = studio[step.num - 1];
            // The step's workshop replaces its homework, as it did in the lesson taken in stages.
            const homework = workshop ? [] : step.homework;
            if (!workshop && step.tasks.length === 0 && homework.length === 0) return null;
            return (
              <div
                key={step.id}
                className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:p-5"
              >
                <h3 className="text-balance font-display text-base font-bold text-foreground">
                  <span className="mr-2 text-primary/60">{f.step(step.num)}</span>
                  {step.title}
                </h3>
                {workshop && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                      {f.caseTitle}
                    </p>
                    <CaseExample rows={workshop.example} />
                  </div>
                )}
                {step.tasks.length > 0 && (
                  <Bullets
                    items={step.tasks.map((task) =>
                      task.minutes === null
                        ? task.text
                        : `${task.text} · ${f.minutesShort(task.minutes)}`,
                    )}
                    icon={<School className="size-4 text-primary" />}
                    title={f.inClass}
                  />
                )}
                {workshop && (
                  <WorkFields
                    step={step.num}
                    fields={workshop.fields}
                    answers={work.answers}
                    saving={work.saving}
                    onSave={work.save}
                  />
                )}
                {homework.length > 0 && (
                  <Bullets
                    items={homework}
                    icon={<Home className="size-4 text-primary" />}
                    title={f.atHome}
                  />
                )}
              </div>
            );
          })}
          <p className="rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm text-secondary-foreground">
            <span className="font-semibold text-primary">{t.lesson.practiceResult}</span>{" "}
            {lesson.practice.deliverable}
          </p>
          <AssignmentCallout lessonId={lesson.id} />
        </section>

        {templates.length > 0 && (
          <section aria-labelledby="lesson-templates" className="space-y-3">
            <h2 id="lesson-templates" className={sectionClass}>
              <FileText className={iconClass} />
              {t.lesson.sections.templates}
            </h2>
            {templates.map((template) => (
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
          </section>
        )}

        {checklist.length > 0 && (
          <section aria-labelledby="lesson-checklist" className="space-y-3">
            <h2 id="lesson-checklist" className={sectionClass}>
              <ClipboardCheck className={iconClass} />
              {t.lesson.checklistTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{t.lesson.checklistText}</p>
            <ul className="space-y-1">
              {checklist.map((item, i) => {
                const checked = hydrated && (done || marks.includes(checkId(i)));
                return (
                  <li key={item}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 transition-colors duration-150 hover:bg-secondary/60">
                      <Checkbox
                        checked={checked}
                        disabled={done}
                        onCheckedChange={(value) => mark(checkId(i), value === true)}
                        className="mt-0.5"
                      />
                      <span
                        className={cn(
                          "min-w-0 text-pretty text-sm sm:text-base",
                          checked ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {item}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {lesson.mistakes && lesson.mistakes.length > 0 && (
          <section aria-labelledby="lesson-mistakes" className="space-y-3">
            <h2 id="lesson-mistakes" className={sectionClass}>
              <TriangleAlert className={iconClass} />
              {e.lesson.mistakes}
            </h2>
            <ul className="space-y-2">
              {lesson.mistakes.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-pretty text-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive/70" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="lesson-quiz" className="space-y-3">
          <h2 id="lesson-quiz" className={sectionClass}>
            <ListChecks className={iconClass} />
            {e.lesson.quiz}
          </h2>
          <p className="text-sm text-muted-foreground">{e.lesson.quizLead}</p>
          <LessonQuiz
            key={`${lesson.id}-${contentLocale}`}
            questions={questions}
            passed={hydrated && quizPassed(state.quiz[lesson.id])}
            onScore={(correct, total) => recordQuiz(lesson.id, correct, total)}
          />
        </section>

        <section aria-labelledby="lesson-discussion" className="space-y-4">
          <h2 id="lesson-discussion" className={sectionClass}>
            <MessagesSquare className={iconClass} />
            {lms.lesson.discussion}
          </h2>
          <LessonCommunity lessonId={lesson.id} />
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={cn(
              "press inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold",
              hydrated && done
                ? "bg-success/15 text-success hover:bg-success/25"
                : "bg-secondary text-secondary-foreground hover:bg-accent",
            )}
          >
            <CheckCircle2 className="size-4" />
            {hydrated && done ? e.lesson.completed : e.lesson.complete}
          </button>
          {next ? (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: next.id }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.lesson.next}: {next.title}
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link
              to="/course"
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
