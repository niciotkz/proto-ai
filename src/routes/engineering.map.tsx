import { createFileRoute, Link } from "@tanstack/react-router";
import { BookMarked, ExternalLink, Landmark, Map as MapIcon, Milestone } from "lucide-react";

import { StrandDot, sectionClass, useEngineering } from "@/components/lms/engineering-ui";
import {
  GOSO_CYCLES,
  creditsIn,
  engPlan,
  engStrands,
  engYears,
  type EngDisciplinePlan,
} from "@/content/engineering-plan";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/engineering/map")({
  head: ({ match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    return {
      meta: [{ title: e.meta.map }, { name: "description", content: e.map.lead }],
    };
  },
  component: MapPage,
});

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

function MapPage() {
  const { e, text } = useEngineering();
  return (
    <div className="space-y-12">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{text.name}</p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground">
          {e.map.title}
        </h1>
        <p className="mt-2.5 max-w-[70ch] text-pretty text-muted-foreground sm:text-lg">
          {e.map.lead}
        </p>
      </header>

      <LayerMap />
      <Goso />
      <Principles />
      <Research />
    </div>
  );
}

function Chip({ plan }: { plan: EngDisciplinePlan }) {
  const { text, progressOf, hydrated } = useEngineering();
  const done = hydrated && progressOf(plan).layer;
  return (
    <Link
      to="/engineering/$disciplineId"
      params={{ disciplineId: plan.id }}
      title={text.disciplines[plan.id]?.title}
      className={cn(
        "block rounded-lg px-2 py-1.5 text-[0.78rem] font-medium leading-snug transition-colors duration-150",
        done
          ? "bg-success/15 text-success hover:bg-success/25"
          : "bg-primary/[0.07] text-foreground hover:bg-primary/15",
      )}
    >
      {text.disciplines[plan.id]?.short}
    </Link>
  );
}

// Rows are the layers of the product, columns the eight semesters; a discipline over several
// semesters shows in each of them.
function LayerMap() {
  const { e, text } = useEngineering();
  return (
    <section aria-labelledby="eng-map">
      <h2 id="eng-map" className={sectionClass()}>
        <MapIcon className="size-5 shrink-0 text-primary" />
        {e.map.title}
      </h2>
      <div className="mt-4 overflow-x-auto rounded-2xl bg-card shadow-[var(--shadow-card)]">
        <div className="grid min-w-[64rem] grid-cols-[9.5rem_repeat(8,minmax(0,1fr))] gap-px bg-border/60">
          <div className="sticky left-0 z-10 bg-card" />
          {engYears.map(({ year }) => (
            <div key={year} className="col-span-2 bg-card px-3 pb-1 pt-3 text-center">
              <p className="font-display text-sm font-bold text-foreground">
                {e.years.tab(year)} · {text.years[year - 1]?.level}
              </p>
            </div>
          ))}
          <div className="sticky left-0 z-10 bg-card px-3 py-2 text-xs font-semibold text-muted-foreground">
            {e.map.strand}
          </div>
          {semesters.map((semester) => (
            <div
              key={semester}
              className="bg-card px-2 py-2 text-center text-xs font-semibold text-muted-foreground"
            >
              {e.years.semester(semester)}
            </div>
          ))}
          {engStrands.map((strand) => (
            <Row key={strand} strand={strand} />
          ))}
        </div>
      </div>
      <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="inline-block size-3 rounded bg-success/25" />
        {e.map.done}
      </p>
    </section>
  );
}

function Row({ strand }: { strand: (typeof engStrands)[number] }) {
  const { text } = useEngineering();
  const s = text.strands[strand];
  return (
    <>
      <div className="sticky left-0 z-10 bg-card px-3 py-2.5" title={s.text}>
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <StrandDot strand={strand} />
          {s.name}
        </p>
        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{s.text}</p>
      </div>
      {semesters.map((semester) => (
        <div key={semester} className="space-y-1 bg-card p-1.5">
          {engPlan
            .filter((plan) => plan.strand === strand && plan.semesters.includes(semester))
            .map((plan) => (
              <Chip key={plan.id} plan={plan} />
            ))}
        </div>
      ))}
    </>
  );
}

function Goso() {
  const { e, text } = useEngineering();
  const cycles = [
    { key: "ood", credits: GOSO_CYCLES.ood, label: e.cycleName.ood, tone: "bg-chart-2" },
    {
      key: "bdpd",
      credits: GOSO_CYCLES.bdpd,
      label: `${e.cycleName.bd} + ${e.cycleName.pd}`,
      tone: "bg-primary",
    },
    { key: "ia", credits: GOSO_CYCLES.ia, label: e.cycleName.ia, tone: "bg-chart-4" },
  ];
  const ood = engPlan.filter((plan) => plan.cycle === "ood");
  return (
    <section aria-labelledby="eng-goso" className="border-t border-border pt-10">
      <h2 id="eng-goso" className={sectionClass()}>
        <Landmark className="size-5 shrink-0 text-primary" />
        {e.map.goso}
      </h2>
      <p className="mt-2 max-w-[80ch] text-pretty text-sm leading-relaxed text-muted-foreground">
        {text.goso}
      </p>

      <div aria-hidden className="mt-5 flex h-3 gap-[3px]">
        {cycles.map((cycle) => (
          <span
            key={cycle.key}
            className={cn("rounded-[3px]", cycle.tone)}
            style={{ flexGrow: cycle.credits, flexBasis: 0 }}
          />
        ))}
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {cycles.map((cycle) => (
          <li key={cycle.key} className="flex items-baseline gap-2 text-sm">
            <span className={cn("size-2.5 shrink-0 translate-y-[-1px] rounded-full", cycle.tone)} />
            <span className="font-semibold tabular-nums text-foreground">{cycle.credits}</span>
            <span className="text-muted-foreground">{cycle.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-foreground">{e.map.semesters}</p>
          <div className="mt-3 grid grid-cols-8 items-end gap-1.5">
            {semesters.map((semester) => {
              const credits = engPlan.reduce((sum, plan) => sum + creditsIn(plan, semester), 0);
              return (
                <div key={semester} className="text-center">
                  <div className="mx-auto flex h-24 w-full flex-col-reverse overflow-hidden rounded-md bg-secondary">
                    {(["ood", "bd", "pd", "ia"] as const).map((cycle) => {
                      const part = engPlan
                        .filter((plan) => plan.cycle === cycle)
                        .reduce((sum, plan) => sum + creditsIn(plan, semester), 0);
                      return part > 0 ? (
                        <span
                          key={cycle}
                          title={`${e.cycle[cycle]} ${part}`}
                          className={cn(
                            cycle === "ood"
                              ? "bg-chart-2"
                              : cycle === "ia"
                                ? "bg-chart-4"
                                : cycle === "bd"
                                  ? "bg-primary/60"
                                  : "bg-primary",
                          )}
                          style={{ height: `${Math.round((part / 30) * 100)}%` }}
                        />
                      ) : null;
                    })}
                  </div>
                  <p className="mt-1 text-xs font-semibold tabular-nums text-foreground">
                    {credits}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{semester}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {(["ood", "bd", "pd", "ia"] as const).map((cycle) => (
              <span key={cycle} className="inline-flex items-center gap-1.5">
                <span
                  className={cn(
                    "size-2.5 rounded-full",
                    cycle === "ood"
                      ? "bg-chart-2"
                      : cycle === "ia"
                        ? "bg-chart-4"
                        : cycle === "bd"
                          ? "bg-primary/60"
                          : "bg-primary",
                  )}
                />
                {e.cycle[cycle]} — {e.cycleName[cycle]}
              </span>
            ))}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">{e.map.ood}</p>
          <ul className="mt-2 divide-y divide-border">
            {ood.map((plan) => (
              <li key={plan.id} className="flex items-baseline gap-3 py-2 text-sm">
                <Link
                  to="/engineering/$disciplineId"
                  params={{ disciplineId: plan.id }}
                  className="min-w-0 flex-1 text-foreground hover:text-primary"
                >
                  {text.disciplines[plan.id]?.title}
                  <span className="block text-xs text-muted-foreground">
                    {e.component[plan.component]}
                    {plan.rule && ` · ${e.rule[plan.rule]}`}
                  </span>
                </Link>
                <span className="shrink-0 font-semibold tabular-nums text-foreground">
                  {plan.credits}
                </span>
              </li>
            ))}
            <li className="flex items-baseline justify-between py-2 text-sm font-semibold">
              <span>{e.map.total}</span>
              <span className="tabular-nums">
                {ood.reduce((sum, plan) => sum + plan.credits, 0)}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  const { e, text } = useEngineering();
  return (
    <section aria-labelledby="eng-principles" className="border-t border-border pt-10">
      <h2 id="eng-principles" className={sectionClass()}>
        <Milestone className="size-5 shrink-0 text-primary" />
        {e.map.principles}
      </h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {text.principles.map((item, i) => (
          <li key={item.title} className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <span className="font-display text-2xl font-extrabold text-primary/40">{i + 1}</span>
            <h3 className="mt-1 font-display font-bold text-foreground">{item.title}</h3>
            <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
              {item.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Research() {
  const { e, text } = useEngineering();
  return (
    <section aria-labelledby="eng-research" className="border-t border-border pt-10">
      <h2 id="eng-research" className={sectionClass()}>
        <BookMarked className="size-5 shrink-0 text-primary" />
        {e.map.research}
      </h2>
      <ul className="mt-5 divide-y divide-border rounded-2xl bg-card shadow-[var(--shadow-card)]">
        {text.research.map((item) => (
          <li
            key={item.source}
            className="grid gap-2 p-5 md:grid-cols-[14rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
          >
            <p className="font-semibold text-foreground">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-1.5 hover:text-primary"
                >
                  {item.source}
                  <ExternalLink className="mt-1 size-3.5 shrink-0" />
                </a>
              ) : (
                item.source
              )}
            </p>
            <p className="text-pretty text-sm text-muted-foreground">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">
                {e.map.idea}
              </span>
              {item.idea}
            </p>
            <p className="text-pretty text-sm text-foreground">
              <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                {e.map.use}
              </span>
              {item.use}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
