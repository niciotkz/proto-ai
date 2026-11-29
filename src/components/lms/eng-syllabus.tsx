// A Proto AI Engineering discipline as an LMS course: the week-by-week plan with lectures,
// practical classes, self-study and checkpoints, the reading list and the project topics. The
// text comes from the discipline page's loader in the reader's language (lib/eng-pages.ts).
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarRange,
  Check,
  ExternalLink,
  FileText,
  Flag,
  GraduationCap,
  Hammer,
  Landmark,
  Library,
  NotebookPen,
  Presentation,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import type { EngCourseText } from "@/content/eng-courses";
import { engLessonPlans, type EngLessonPlan } from "@/content/eng-lessons";
import {
  engMaterials,
  engProjectBasis,
  engTrackMaterials,
  type EngMaterial,
  type EngMaterialKind,
  type EngMaterialPage,
} from "@/content/eng-materials";
import {
  CREDIT_HOURS,
  engDomains,
  engTracks,
  type EngDisciplinePlan,
} from "@/content/engineering-plan";
import { lessonState } from "@/lib/eng-lessons";
import { checkpointsAfter, isLectureCourse, topicWeeks, totalWeeks } from "@/lib/eng-syllabus";
import { electiveTrack } from "@/lib/engineering";
import { coreMark, engLessonId } from "@/lib/engineering-marks";
import { cn } from "@/lib/utils";
import { defaultInstitution } from "@/lms/campus";

import { CheckRow, sectionClass, useEngineering } from "./engineering-ui";

// ── The plan by weeks ───────────────────────────────────────────────────────────────────────

export function SyllabusPlan({
  plan,
  syllabus,
}: {
  plan: EngDisciplinePlan;
  syllabus: EngCourseText;
}) {
  const { e, text, steps, setStep, hydrated } = useEngineering();
  const s = e.syllabus;
  const core = text.disciplines[plan.id]?.core ?? [];
  const lessonId = engLessonId(plan.id);
  const marks = new Set(steps[lessonId] ?? []);
  const lectures = isLectureCourse(plan);
  // A course whose lessons follow the plan opens the lesson of each week from here.
  const byWeek = new Map<number, EngLessonPlan>();
  for (const lesson of engLessonPlans[plan.id] ?? []) {
    if (lesson.week) byWeek.set(lesson.week, lesson);
  }
  const labels = lectures
    ? { lecture: s.lecture, practice: s.practice }
    : { lecture: s.work, practice: s.result };

  return (
    <section aria-labelledby="eng-plan" className="space-y-5">
      <div>
        <h2 id="eng-plan" className={sectionClass()}>
          <CalendarRange className="size-5 shrink-0 text-primary" />
          {s.planTitle}
        </h2>
        <p className="mt-1 max-w-[70ch] text-pretty text-sm text-muted-foreground">
          {lectures ? s.planLead : s.studioLead}
        </p>
      </div>

      <Grading plan={plan} />

      <ol className="space-y-4">
        {syllabus.modules.map((module, m) => {
          const mark = coreMark(m);
          return (
            <li
              key={m}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="border-b border-border bg-secondary/40 px-1 py-1">
                <CheckRow
                  checked={marks.has(mark)}
                  onToggle={(next) => setStep(lessonId, mark, next)}
                  hint={marks.has(mark) ? (lectures ? s.moduleDone : s.stageDone) : undefined}
                >
                  <span className="font-semibold">
                    <span className="text-primary">
                      {lectures ? s.module(m + 1) : s.stage(m + 1)}
                    </span>
                    {core[m] && <span> · {core[m]}</span>}
                  </span>
                </CheckRow>
              </div>
              <ol className="divide-y divide-border">
                {module.weeks.map((week, w) => {
                  const index = m * module.weeks.length + w;
                  const { from, to } = topicWeeks(plan, index);
                  const lesson = byWeek.get(index + 1);
                  const done = Boolean(
                    lesson && hydrated && lessonState(steps, plan.id, lesson).done,
                  );
                  return (
                    <li key={w}>
                      <div className="grid gap-1.5 px-4 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                        <span className="pt-0.5 text-xs font-semibold uppercase tracking-wider text-primary tabular-nums">
                          {s.week(from, to)}
                        </span>
                        <div className="min-w-0 space-y-1.5">
                          <Line icon={Presentation} label={labels.lecture}>
                            {lesson ? (
                              <Link
                                to="/engineering/$disciplineId/$lessonId"
                                params={{ disciplineId: plan.id, lessonId: lesson.id }}
                                className="font-medium text-foreground underline decoration-primary/30 underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary"
                              >
                                {week.lecture}
                              </Link>
                            ) : (
                              <span className="font-medium text-foreground">{week.lecture}</span>
                            )}
                          </Line>
                          <Line icon={Hammer} srLabel={labels.practice}>
                            <span className="text-muted-foreground">{week.practice}</span>
                          </Line>
                          {lesson && (
                            <Link
                              to="/engineering/$disciplineId/$lessonId"
                              params={{ disciplineId: plan.id, lessonId: lesson.id }}
                              className={cn(
                                "press inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors duration-150",
                                done
                                  ? "bg-success/15 text-success hover:bg-success/25"
                                  : "bg-primary/10 text-primary hover:bg-primary/15",
                              )}
                            >
                              {done ? (
                                <Check className="size-3.5" strokeWidth={3} />
                              ) : (
                                <ArrowRight className="size-3.5" />
                              )}
                              {s.openLesson} · {e.course.minutes(lesson.minutes)}
                            </Link>
                          )}
                        </div>
                      </div>
                      {checkpointsAfter(plan, index).map((point) => (
                        <p
                          key={`${point.kind}-${point.semester ?? 0}`}
                          className="flex items-center gap-2 bg-primary/[0.06] px-4 py-2 text-sm font-semibold text-primary"
                        >
                          <Flag className="size-4 shrink-0" />
                          {point.kind === "exam" ? s.exam : s.rk(point.kind === "rk1" ? 1 : 2)}
                          {point.semester !== null && (
                            <span className="font-normal text-primary/80">
                              · {s.semester(point.semester)}
                            </span>
                          )}
                        </p>
                      ))}
                    </li>
                  );
                })}
              </ol>
              <p className="flex items-start gap-2.5 border-t border-border bg-secondary/20 px-4 py-3 text-sm">
                <NotebookPen className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="text-pretty">
                  <span className="font-semibold text-foreground">{s.sro}: </span>
                  <span className="text-foreground">{module.sro}</span>
                </span>
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// The practice text names its own kind ("Лабораторная: …", "Сдать: …"), so it gets its label
// for screen readers only.
function Line({
  icon: Icon,
  label,
  srLabel,
  children,
}: {
  icon: LucideIcon;
  label?: string;
  srLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <p className="flex items-start gap-2 text-pretty text-[0.95rem] leading-6">
      <Icon className="mt-1 size-4 shrink-0 text-primary/70" aria-hidden />
      <span>
        {label && (
          <span className="mr-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
        )}
        {srLabel && <span className="sr-only">{srLabel}: </span>}
        {children}
      </span>
    </p>
  );
}

function Grading({ plan }: { plan: EngDisciplinePlan }) {
  const { e } = useEngineering();
  const s = e.syllabus;
  const admission = Math.round(defaultInstitution.admissionWeight * 100);
  return (
    <div className="grid gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:grid-cols-[12rem_minmax(0,1fr)]">
      <div className="space-y-1 text-sm">
        <p className="font-semibold text-foreground">{s.weeksTotal(totalWeeks(plan))}</p>
        <p className="text-muted-foreground">
          {e.years.credits(plan.credits)} · {e.discipline.hours(plan.credits * CREDIT_HOURS)}
        </p>
      </div>
      <div className="text-sm">
        {isLectureCourse(plan) ? (
          <>
            <p className="font-semibold text-foreground">{s.grading(admission, 100 - admission)}</p>
            <p className="mt-1 text-pretty text-muted-foreground">
              {s.gradingNote(defaultInstitution.admissionMin, defaultInstitution.examMin)}
            </p>
          </>
        ) : (
          <p className="text-pretty font-semibold text-foreground">
            {plan.kind === "practice"
              ? s.gradingPractice
              : plan.kind === "studio"
                ? s.gradingStudio
                : s.gradingDiploma}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Materials ───────────────────────────────────────────────────────────────────────────────

const kindIcon: Readonly<Record<EngMaterialKind, LucideIcon>> = {
  book: BookOpen,
  course: GraduationCap,
  docs: FileText,
  paper: FileText,
  portal: Library,
  law: Landmark,
};

const pageRoute = {
  course: "/course",
  templates: "/templates",
  opportunities: "/opportunities",
} as const satisfies Record<EngMaterialPage, string>;

export function SyllabusMaterials({ plan }: { plan: EngDisciplinePlan }) {
  const { e, text, profile } = useEngineering();
  const s = e.syllabus;
  const list = engMaterials[plan.id] ?? [];
  const track = plan.elective ? electiveTrack(plan.elective, profile) : null;
  const groups = [
    { key: "books", title: s.books, items: list.filter((item) => item.kind === "book") },
    {
      key: "online",
      title: s.online,
      items: list.filter((item) => item.kind !== "book" && item.kind !== "law"),
    },
    { key: "laws", title: s.laws, items: list.filter((item) => item.kind === "law") },
  ].filter((group) => group.items.length > 0);

  return (
    <section aria-labelledby="eng-materials" className="space-y-5">
      <div>
        <h2 id="eng-materials" className={sectionClass()}>
          <Library className="size-5 shrink-0 text-primary" />
          {s.materialsTitle}
        </h2>
        <p className="mt-1 max-w-[70ch] text-pretty text-sm text-muted-foreground">
          {s.materialsLead}
        </p>
      </div>
      {track && (
        <MaterialGroup
          title={`${s.trackMaterials} · ${text.tracks[track].name}`}
          items={engTrackMaterials[track]}
          accent
        />
      )}
      {groups.map((group) => (
        <MaterialGroup key={group.key} title={group.title} items={group.items} />
      ))}
    </section>
  );
}

function MaterialGroup({
  title,
  items,
  accent,
}: {
  title: string;
  items: readonly EngMaterial[];
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-2 shadow-[var(--shadow-card)]",
        accent ? "border-primary/30 bg-primary/[0.03]" : "border-border bg-card",
      )}
    >
      <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <ul className="mt-1">
        {items.map((item) => (
          <li key={`${item.title}-${item.url ?? item.by ?? ""}`}>
            <MaterialRow item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MaterialRow({ item }: { item: EngMaterial }) {
  const { e } = useEngineering();
  const Icon = kindIcon[item.kind];
  const title = item.page ? e.syllabus.pages[item.page] : item.title;
  const meta = [item.by, item.year].filter(Boolean).join(", ");
  const body = (
    <>
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-pretty font-medium leading-6 text-foreground group-hover:text-primary">
          {title}
        </span>
        {meta && <span className="block text-xs text-muted-foreground">{meta}</span>}
      </span>
    </>
  );
  const row =
    "group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/60";
  if (item.page) {
    return (
      <Link to={pageRoute[item.page]} className={row}>
        {body}
        <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
      </Link>
    );
  }
  if (item.url) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className={row}>
        {body}
        <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
      </a>
    );
  }
  return <div className={cn(row, "hover:bg-transparent")}>{body}</div>;
}

// ── Project topics ──────────────────────────────────────────────────────────────────────────

export function SyllabusProjects({
  plan,
  syllabus,
}: {
  plan: EngDisciplinePlan;
  syllabus: EngCourseText;
}) {
  const { e, text, profile, hydrated } = useEngineering();
  const s = e.syllabus;
  const byTrack = (engProjectBasis[plan.id] ?? "track") === "track";
  const keys: readonly string[] = byTrack ? engTracks : engDomains;
  const mine = (byTrack ? [profile.track, profile.minor] : [profile.domain]).filter(
    (key): key is NonNullable<typeof key> => Boolean(key),
  ) as string[];
  const ordered = [...mine, ...keys.filter((key) => !mine.includes(key))];
  const nameOf = (key: string) =>
    byTrack
      ? text.tracks[key as (typeof engTracks)[number]].name
      : text.domains[key as (typeof engDomains)[number]].name;
  const badgeOf = (key: string) =>
    !byTrack
      ? key === profile.domain
        ? s.yourDomain
        : null
      : key === profile.track
        ? s.yours
        : key === profile.minor
          ? s.minor
          : null;

  return (
    <section aria-labelledby="eng-projects" className="space-y-4">
      <div>
        <h2 id="eng-projects" className={sectionClass()}>
          <Sparkles className="size-5 shrink-0 text-primary" />
          {s.projectsTitle}
        </h2>
        <p className="mt-1 max-w-[70ch] text-pretty text-sm text-muted-foreground">
          {byTrack ? s.projectsByTrack : s.projectsByDomain}
        </p>
      </div>
      {hydrated && mine.length === 0 && (
        <Link
          to="/engineering/project"
          className="press flex items-center justify-between gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] px-4 py-3 text-sm font-medium text-primary hover:bg-primary/[0.08]"
        >
          {s.pickProject}
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      )}
      <ol className="grid gap-3 sm:grid-cols-2">
        {ordered.map((key) => {
          const badge = badgeOf(key);
          return (
            <li
              key={key}
              className={cn(
                "rounded-2xl border p-4 shadow-[var(--shadow-card)]",
                badge ? "border-primary/40 bg-primary/[0.04]" : "border-border bg-card",
              )}
            >
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {nameOf(key)}
                {badge && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] normal-case tracking-normal text-primary-foreground">
                    {badge}
                  </span>
                )}
              </p>
              <p className="mt-1.5 text-pretty font-medium leading-6 text-foreground">
                {syllabus.projects[key]}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
