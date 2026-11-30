import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CalendarRange,
  ChevronDown,
  GraduationCap,
  Layers3,
  Library,
  Lightbulb,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";

import { AiLevelBadge } from "@/components/lms/campus-ui";
import { ProgressBar } from "@/components/lms/campus-ui";
import { CourseLessons } from "@/components/lms/eng-course";
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { SyllabusMaterials, SyllabusPlan, SyllabusProjects } from "@/components/lms/eng-syllabus";
import {
  CheckRow,
  KindBadge,
  StrandDot,
  sectionClass,
  semestersLabel,
  useEngineering,
} from "@/components/lms/engineering-ui";
import { CREDIT_HOURS, engDomains, engTracks, planById } from "@/content/engineering-plan";
import { hasLessons } from "@/lib/eng-lessons";
import { dependentsOf, neighbours, projectItems, yearOf } from "@/lib/engineering";
import { coreMark, engLessonId, facetOf, LAYER_MARK } from "@/lib/engineering-marks";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

// A discipline page is a course with tabs, like in an LMS: the lessons (where a discipline has
// them), the plan by weeks, the materials and the project topics.
const tabs = ["lessons", "plan", "materials", "projects"] as const;
type Tab = (typeof tabs)[number];

const tabIcon: Readonly<Record<Tab, LucideIcon>> = {
  lessons: GraduationCap,
  plan: CalendarRange,
  materials: Library,
  projects: Sparkles,
};

export const Route = createFileRoute("/engineering/$disciplineId/")({
  validateSearch: z.object({ tab: z.enum(tabs).optional() }),
  // Rendered in the browser only: the server bundle (a Worker with a 3 MiB limit) carries no
  // lesson or syllabus text (lib/eng-lessons.ts, lib/eng-syllabus.ts).
  ssr: false,
  pendingComponent: EngPageSkeleton,
  // Dynamic import: the programme text, the syllabus and the lesson titles (in the reader's
  // language) load with this page, not with the route tree that every page of the site carries.
  loader: async ({ params, context }) => {
    const { coursePage } = await import("@/lib/eng-pages");
    const page = await coursePage(context.locale, params.disciplineId);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    const title = loaderData?.title ?? e.meta.title;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData?.description ?? e.meta.description },
        { property: "og:title", content: title },
      ],
    };
  },
  component: DisciplinePage,
});

function DisciplinePage() {
  const { id, titles, syllabus } = Route.useLoaderData();
  const { tab: requested } = Route.useSearch();
  const plan = planById.get(id);
  const { e, text, steps, profile, setStep, progressOf, hydrated } = useEngineering();
  const d = text.disciplines[id];
  if (!plan || !d) return null;

  const available = tabs.filter((tab) => tab !== "lessons" || hasLessons(id));
  const tab: Tab = requested && available.includes(requested) ? requested : available[0]!;
  const lessonId = engLessonId(id);
  const marks = new Set(steps[lessonId] ?? []);
  const toggle = (mark: string) => (next: boolean) => setStep(lessonId, mark, next);
  const p = progressOf(plan);
  const year = yearOf(plan);
  const items = projectItems(plan, text, profile);
  const facet = facetOf(id);
  const hasProject = Boolean(plan.byTrack || plan.elective || facet);
  const { prev, next } = neighbours(id);
  const after = plan.after.map((item) => planById.get(item)).filter(Boolean);
  const leadsTo = dependentsOf(id);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");

  return (
    <article className="space-y-6">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link to="/engineering" className="inline-flex items-center gap-1.5 hover:text-primary">
          <ArrowLeft className="size-4" />
          {e.discipline.back}
        </Link>
        <span aria-hidden>·</span>
        <Link to="/engineering" search={{ year }} className="hover:text-primary">
          {e.discipline.when(year, semestersLabel(plan))}
        </Link>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
            <StrandDot strand={plan.strand} />
            {text.strands[plan.strand].name}
          </span>
          <KindBadge plan={plan} />
          <span className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
            {e.cycle[plan.cycle]} · {e.component[plan.component]}
          </span>
        </div>
        <h1 className="mt-3 max-w-[30ch] font-display text-[clamp(1.7rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground">
          {d.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{e.years.credits(plan.credits)}</span>
          <span>{e.discipline.hours(plan.credits * CREDIT_HOURS)}</span>
          <span className="inline-flex items-center gap-1.5">
            {e.discipline.ai}: {e.discipline.aiCore}
            <AiLevelBadge level={plan.ai[0]} />
            {e.discipline.aiLayer}
            <AiLevelBadge level={plan.ai[1]} />
          </span>
        </div>
        <div className={cn("mt-5 flex max-w-md items-center gap-3", reveal)}>
          <ProgressBar value={p.total ? p.done / p.total : 0} className="flex-1" />
          <span className="text-xs tabular-nums text-muted-foreground">
            {e.discipline.done(p.done, p.total)}
          </span>
        </div>
      </header>

      <div
        role="tablist"
        aria-label={d.title}
        className="flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1 shadow-[var(--shadow-card)]"
      >
        {available.map((item) => {
          const Icon = tabIcon[item];
          const selected = item === tab;
          return (
            <Link
              key={item}
              role="tab"
              aria-selected={selected}
              from={Route.fullPath}
              to="."
              search={{ tab: item }}
              replace
              resetScroll={false}
              className={cn(
                "press inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {e.syllabus.tabs[item]}
            </Link>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div
          key={tab}
          role="tabpanel"
          className="min-w-0 space-y-8 animate-in fade-in duration-150"
        >
          {tab === "lessons" && <CourseLessons disciplineId={id} titles={titles} />}

          {tab === "plan" &&
            (syllabus ? (
              <SyllabusPlan plan={plan} syllabus={syllabus} />
            ) : (
              <section aria-labelledby="eng-core">
                <h2 id="eng-core" className={sectionClass()}>
                  <BookOpenCheck className="size-5 shrink-0 text-primary" />
                  {e.discipline.core}
                </h2>
                <ol className="-mx-3 mt-3">
                  {d.core.map((topic, i) => (
                    <li key={topic}>
                      <CheckRow checked={marks.has(coreMark(i))} onToggle={toggle(coreMark(i))}>
                        <span className="mr-2 font-semibold tabular-nums text-primary">
                          {i + 1}.
                        </span>
                        {topic}
                      </CheckRow>
                    </li>
                  ))}
                </ol>
              </section>
            ))}

          {tab === "materials" && <SyllabusMaterials plan={plan} />}

          {tab === "projects" && (
            <>
              <section className="rounded-3xl border border-primary/25 bg-card p-6 shadow-[var(--shadow-card)] sm:p-7">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Layers3 className="size-4" />
                  {e.discipline.layer}
                </p>
                <p className="mt-2 text-pretty font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  {d.layer}
                </p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {e.discipline.artifact}
                </p>
                <p className="mt-1 text-pretty text-foreground">{d.artifact}</p>
                <label className="press mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-secondary/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-secondary">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={marks.has(LAYER_MARK)}
                    onChange={(event) => setStep(lessonId, LAYER_MARK, event.target.checked)}
                  />
                  {e.discipline.layerDone}
                </label>
                <p className="mt-2 text-xs text-muted-foreground">{e.discipline.layerHint}</p>
              </section>

              {syllabus && <SyllabusProjects plan={plan} syllabus={syllabus} />}

              <section aria-labelledby="eng-project">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 id="eng-project" className={sectionClass()}>
                    <BookOpenCheck className="size-5 shrink-0 text-primary" />
                    {e.discipline.project}
                  </h2>
                  {items.length > 0 && (
                    <span className={cn("text-sm tabular-nums text-muted-foreground", reveal)}>
                      {e.discipline.done(p.project, p.projectTotal)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {hasProject ? e.discipline.projectNote : e.discipline.sameForAll}
                </p>

                {plan.elective && profile.track && (
                  <p className="mt-4 font-semibold text-foreground">
                    {e.discipline.elective}:{" "}
                    {text.tracks[profile.track].electives[plan.elective - 1]?.title}
                  </p>
                )}
                {items.length > 0 && (
                  <ul className="-mx-3 mt-2">
                    {items.map((item) => (
                      <li key={item.mark}>
                        <CheckRow
                          checked={marks.has(item.mark)}
                          onToggle={toggle(item.mark)}
                          hint={
                            item.kind === "track" && item.track
                              ? `${e.discipline.byTrack} · ${text.tracks[item.track].name}`
                              : item.kind === "domain" && item.facet && profile.domain
                                ? `${e.discipline.facets[item.facet]} · ${text.domains[profile.domain].name}`
                                : undefined
                          }
                        >
                          {item.text}
                        </CheckRow>
                      </li>
                    ))}
                  </ul>
                )}
                {hydrated && hasProject && items.length === 0 && (
                  <Link
                    to="/engineering/project"
                    className="press mt-4 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] px-4 py-3 text-sm font-medium text-primary hover:bg-primary/[0.08]"
                  >
                    {e.discipline.noProject}
                    <ArrowRight className="size-4 shrink-0" />
                  </Link>
                )}

                {hasProject && (
                  <details className="group mt-4 rounded-2xl bg-secondary/40 px-4 py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground">
                      {e.discipline.others}
                      <ChevronDown className="size-4 transition-transform duration-150 group-open:rotate-180" />
                    </summary>
                    <dl className="mt-3 space-y-2.5 text-sm">
                      {plan.byTrack &&
                        d.tracks &&
                        engTracks.map((track) => (
                          <div
                            key={track}
                            className={cn(track === profile.track && "font-semibold")}
                          >
                            <dt className="text-xs text-muted-foreground">
                              {text.tracks[track].name}
                            </dt>
                            <dd className="text-foreground">{d.tracks?.[track]}</dd>
                          </div>
                        ))}
                      {plan.elective &&
                        engTracks.map((track) => (
                          <div
                            key={track}
                            className={cn(track === profile.track && "font-semibold")}
                          >
                            <dt className="text-xs text-muted-foreground">
                              {text.tracks[track].name}
                            </dt>
                            <dd className="text-foreground">
                              {text.tracks[track].electives[plan.elective! - 1]?.title}
                            </dd>
                          </div>
                        ))}
                      {facet &&
                        engDomains.map((domain) => (
                          <div
                            key={domain}
                            className={cn(domain === profile.domain && "font-semibold")}
                          >
                            <dt className="text-xs text-muted-foreground">
                              {e.discipline.facets[facet]} · {text.domains[domain].name}
                            </dt>
                            <dd className="text-foreground">
                              {text.domains[domain].facets[facet]}
                            </dd>
                          </div>
                        ))}
                    </dl>
                  </details>
                )}
              </section>

              <section className="rounded-2xl border-l-4 border-primary bg-primary/[0.05] px-5 py-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Lightbulb className="size-4" />
                  {e.discipline.example}
                </p>
                <p className="mt-1.5 text-pretty text-foreground">{d.example}</p>
              </section>
            </>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <GraduationCap className="size-4" />
              {e.discipline.outcome}
            </p>
            <p className="mt-2 text-pretty text-sm text-foreground">{d.outcome}</p>
            {plan.rule && (
              <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                {e.rule[plan.rule]}
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Layers3 className="size-4" />
              {e.discipline.layer}
            </p>
            <p className="mt-2 text-pretty text-sm font-medium text-foreground">{d.layer}</p>
          </div>

          {(after.length > 0 || leadsTo.length > 0) && (
            <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
              {after.length > 0 && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {e.discipline.after}
                  </p>
                  <LinkList ids={after.map((item) => item!.id)} />
                </>
              )}
              {leadsTo.length > 0 && (
                <>
                  <p
                    className={cn(
                      "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
                      after.length > 0 && "mt-4",
                    )}
                  >
                    {e.discipline.leadsTo}
                  </p>
                  <LinkList ids={leadsTo.map((item) => item.id)} />
                </>
              )}
            </div>
          )}

          {id === "proto-ai" && (
            <Link
              to="/course"
              className="press flex items-center justify-between gap-3 rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {e.discipline.openCourse}
              <ArrowRight className="size-4" />
            </Link>
          )}
          {id === "commerce" && (
            <Link
              to="/opportunities"
              className="press flex items-center justify-between gap-3 rounded-2xl bg-secondary px-5 py-3.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
            >
              <span className="inline-flex items-center gap-2">
                <Rocket className="size-4" />
                {e.discipline.opportunities}
              </span>
              <ArrowRight className="size-4" />
            </Link>
          )}

          <div className="grid grid-cols-2 gap-2">
            {prev ? (
              <Link
                to="/engineering/$disciplineId"
                params={{ disciplineId: prev.id }}
                className="press rounded-2xl bg-card p-3 text-xs shadow-[var(--shadow-card)] hover:bg-secondary/50"
              >
                <span className="flex items-center gap-1 text-muted-foreground">
                  <ArrowLeft className="size-3.5" />
                  {e.discipline.prev}
                </span>
                <span className="mt-1 line-clamp-2 font-semibold text-foreground">
                  {text.disciplines[prev.id]?.short}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                to="/engineering/$disciplineId"
                params={{ disciplineId: next.id }}
                className="press rounded-2xl bg-card p-3 text-right text-xs shadow-[var(--shadow-card)] hover:bg-secondary/50"
              >
                <span className="flex items-center justify-end gap-1 text-muted-foreground">
                  {e.discipline.next}
                  <ArrowRight className="size-3.5" />
                </span>
                <span className="mt-1 line-clamp-2 font-semibold text-foreground">
                  {text.disciplines[next.id]?.short}
                </span>
              </Link>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}

function LinkList({ ids }: { ids: string[] }) {
  const { text } = useEngineering();
  return (
    <ul className="mt-2 space-y-1">
      {ids.map((item) => {
        const plan = planById.get(item);
        return (
          <li key={item}>
            <Link
              to="/engineering/$disciplineId"
              params={{ disciplineId: item }}
              className="flex items-center gap-2 rounded-lg px-1 py-0.5 text-sm text-foreground hover:text-primary"
            >
              {plan && <StrandDot strand={plan.strand} />}
              <span className="truncate">{text.disciplines[item]?.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
