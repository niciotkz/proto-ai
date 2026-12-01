// The discipline catalog: every discipline of Proto AI Engineering in one list, by year and semester,
// with what a university catalog gives (cycle and component, credits, hours, semesters,
// prerequisites and postrequisites) and the lessons where a discipline has them. Each card opens the
// discipline's course page. The sidebar shows it under «Каталог курсов».
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, Search } from "lucide-react";
import { useMemo, useState } from "react";

import {
  KindBadge,
  StrandDot,
  semestersLabel,
  useEngineering,
} from "@/components/lms/engineering-ui";
import { Empty, PageHeader } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { engLessonPlans } from "@/content/eng-lessons";
import {
  CREDIT_HOURS,
  engPlan,
  type EngCycle,
  type EngDisciplinePlan,
} from "@/content/engineering-plan";
import { dependentsOf, yearOf } from "@/lib/engineering";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/disciplines")({
  // Route options are not code-split, so the head reads interface copy only, never the programme.
  head: ({ match }) => {
    const c = lmsStrings[match.context.locale].engineering.catalog;
    return {
      meta: [{ title: `${c.title} | Proto AI` }, { name: "description", content: c.description }],
    };
  },
  component: CatalogPage,
});

const years = [1, 2, 3, 4] as const;
const cycles: readonly EngCycle[] = ["ood", "bd", "pd", "ia"];
const lessonsIn = (id: string) => engLessonPlans[id]?.length ?? 0;

function CatalogPage() {
  const { e, text } = useEngineering();
  const c = e.catalog;
  const [query, setQuery] = useState("");
  const [year, setYear] = useState(0);
  const [cycle, setCycle] = useState<EngCycle | "">("");
  const [withLessons, setWithLessons] = useState(false);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return engPlan.filter((plan) => {
      const t = text.disciplines[plan.id];
      return (
        (!year || yearOf(plan) === year) &&
        (!cycle || plan.cycle === cycle) &&
        (!withLessons || lessonsIn(plan.id) > 0) &&
        (!q || `${t?.title ?? ""} ${t?.short ?? ""} ${t?.layer ?? ""}`.toLowerCase().includes(q))
      );
    });
  }, [text, query, year, cycle, withLessons]);

  const reset = () => {
    setQuery("");
    setYear(0);
    setCycle("");
    setWithLessons(false);
  };
  const stats = [
    [engPlan.length, e.stats.disciplines],
    [engPlan.reduce((sum, plan) => sum + plan.credits, 0), e.stats.credits],
    [Math.max(...engPlan.flatMap((plan) => plan.semesters)), e.stats.semesters],
    [engPlan.filter((plan) => lessonsIn(plan.id) > 0).length, c.withLessonsStat],
  ] as const;
  const select =
    "h-10 min-w-0 flex-[1_1_11rem] rounded-xl border border-input bg-background px-3 text-sm";

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={e.nav.section}
        title={c.title}
        subtitle={c.lead(engPlan.length)}
        actions={
          <Button asChild variant="outline">
            <Link to="/engineering">{e.nav.program}</Link>
          </Button>
        }
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([value, label]) => (
          <div
            key={label}
            className="flex flex-col-reverse rounded-2xl border border-border bg-card px-4 py-3 shadow-sm"
          >
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-display text-2xl font-extrabold tabular-nums text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {/* The controls wrap onto a second line when the content area is narrow. */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
        <label className="flex min-w-0 flex-[1_1_16rem] items-center gap-2 rounded-xl bg-muted/60 px-3">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.search}
            aria-label={c.search}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          aria-label={c.year}
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
          className={select}
        >
          <option value={0}>{c.allYears}</option>
          {years.map((item) => (
            <option key={item} value={item}>
              {e.years.tab(item)} · {text.years[item - 1]?.level}
            </option>
          ))}
        </select>
        <select
          aria-label={c.cycle}
          value={cycle}
          onChange={(event) => setCycle(event.target.value as EngCycle | "")}
          className={select}
        >
          <option value="">{c.allCycles}</option>
          {cycles.map((item) => (
            <option key={item} value={item}>
              {e.cycle[item]} · {e.cycleName[item]}
            </option>
          ))}
        </select>
        <label className="flex h-10 flex-none cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-input bg-background px-3 text-sm">
          <input
            type="checkbox"
            checked={withLessons}
            onChange={(event) => setWithLessons(event.target.checked)}
            className="size-4 accent-primary"
          />
          {c.withLessons}
        </label>
      </div>

      {shown.length > 0 && shown.length < engPlan.length && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {c.shown(shown.length, engPlan.length)}
        </p>
      )}

      {shown.length === 0 ? (
        <Empty icon="🔎">
          {c.empty}
          <button
            type="button"
            onClick={reset}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {c.reset}
          </button>
        </Empty>
      ) : (
        years.map((item) => {
          const inYear = shown.filter((plan) => yearOf(plan) === item);
          if (inYear.length === 0) return null;
          return (
            <section key={item} aria-labelledby={`year-${item}`} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
                <h2
                  id={`year-${item}`}
                  className="font-display text-xl font-bold tracking-[-0.01em] text-foreground"
                >
                  {e.years.tab(item)}
                  <span className="text-primary"> · {text.years[item - 1]?.level}</span>
                </h2>
                <span className="text-sm text-muted-foreground">{c.count(inYear.length)}</span>
              </div>
              {[item * 2 - 1, item * 2].map((semester) => {
                // A discipline over several semesters stands once, under the semester it starts in.
                const list = inYear.filter((plan) => plan.semesters[0] === semester);
                if (list.length === 0) return null;
                return (
                  <div key={semester} className="space-y-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {e.years.semester(semester)}
                    </h3>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {list.map((plan) => (
                        <li key={plan.id}>
                          <DisciplineCard plan={plan} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          );
        })
      )}
    </div>
  );
}

function DisciplineCard({ plan }: { plan: EngDisciplinePlan }) {
  const { e, text } = useEngineering();
  const c = e.catalog;
  const t = text.disciplines[plan.id];
  const lessons = lessonsIn(plan.id);
  const names = (ids: readonly string[]) =>
    ids.map((id) => text.disciplines[id]?.short ?? id).join(", ");
  const before = names(plan.after);
  const after = names(dependentsOf(plan.id).map((next) => next.id));
  return (
    <Link
      to="/engineering/$disciplineId"
      params={{ disciplineId: plan.id }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="flex min-w-0 items-center gap-1.5 font-medium text-muted-foreground">
          <StrandDot strand={plan.strand} />
          <span className="truncate">{text.strands[plan.strand].name}</span>
        </span>
        <span
          title={`${e.cycleName[plan.cycle]}, ${e.component[plan.component]}`}
          className="shrink-0 rounded-md bg-secondary px-1.5 py-0.5 font-semibold text-secondary-foreground"
        >
          {e.cycle[plan.cycle]}
        </span>
      </div>
      <h4 className="mt-2.5 text-pretty font-display text-[1.05rem] font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
        {t?.title}
      </h4>
      <p className="mt-1.5 text-pretty text-sm text-muted-foreground">{t?.layer}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{e.years.credits(plan.credits)}</span>
        <span>{e.discipline.hours(plan.credits * CREDIT_HOURS)}</span>
        <span>{c.semesters(semestersLabel(plan))}</span>
        <KindBadge plan={plan} />
        {lessons > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 font-semibold text-success">
            <BookOpenCheck className="size-3.5" />
            {e.route.lessons(lessons)}
          </span>
        )}
      </div>
      {(before || after) && (
        <div className="mt-auto pt-3">
          <dl className="space-y-1 border-t border-border pt-3 text-xs">
            {before && (
              <div className="flex gap-1.5">
                <dt className="shrink-0 font-semibold text-muted-foreground">{c.prerequisites}:</dt>
                <dd className="min-w-0 text-foreground">{before}</dd>
              </div>
            )}
            {after && (
              <div className="flex gap-1.5">
                <dt className="shrink-0 font-semibold text-muted-foreground">
                  {c.postrequisites}:
                </dt>
                <dd className="min-w-0 text-foreground">{after}</dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </Link>
  );
}
