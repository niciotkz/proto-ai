import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Cpu,
  DoorOpen,
  Layers3,
  Map as MapIcon,
  Route as RouteIcon,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import {
  CheckRow,
  DisciplineRow,
  MaturityLine,
  sectionClass,
  useEngineering,
} from "@/components/lms/engineering-ui";
import { Ring } from "@/components/lms/ui";
import { ENG_TOTAL_CREDITS, creditsIn, engPlan, engYears } from "@/content/engineering-plan";
import { disciplinesIn, programProgress, projectTheoryCount } from "@/lib/engineering";
import { engYearId, gateMark } from "@/lib/engineering-marks";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/engineering/")({
  validateSearch: z.object({ year: z.number().int().min(1).max(4).optional() }),
  head: ({ match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    return {
      meta: [
        { title: e.meta.title },
        { name: "description", content: e.meta.description },
        { property: "og:title", content: e.meta.title },
        { property: "og:description", content: e.meta.description },
      ],
    };
  },
  component: EngineeringPage,
});

function EngineeringPage() {
  const { e, text, profile } = useEngineering();
  const track = profile.track ? text.tracks[profile.track].name : null;
  const domain = profile.domain ? text.domains[profile.domain].name : null;

  return (
    <div className="space-y-10 lg:space-y-12">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {text.name} · {e.eyebrow}
          </p>
          <h1 className="mt-1.5 max-w-[22ch] font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground">
            {text.title}
          </h1>
          <p className="mt-3 max-w-[68ch] text-pretty text-muted-foreground sm:text-lg">
            {text.lead}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/engineering/project"
            className="press inline-flex max-w-full items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-accent"
          >
            <Target className="size-4 shrink-0" />
            {track || domain ? (
              <span className="truncate">
                <span className="font-normal opacity-70">{e.project.button}:</span>{" "}
                {[track, domain].filter(Boolean).join(" · ")}
              </span>
            ) : (
              e.project.choose
            )}
            <ArrowRight className="size-4 shrink-0" />
          </Link>
          {track && (
            <Link
              to="/engineering/roadmap"
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <RouteIcon className="size-4 shrink-0" />
              {e.nav.route}
              <ArrowRight className="size-4 shrink-0" />
            </Link>
          )}
        </div>
      </header>

      <Hero />
      <Years />
      <Method />
    </div>
  );
}

function Hero() {
  const { e, text, profile, steps, level, hydrated } = useEngineering();
  const progress = programProgress(text, profile, steps);
  const projectTotal = projectTheoryCount(text, profile);
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  const stats: [string, string][] = [
    [String(ENG_TOTAL_CREDITS), e.stats.credits],
    ["8", e.stats.semesters],
    [String(engPlan.length), e.stats.disciplines],
    [String(progress.coreTotal), e.stats.core],
    [profile.track || profile.domain ? String(projectTotal) : "—", e.stats.project],
  ];

  return (
    <section className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {e.hero.level}
          </p>
          <div className={cn("mt-4", reveal)}>
            <MaturityLine level={hydrated ? level : 0} />
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-5">
            {stats.map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl font-bold tabular-nums">{value}</dd>
                <dd className="text-xs text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-muted-foreground">{text.degree}</p>
        </div>
        <Ring
          value={hydrated ? progress.layers / progress.layersTotal : 0}
          size={136}
          stroke={11}
          tone="var(--primary)"
          className={cn("shrink-0 self-center justify-self-center", reveal)}
        >
          <span className="font-display text-3xl font-bold text-foreground">
            {progress.layers}
            <span className="text-lg text-muted-foreground">/{progress.layersTotal}</span>
          </span>
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
            {e.hero.layers}
          </span>
        </Ring>
      </div>
    </section>
  );
}

function Years() {
  const { e, text, level, hydrated, gateOf, setStep } = useEngineering();
  const search = Route.useSearch();
  const [year, setYear] = useState<number>(search.year ?? 1);
  const current = text.years[year - 1];
  const meta = engYears[year - 1];
  if (!current || !meta) return null;
  const gate = gateOf(year);

  return (
    <section aria-labelledby="eng-years">
      <h2 id="eng-years" className={sectionClass()}>
        <Layers3 className="size-5 shrink-0 text-primary" />
        {e.years.title}
      </h2>

      <div role="tablist" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {text.years.map((item, i) => {
          const n = i + 1;
          const active = n === year;
          const passed = hydrated && n <= level;
          return (
            <button
              key={item.level}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setYear(n)}
              className={cn(
                "press rounded-2xl px-4 py-3 text-left transition-colors duration-150",
                active
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-card shadow-[var(--shadow-card)] hover:bg-secondary/60",
              )}
            >
              <span
                className={cn(
                  "block text-xs font-semibold",
                  active ? "text-primary-foreground/75" : "text-muted-foreground",
                )}
              >
                {e.years.tab(n)} · {e.years.trl(engYears[i]?.trl ?? "")}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 font-display text-lg font-bold">
                {item.level}
                {passed && (
                  <DoorOpen
                    aria-label={e.years.gateDone}
                    className={cn("size-4", active ? "text-white" : "text-success")}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div key={year} role="tabpanel" className="mt-6 animate-in space-y-6 fade-in duration-150">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-foreground">
              {current.title}
            </h3>
            <p className="mt-2 max-w-[65ch] text-pretty text-muted-foreground">{current.text}</p>
            <div className="mt-5 rounded-2xl bg-secondary/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {e.years.artifact}
              </p>
              <p className="mt-2 text-pretty font-medium text-foreground">{current.artifact}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {e.years.gate}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-foreground">
                  {current.gate}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums transition-opacity duration-150",
                  hydrated ? "opacity-100" : "opacity-0",
                  gate.done === gate.total
                    ? "bg-success/15 text-success"
                    : "bg-secondary text-secondary-foreground",
                )}
              >
                {gate.done}/{gate.total}
              </span>
            </div>
            <div className="-mx-3 mt-3">
              {current.criteria.map((line, i) => (
                <CheckRow
                  key={line}
                  checked={gate.marks.has(gateMark(i))}
                  onToggle={(next) => setStep(engYearId(year), gateMark(i), next)}
                >
                  {line}
                </CheckRow>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {meta.semesters.map((semester) => {
            const plans = disciplinesIn(semester);
            const credits = plans.reduce((sum, plan) => sum + creditsIn(plan, semester), 0);
            return (
              <div key={semester} className="rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
                <p className="flex items-baseline justify-between px-3 pb-1 pt-2">
                  <span className="font-display font-bold text-foreground">
                    {e.years.semester(semester)}
                  </span>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {e.years.credits(credits)}
                  </span>
                </p>
                <div>
                  {plans.map((plan) => (
                    <DisciplineRow key={plan.id} plan={plan} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Method() {
  const { e, text } = useEngineering();
  const cards = [
    { icon: BookOpenCheck, title: e.method.core, body: text.method.core },
    { icon: Sparkles, title: e.method.project, body: text.method.project },
    { icon: Layers3, title: e.method.layer, body: text.method.layer },
    { icon: DoorOpen, title: e.method.gate, body: text.method.gate },
    { icon: Cpu, title: e.method.ai, body: text.method.ai },
  ];
  return (
    <section aria-labelledby="eng-method" className="border-t border-border pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="eng-method" className={sectionClass()}>
          <Target className="size-5 shrink-0 text-primary" />
          {e.method.title}
        </h2>
        <Link
          to="/engineering/map"
          className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-accent"
        >
          <MapIcon className="size-4" />
          {e.method.more}
          <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <Icon className="size-5 text-primary" />
            <h3 className="mt-2.5 font-display font-bold text-foreground">{title}</h3>
            <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
