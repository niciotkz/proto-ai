// Proto AI Engineering as a learning path: the lessons of a discipline (its course page), the
// student's four-year route and the "continue" card on the dashboard.
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  GraduationCap,
  Route as RouteIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { ProgressBar } from "@/components/lms/campus-ui";
import type { EngLessonPlan } from "@/content/eng-lessons";
import { engPlan, engYears, type EngDisciplinePlan } from "@/content/engineering-plan";
import {
  courseProgress,
  hasLessons,
  lessonState,
  lessonsFor,
  loadLessonTexts,
  nextLessonInProgram,
  otherTrackLessons,
} from "@/lib/eng-lessons";
import { SEMESTER_WEEKS } from "@/lib/eng-syllabus";
import { electiveTrack, profileTracks, projectItems } from "@/lib/engineering";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { StrandDot, sectionClass, useEngineering } from "./engineering-ui";

// The title of the next lesson for the route and the dashboard card. Which lesson is next is
// known only in the browser (a guest's progress lives there), so the text of the reader's
// language is loaded after the page shows.
function useLessonTitle(disciplineId: string | undefined, lessonId: string | undefined) {
  const { contentLocale } = useI18n();
  const key = disciplineId && lessonId ? `${contentLocale}/${disciplineId}/${lessonId}` : null;
  const [title, setTitle] = useState<{ key: string; value: string } | null>(null);
  useEffect(() => {
    if (!key || !disciplineId || !lessonId) return;
    let live = true;
    loadLessonTexts(contentLocale, disciplineId).then(
      (texts) => {
        const value = texts?.[lessonId]?.title;
        if (live && value) setTitle({ key, value });
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, [contentLocale, disciplineId, lessonId, key]);
  return title && title.key === key ? title.value : null;
}

// ── The lessons of one discipline ───────────────────────────────────────────────────────────

function LessonRow({
  disciplineId,
  lesson,
  title,
  number,
}: {
  disciplineId: string;
  lesson: EngLessonPlan;
  title: string;
  number?: number;
}) {
  const { e, steps, hydrated } = useEngineering();
  const state = lessonState(steps, disciplineId, lesson);
  return (
    <li>
      <Link
        to="/engineering/$disciplineId/$lessonId"
        params={{ disciplineId, lessonId: lesson.id }}
        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/60"
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums",
            hydrated && state.done
              ? "border-success bg-success text-white"
              : "border-border text-muted-foreground",
          )}
        >
          {hydrated && state.done ? (
            <Check className="size-3.5" strokeWidth={3} />
          ) : (
            (number ?? "·")
          )}
        </span>
        <span className="min-w-0 flex-1 text-pretty font-medium leading-snug text-foreground group-hover:text-primary">
          {title}
        </span>
        {hydrated && state.quiz && !state.done && (
          <span className="hidden shrink-0 rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success sm:inline">
            {e.course.quizPassed}
          </span>
        )}
        <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
          <Clock className="size-3.5" />
          {e.course.minutes(lesson.minutes)}
        </span>
      </Link>
    </li>
  );
}

// The course page passes the titles in the reader's language from its route loader.
export function CourseLessons({
  disciplineId,
  titles,
}: {
  disciplineId: string;
  titles: Readonly<Record<string, string>>;
}) {
  const { e, text, steps, profile, hydrated } = useEngineering();
  const titleOf = (lesson: EngLessonPlan) => titles[lesson.id] ?? lesson.id;
  const list = lessonsFor(disciplineId, profile);
  const progress = courseProgress(disciplineId, profile, steps);
  const d = text.disciplines[disciplineId];
  const numberOf = (lesson: EngLessonPlan) => list.findIndex((item) => item.id === lesson.id) + 1;
  const core = list.filter((lesson) => lesson.kind === "core");
  const tracks = list.filter((lesson) => lesson.kind === "track");
  const project = list.filter((lesson) => lesson.kind === "project");
  const others = otherTrackLessons(disciplineId, profile);
  const next = progress.next;
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");

  return (
    <section
      aria-labelledby="eng-lessons"
      className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 id="eng-lessons" className={sectionClass()}>
            <GraduationCap className="size-5 shrink-0 text-primary" />
            {e.course.lessons}
          </h2>
          <p className="mt-1 max-w-[60ch] text-pretty text-sm text-muted-foreground">
            {list[0]?.language ? e.course.lessonsLeadLanguage : e.course.lessonsLead}
          </p>
        </div>
        {next && (
          <Link
            to="/engineering/$disciplineId/$lessonId"
            params={{ disciplineId, lessonId: next.id }}
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {progress.started ? e.course.continue : e.course.start}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <div className={cn("mt-4 flex items-center gap-3", reveal)}>
        <ProgressBar
          value={progress.total ? progress.done / progress.total : 0}
          className="flex-1"
        />
        <span className="text-xs tabular-nums text-muted-foreground">
          {e.route.lessonsDone(progress.done, progress.total)}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {(d?.core ?? []).map((topic, i) => {
          const lessons = core.filter((lesson) => lesson.topic === i);
          if (lessons.length === 0) return null;
          return (
            <div key={topic}>
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {e.course.topic(i + 1)} · {topic}
              </p>
              <ol className="mt-1">
                {lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    disciplineId={disciplineId}
                    lesson={lesson}
                    title={titleOf(lesson)}
                    number={numberOf(lesson)}
                  />
                ))}
              </ol>
            </div>
          );
        })}
        {tracks.length > 0 && (
          <div>
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-primary">
              {e.course.forDirection}
            </p>
            <ol className="mt-1">
              {tracks.map((lesson) => (
                <LessonRow
                  key={lesson.id}
                  disciplineId={disciplineId}
                  lesson={lesson}
                  title={titleOf(lesson)}
                  number={numberOf(lesson)}
                />
              ))}
            </ol>
          </div>
        )}
        {project.length > 0 && (
          <div>
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {e.course.project}
            </p>
            <ol className="mt-1">
              {project.map((lesson) => (
                <LessonRow
                  key={lesson.id}
                  disciplineId={disciplineId}
                  lesson={lesson}
                  title={titleOf(lesson)}
                  number={numberOf(lesson)}
                />
              ))}
            </ol>
          </div>
        )}
        {others.length > 0 && (
          <details className="group rounded-2xl bg-secondary/40 px-1 py-2">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 text-sm font-semibold text-foreground">
              {e.course.otherDirections}
              <ChevronDown className="size-4 transition-transform duration-150 group-open:rotate-180" />
            </summary>
            <ol className="mt-2">
              {others.map((lesson) => (
                <li key={lesson.id} className="px-3 pt-1 text-xs text-muted-foreground">
                  {lesson.track ? text.tracks[lesson.track].name : ""}
                  <ol>
                    <LessonRow
                      disciplineId={disciplineId}
                      lesson={lesson}
                      title={titleOf(lesson)}
                    />
                  </ol>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>
    </section>
  );
}

// ── The four-year route ─────────────────────────────────────────────────────────────────────

function RouteCard({ plan }: { plan: EngDisciplinePlan }) {
  const { e, text, steps, profile, hydrated, progressOf } = useEngineering();
  const d = text.disciplines[plan.id];
  const track = plan.elective ? electiveTrack(plan.elective, profile) : null;
  const electiveTitle =
    plan.elective && track ? text.tracks[track].electives[plan.elective - 1]?.title : null;
  const lessons = hasLessons(plan.id) ? courseProgress(plan.id, profile, steps) : null;
  const personal = projectItems(plan, text, profile).length;
  const progress = progressOf(plan);
  return (
    <Link
      to="/engineering/$disciplineId"
      params={{ disciplineId: plan.id }}
      className={cn(
        "group block rounded-xl border px-3 py-2.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40",
        lessons ? "border-primary/30 bg-primary/[0.03]" : "border-border bg-card",
      )}
    >
      <span className="flex items-start gap-2">
        <StrandDot strand={plan.strand} className="mt-1.5" />
        <span className="min-w-0 flex-1">
          <span className="block text-pretty text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
            {electiveTitle ?? d?.title}
          </span>
          {electiveTitle && (
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {d?.short} · {e.route.elective}
            </span>
          )}
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span>{e.years.credits(plan.credits / plan.semesters.length)}</span>
            {lessons ? (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                {e.route.lessons(lessons.total)}
              </span>
            ) : (
              <span className="rounded-full border border-border px-2 py-0.5">
                {e.syllabus.badge} · {e.syllabus.weeksTotal(SEMESTER_WEEKS)}
              </span>
            )}
            {personal > 0 && <span className="text-primary">+{personal}</span>}
          </span>
        </span>
        <span
          className={cn(
            "shrink-0 text-xs tabular-nums transition-opacity duration-150",
            hydrated ? "opacity-100" : "opacity-0",
            progress.layer ? "font-semibold text-success" : "text-muted-foreground",
          )}
        >
          {lessons ? `${lessons.done}/${lessons.total}` : `${progress.done}/${progress.total}`}
        </span>
      </span>
    </Link>
  );
}

export function RouteView() {
  const { e, text, steps, profile, hydrated } = useEngineering();
  const next = hydrated ? nextLessonInProgram(profile, steps) : null;
  const nextTitle = useLessonTitle(next?.disciplineId, next?.lesson.id);
  const directions = profileTracks(profile).map((track) => text.tracks[track].name);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.dash.direction}
          </p>
          <p className="mt-1 font-display text-lg font-bold text-foreground">
            {directions.join(" + ")}
            {profile.domain && (
              <span className="font-normal text-muted-foreground">
                {" "}
                · {text.domains[profile.domain].name}
              </span>
            )}
          </p>
        </div>
        {next && nextTitle && (
          <Link
            to="/engineering/$disciplineId/$lessonId"
            params={{ disciplineId: next.disciplineId, lessonId: next.lesson.id }}
            className="press inline-flex max-w-full items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <span className="truncate">
              {e.route.next}: {text.disciplines[next.disciplineId]?.short} · {nextTitle}
            </span>
            <ArrowRight className="size-4 shrink-0" />
          </Link>
        )}
      </div>

      {engYears.map(({ year, semesters, trl }) => {
        const yearText = text.years[year - 1];
        return (
          <section key={year} aria-labelledby={`route-year-${year}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id={`route-year-${year}`}
                className="font-display text-xl font-bold text-foreground"
              >
                {e.years.tab(year)} · {yearText?.level}
                <span className="ml-2 text-sm font-semibold text-muted-foreground">
                  {e.years.trl(trl)}
                </span>
              </h3>
              <p className="text-sm text-muted-foreground">
                {e.years.gate}:{" "}
                <span className="font-medium text-foreground">{yearText?.gate}</span>
              </p>
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {semesters.map((semester) => (
                <div key={semester} className="rounded-2xl bg-secondary/30 p-3">
                  <p className="px-1 pb-2 text-sm font-semibold text-foreground">
                    {e.years.semester(semester)}
                  </p>
                  <div className="space-y-2">
                    {engPlan
                      .filter((plan) => plan.semesters.includes(semester))
                      .map((plan) => (
                        <RouteCard key={plan.id} plan={plan} />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

// ── The dashboard card ──────────────────────────────────────────────────────────────────────

export function EngineeringContinue() {
  const { e, text, steps, profile, hydrated } = useEngineering();
  const next = hydrated && profile.track ? nextLessonInProgram(profile, steps) : null;
  const nextTitle = useLessonTitle(next?.disciplineId, next?.lesson.id);
  if (!hydrated || !profile.track) return null;
  const directions = profileTracks(profile).map((track) => text.tracks[track].name);
  return (
    <section className="flex flex-wrap items-center gap-4 rounded-2xl border border-primary/25 bg-card p-5 shadow-[var(--shadow-card)]">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <RouteIcon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {e.dash.title}
        </p>
        <p className="mt-0.5 truncate font-semibold text-foreground">{directions.join(" + ")}</p>
        {next && (
          <p className="truncate text-sm text-muted-foreground">
            {text.disciplines[next.disciplineId]?.short}
            {nextTitle && ` · ${nextTitle}`}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Link
          to="/engineering/roadmap"
          className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-accent"
        >
          {e.dash.route}
        </Link>
        {next && (
          <Link
            to="/engineering/$disciplineId/$lessonId"
            params={{ disciplineId: next.disciplineId, lessonId: next.lesson.id }}
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {next.progress.started ? e.dash.continue : e.dash.start}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
