import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
  Home,
  School,
  TriangleAlert,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

import robotSearch from "@/assets/robot-search.png";
import robotTablet from "@/assets/robot-tablet.png";
import robotTrophy from "@/assets/robot-trophy.png";
import robotWave from "@/assets/robot-wave.png";
import { CopyButton } from "@/components/copy-button";
import { LessonQuiz } from "@/components/lesson-quiz";
import { TheoryBlockView } from "@/components/lesson-theory";
import {
  AssignmentCallout,
  LessonCommunity,
  LessonStatusBar,
} from "@/components/lms/lesson-extras";
import { Parts, type Part } from "@/components/lms/lesson-parts";
import { CaseExample, QuickCheck, WorkFields, WorkSummary } from "@/components/lms/lesson-workshop";
import { LlmSimulator } from "@/components/llm-simulator";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import type { Lesson, QuizItem, StudioStep, TheoryBlock } from "@/content/types";
import { useProgress } from "@/hooks/use-progress";
import { useI18n } from "@/lib/i18n";
import { useAnswers } from "@/lms/answers";
import {
  checkId,
  flowProgress,
  quizPassMark,
  quizPassed,
  type Stage,
  type StepStage,
} from "@/lib/lesson-flow";
import { blockWords, countWords, readMinutes } from "@/lib/reading-time";
import { cn } from "@/lib/utils";

type FlowLesson = Lesson & { moduleId: string };

// A link to a stage of the lesson. The player scrolls to its own top, so the router must not
// send the page to the very top on every stage.
function StageLink({
  lessonId,
  step,
  children,
  ...rest
}: {
  lessonId: string;
  step: string;
  children: ReactNode;
  className?: string;
  title?: string;
  "aria-current"?: "step" | undefined;
}) {
  return (
    <Link
      to="/lesson/$lessonId"
      params={{ lessonId }}
      search={{ step }}
      resetScroll={false}
      {...rest}
    >
      {children}
    </Link>
  );
}

// The guide changes with the kind of stage: greets, explores, works, celebrates.
const guides: Record<Stage["kind"], string> = {
  intro: robotWave,
  step: robotSearch,
  tools: robotTablet,
  check: robotTablet,
  quiz: robotSearch,
  finish: robotTrophy,
};

const RING = 2 * Math.PI * 36;

function Mark({ done, current, index }: { done: boolean; current: boolean; index: number }) {
  if (done) {
    return (
      <span className="animate-pop flex size-7 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
        <Check className="size-4" strokeWidth={3} />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
        current
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground",
      )}
    >
      {index + 1}
    </span>
  );
}

// `title` is the heading the page already shows: the first block does not repeat it.
function Blocks({ blocks, title }: { blocks: TheoryBlock[]; title?: string }) {
  const { locale } = useI18n();
  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={i}>
          <TheoryBlockView block={block} heading={i > 0 || block.h !== title} />
          {/* The chat's language is part of its state, so a language switch starts it over. */}
          {block.widget === "llm-simulator" && <LlmSimulator key={locale} />}
        </Fragment>
      ))}
    </>
  );
}

function IntroStage({
  lesson,
  blocks,
  open,
}: {
  lesson: Lesson;
  blocks: TheoryBlock[];
  open: boolean;
}) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            [t.lesson.goal, lesson.goal],
            [t.lesson.outcome, lesson.outcome],
          ] as const
        ).map(([name, text]) => (
          <div key={name} className="rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {name}
            </p>
            <p className="mt-1.5 text-sm text-foreground">{text}</p>
          </div>
        ))}
      </div>
      <Parts
        open={open}
        parts={blocks.map((block, i) => ({
          key: `read-${i}`,
          label: f.parts.read,
          title: block.h,
          minutes: readMinutes(blockWords(block)),
          body: <Blocks blocks={[block]} title={block.h} />,
        }))}
      />
    </>
  );
}

// A step in short parts: understand, see the example, check yourself, do it for your project.
function StepBody({
  stage,
  studio,
  check,
  work,
  open,
}: {
  stage: StepStage;
  // The step's workshop replaces its homework: an example, then the student's own project.
  studio: StudioStep | undefined;
  check: QuizItem | undefined;
  work: ReturnType<typeof useAnswers>;
  open: boolean;
}) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const practice = stage.tasks.reduce((sum, task) => sum + (task.minutes ?? 0), 0);
  const homework = studio ? [] : stage.homework;

  const parts: Part[] = stage.blocks.map((block, i) => ({
    key: `read-${i}`,
    label: f.parts.read,
    title: block.h,
    minutes: readMinutes(blockWords(block)),
    body: <Blocks blocks={[block]} title={block.h} />,
  }));
  if (studio) {
    parts.push({
      key: "case",
      label: f.parts.example,
      title: f.caseTitle,
      minutes: readMinutes(
        studio.example.reduce((sum, row) => sum + countWords(row[0]) + countWords(row[1]), 0),
      ),
      body: <CaseExample rows={studio.example} />,
    });
  }
  if (check) {
    parts.push({
      key: "check",
      label: f.parts.check,
      title: f.checkTitle,
      minutes: 1,
      body: <QuickCheck item={check} />,
    });
  }
  if (studio || stage.tasks.length > 0 || homework.length > 0) {
    parts.push({
      key: "work",
      label: f.parts.work,
      title: studio ? f.workTitle : f.inClass,
      minutes: practice || null,
      body: (
        <div className="space-y-4">
          {stage.tasks.length > 0 && (
            <section className="rounded-xl border border-primary/25 bg-secondary/60 p-4 sm:p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <School className="size-4 text-primary" />
                {f.inClass}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm sm:text-base">
                {stage.tasks.map((task) => (
                  <li key={task.text} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="min-w-0 flex-1 text-foreground">{task.text}</span>
                    {task.minutes !== null && (
                      <span className="shrink-0 self-start whitespace-nowrap rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground">
                        {f.minutesShort(task.minutes)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {studio && (
            <WorkFields
              step={stage.num}
              fields={studio.fields}
              answers={work.answers}
              saving={work.saving}
              onSave={work.save}
            />
          )}
          {homework.length > 0 && (
            <section className="rounded-xl border border-border bg-background p-4 sm:p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <Home className="size-4 text-primary" />
                {f.atHome}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm sm:text-base">
                {homework.map((task) => (
                  <li key={task} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="min-w-0 text-foreground">{task}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ),
    });
  }
  return <Parts parts={parts} open={open} />;
}

function ToolsStage({ lesson, blocks }: { lesson: Lesson; blocks: TheoryBlock[] }) {
  const { t, content } = useI18n();
  const own = lesson.templates ?? [];
  const templates = own.concat(
    content.templates.filter(
      (item) => item.lessonId === lesson.id && !own.some((mine) => mine.name === item.name),
    ),
  );
  return (
    <>
      <section>
        <h3 className="font-display text-lg font-semibold text-foreground">
          {t.lesson.termsTitle}
        </h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {lesson.terms.map(([term, definition]) => (
            <div key={term} className="rounded-xl border border-border bg-background p-4">
              <dt className="font-display text-sm font-semibold text-primary">{term}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{definition}</dd>
            </div>
          ))}
        </dl>
      </section>
      {templates.length > 0 && (
        <section>
          <h3 className="font-display text-lg font-semibold text-foreground">
            {t.lesson.sections.templates}
          </h3>
          <div className="mt-3 space-y-3">
            {templates.map((template) => (
              <div
                key={template.name}
                className="rounded-xl border border-border bg-background p-4"
              >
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
      {blocks.length > 0 && (
        <section className="space-y-6">
          <h3 className="font-display text-lg font-semibold text-foreground">
            {t.lesson.flow.more}
          </h3>
          <Blocks blocks={blocks} />
        </section>
      )}
    </>
  );
}

function CheckStage({
  lesson,
  marks,
  locked,
  onToggle,
}: {
  lesson: Lesson;
  marks: string[];
  // A finished lesson shows every line ticked.
  locked: boolean;
  onToggle: (id: string, done: boolean) => void;
}) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const items = lesson.checklist ?? [];
  const left = locked ? 0 : items.filter((_, i) => !marks.includes(checkId(i))).length;
  return (
    <>
      <p className="text-sm text-muted-foreground sm:text-base">{f.checkHint}</p>
      <ul className="space-y-2">
        {items.map((item, i) => {
          const id = checkId(i);
          const checked = locked || marks.includes(id);
          return (
            <li key={id}>
              <label
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors duration-150 sm:text-base",
                  checked
                    ? "border-success/40 bg-success/5"
                    : "border-border hover:bg-secondary/50",
                )}
              >
                <Checkbox
                  checked={checked}
                  disabled={locked}
                  onCheckedChange={(value) => onToggle(id, value === true)}
                  className="mt-0.5 size-5"
                />
                <span className="min-w-0 text-foreground">{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {left > 0 && <p className="text-sm font-medium text-muted-foreground">{f.checkLeft(left)}</p>}
      {lesson.mistakes && lesson.mistakes.length > 0 && (
        <section className="rounded-xl border border-destructive/30 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
            <TriangleAlert className="size-5 text-destructive" />
            {t.lesson.mistakesTitle}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {lesson.mistakes.map((mistake) => (
              <li key={mistake} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive" />
                {mistake}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export function LessonPlayer({
  lesson,
  flow,
  step,
  extra,
}: {
  lesson: FlowLesson;
  flow: Stage[];
  step: string | undefined;
  // Shown at the end of the breadcrumb row, e.g. the lesson language switch.
  extra?: ReactNode;
}) {
  const { t, lms, content } = useI18n();
  const f = t.lesson.flow;
  const navigate = useNavigate();
  const { state, hydrated, toggleCompleted, recordQuiz, setStep } = useProgress();
  const work = useAnswers(lesson.id);
  const studio = content.studio[lesson.id];
  const checks = content.checks[lesson.id];
  const top = useRef<HTMLDivElement>(null);
  // On a wide screen the list of stages can be put away to leave the text alone.
  const [railHidden, setRailHidden] = useState(false);

  const progress = flowProgress(lesson, flow, state);
  const index = Math.max(
    0,
    flow.findIndex((item) => item.id === step),
  );
  const stage = flow[index];
  const stageId = stage?.id;
  const resumeId = progress.next?.id;
  const firstId = flow[0]?.id;

  // A lesson opened without a stage continues from the first one still to take.
  const resumed = useRef(false);
  useEffect(() => {
    if (!hydrated || resumed.current) return;
    resumed.current = true;
    if (!step && resumeId && resumeId !== firstId) {
      void navigate({
        to: "/lesson/$lessonId",
        params: { lessonId: lesson.id },
        search: { step: resumeId },
        replace: true,
        resetScroll: false,
      });
    }
  }, [hydrated, step, resumeId, firstId, lesson.id, navigate]);

  // A new stage starts from its top.
  const shown = useRef(stageId);
  useEffect(() => {
    if (shown.current === stageId) return;
    shown.current = stageId;
    top.current?.scrollIntoView({ block: "start" });
  }, [stageId]);

  if (!stage) return null;

  const mod = content.modules.find((item) => item.id === lesson.moduleId);
  const lessons = content.allLessons;
  const nextLesson = lessons[lessons.findIndex((item) => item.id === lesson.id) + 1];
  const lessonDone = Boolean(state.completed[lesson.id]);
  const marks = state.steps[lesson.id] ?? [];
  const done = progress.done[index] ?? false;
  const previous = flow[index - 1];
  const following = flow[index + 1];
  const manual = stage.kind === "intro" || stage.kind === "step" || stage.kind === "tools";
  const record = state.quiz[lesson.id];
  const passMark = quizPassMark(lesson.quiz.length);

  const label = (item: Stage): { kicker: string; title: string } => {
    switch (item.kind) {
      case "intro":
        return { kicker: f.kinds.intro, title: f.introTitle };
      case "step":
        return { kicker: f.step(item.num), title: item.title };
      case "tools":
        return { kicker: f.kinds.tools, title: f.toolsTitle };
      case "check":
        return { kicker: f.kinds.check, title: t.lesson.checklistTitle };
      case "quiz":
        return { kicker: f.kinds.quiz, title: t.lesson.quizTitle };
      case "finish":
        return { kicker: f.kinds.finish, title: f.finishTitle };
    }
  };
  const current = label(stage);
  const go = (id: string) =>
    void navigate({
      to: "/lesson/$lessonId",
      params: { lessonId: lesson.id },
      search: { step: id },
      resetScroll: false,
    });

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {mod && (
          <>
            <Link
              to="/module/$moduleId"
              params={{ moduleId: mod.id }}
              className="underline-offset-4 hover:text-primary hover:underline"
            >
              {mod.code} · {mod.title}
            </Link>
            <span>/</span>
          </>
        )}
        <span>{t.lesson.number(lesson.num)}</span>
        {extra}
      </div>

      <header className="relative mt-4 overflow-hidden py-2 text-foreground sm:py-4">
        <img
          key={stage.kind}
          src={guides[stage.kind]}
          alt=""
          className="deck-slide pointer-events-none absolute bottom-0 right-2 hidden h-[94%] w-auto select-none md:block"
        />
        <div className="relative flex flex-wrap items-center gap-x-6 gap-y-4 md:pr-52">
          <svg
            viewBox="0 0 88 88"
            className="size-24 shrink-0"
            role="img"
            aria-label={f.stagesLabel}
          >
            <circle
              cx="44"
              cy="44"
              r="36"
              fill="none"
              className="stroke-secondary"
              strokeWidth="8"
            />
            <circle
              cx="44"
              cy="44"
              r="36"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={RING.toFixed(1)}
              strokeDashoffset={(RING * (1 - progress.count / progress.total)).toFixed(1)}
              transform="rotate(-90 44 44)"
              className="text-primary transition-[stroke-dashoffset] duration-500 ease-out"
            />
            <text
              x="44"
              y="50"
              textAnchor="middle"
              className="fill-foreground font-display text-[18px] font-extrabold"
            >
              {Math.round((progress.count / progress.total) * 100)}%
            </text>
          </svg>
          <div className="min-w-0 flex-1 basis-72">
            <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {t.lesson.number(lesson.num)}
              <span className="flex items-center gap-1.5 normal-case tracking-normal">
                <Clock className="size-4" /> {t.lesson.hours(lesson.hours)}
              </span>
            </p>
            <h1 className="mt-1 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              {f.progress(progress.count, progress.total)}
            </p>
          </div>
        </div>
      </header>
      <LessonStatusBar lessonId={lesson.id} />

      <div className="mt-5 hidden lg:block">
        <Button variant="ghost" size="sm" onClick={() => setRailHidden(!railHidden)}>
          {railHidden ? <PanelLeftOpen /> : <PanelLeftClose />}
          {railHidden ? f.showStages : f.hideStages}
        </Button>
      </div>
      <div
        ref={top}
        className={cn(
          "mt-6 grid scroll-mt-20 gap-5 lg:mt-2",
          !railHidden && "lg:grid-cols-[17rem_minmax(0,1fr)]",
        )}
      >
        <nav
          aria-label={f.stagesLabel}
          className={cn("min-w-0 lg:sticky lg:top-24 lg:self-start", railHidden && "lg:hidden")}
        >
          <ol className="flex gap-1.5 overflow-x-auto pb-1 lg:relative lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 lg:before:absolute lg:before:inset-y-5 lg:before:left-[1.45rem] lg:before:w-0.5 lg:before:bg-border">
            {flow.map((item, i) => {
              const text = label(item);
              const active = i === index;
              return (
                <li key={item.id} className="shrink-0 lg:shrink">
                  <StageLink
                    lessonId={lesson.id}
                    step={item.id}
                    aria-current={active ? "step" : undefined}
                    title={`${text.kicker}. ${text.title}`}
                    className={cn(
                      "press relative flex items-center gap-3 rounded-xl p-2 transition-colors duration-150 lg:p-2.5",
                      active ? "bg-secondary" : "hover:bg-secondary/60",
                    )}
                  >
                    <Mark done={progress.done[i] ?? false} current={active} index={i} />
                    <span className="hidden min-w-0 lg:block">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-primary">
                        {text.kicker}
                      </span>
                      <span className="block text-sm font-medium leading-snug text-foreground">
                        {text.title}
                      </span>
                      {"blocks" in item && item.blocks.length > 0 && (
                        <span className="block text-xs text-muted-foreground">
                          {f.readTime(
                            readMinutes(
                              item.blocks.reduce((sum, block) => sum + blockWords(block), 0),
                            ),
                          )}
                        </span>
                      )}
                    </span>
                  </StageLink>
                </li>
              );
            })}
          </ol>
        </nav>

        <article className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              {current.kicker}
              <span className="ml-2 font-medium normal-case tracking-normal text-muted-foreground">
                {f.position(index + 1, flow.length)}
              </span>
            </p>
            {done && stage.kind !== "finish" && (
              <p className="flex items-center gap-1.5 text-sm font-medium text-success">
                <CheckCircle2 className="size-4" />
                {f.stageDone}
              </p>
            )}
          </div>
          <h2 className="mt-1.5 text-balance font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {current.title}
          </h2>

          <div key={stage.id} className="deck-rise mt-4 flex items-start gap-3">
            <img
              src={guides[stage.kind]}
              alt=""
              className="size-12 shrink-0 rounded-full bg-secondary object-cover object-top"
            />
            <p className="rounded-2xl rounded-tl-sm bg-secondary px-4 py-2.5 text-sm text-secondary-foreground sm:text-base">
              {f.tips[stage.kind]}
            </p>
          </div>

          <div className="mt-6 space-y-6">
            {stage.kind === "intro" && (
              <IntroStage key={stage.id} lesson={lesson} blocks={stage.blocks} open={done} />
            )}
            {stage.kind === "step" && (
              <StepBody
                key={stage.id}
                stage={stage}
                studio={studio?.[stage.num - 1]}
                check={checks?.[stage.num - 1]}
                work={work}
                open={done}
              />
            )}
            {stage.kind === "tools" && <ToolsStage lesson={lesson} blocks={stage.blocks} />}
            {stage.kind === "check" && (
              <CheckStage
                lesson={lesson}
                marks={marks}
                locked={lessonDone}
                onToggle={(id, value) => setStep(lesson.id, id, value)}
              />
            )}
            {stage.kind === "quiz" && (
              <>
                <p
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm sm:text-base",
                    quizPassed(record)
                      ? "bg-success/10 font-medium text-success"
                      : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {record && quizPassed(record)
                    ? f.quizPassed(record.best, record.total)
                    : `${record ? `${f.quizRetry(record.best, passMark)} ` : ""}${f.quizNeed(passMark, lesson.quiz.length)}`}
                </p>
                <LessonQuiz lessonId={lesson.id} items={lesson.quiz} onScore={recordQuiz} />
              </>
            )}
            {stage.kind === "finish" && (
              <>
                {lessonDone ? (
                  <p className="flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 font-medium text-success">
                    <CheckCircle2 className="size-5 shrink-0" />
                    {f.finished}
                  </p>
                ) : (
                  <section className="rounded-xl border border-border bg-background p-4 sm:p-5">
                    <p className="font-medium text-foreground">
                      {progress.ready ? f.ready : f.notReady}
                    </p>
                    {!progress.ready && (
                      <>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {f.left}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {flow.slice(0, -1).map((item, i) => {
                            if (progress.done[i]) return null;
                            const text = label(item);
                            return (
                              <li key={item.id}>
                                <StageLink
                                  lessonId={lesson.id}
                                  step={item.id}
                                  className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-secondary/60"
                                >
                                  <Mark done={false} current={false} index={i} />
                                  <span className="min-w-0 text-sm">
                                    <span className="font-semibold text-primary">
                                      {text.kicker}.
                                    </span>{" "}
                                    <span className="text-foreground">{text.title}</span>
                                  </span>
                                </StageLink>
                              </li>
                            );
                          })}
                        </ul>
                      </>
                    )}
                  </section>
                )}

                <p className="rounded-xl border border-primary/25 bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                  <span className="font-semibold text-primary">{t.lesson.practiceResult}</span>{" "}
                  {lesson.practice.deliverable}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {lessonDone ? (
                    <Button variant="outline" onClick={() => toggleCompleted(lesson.id)}>
                      {f.reopen}
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      disabled={!hydrated || !progress.ready}
                      onClick={() => toggleCompleted(lesson.id)}
                    >
                      <CheckCircle2 />
                      {f.finish}
                    </Button>
                  )}
                  {nextLesson ? (
                    <Button asChild variant={lessonDone ? "default" : "outline"} size="lg">
                      <Link to="/lesson/$lessonId" params={{ lessonId: nextLesson.id }}>
                        {f.nextLesson}: {t.lesson.number(nextLesson.num)}
                        <ArrowRight />
                      </Link>
                    </Button>
                  ) : (
                    mod && (
                      <Button asChild variant="outline" size="lg">
                        <Link to="/module/$moduleId" params={{ moduleId: mod.id }}>
                          {f.toModule}
                        </Link>
                      </Button>
                    )
                  )}
                </div>

                {studio && <WorkSummary steps={studio} answers={work.answers} />}

                <AssignmentCallout lessonId={lesson.id} />

                <section>
                  <h3 className="mb-3 font-display text-lg font-semibold text-foreground">
                    {lms.lesson.discussion}
                  </h3>
                  <LessonCommunity lessonId={lesson.id} />
                </section>
              </>
            )}
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            {previous ? (
              <Button asChild variant="ghost">
                <StageLink lessonId={lesson.id} step={previous.id}>
                  <ArrowLeft />
                  {f.back}
                </StageLink>
              </Button>
            ) : (
              <span />
            )}
            {following && (
              <div className="flex flex-wrap items-center justify-end gap-2">
                {manual && done && !lessonDone && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(lesson.id, stage.id, false)}
                  >
                    {f.undo}
                  </Button>
                )}
                {manual && !done ? (
                  <Button
                    size="lg"
                    onClick={() => {
                      setStep(lesson.id, stage.id, true);
                      go(following.id);
                    }}
                  >
                    {f.done}
                    <ArrowRight />
                  </Button>
                ) : (
                  <Button asChild size="lg">
                    <StageLink lessonId={lesson.id} step={following.id}>
                      {f.next}
                      <ArrowRight />
                    </StageLink>
                  </Button>
                )}
              </div>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
}
