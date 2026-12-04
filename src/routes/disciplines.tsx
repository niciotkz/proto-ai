// The discipline catalog. The areas of education of Kazakhstan's classifier of training directions
// stand for a university's faculties; under them come the training directions and the groups of
// bachelor's programmes (specialties), each with its key disciplines and a sample plan by semester.
// The names are official, the disciplines are a sample (src/content/edu-catalog*.ts, sources in
// docs/research/2026-12-discipline-catalog.md). Group B057 also lists the disciplines of Proto AI
// Engineering, the platform's own programme. The page renders in the browser only and loads its
// data as chunks in the reader's language (lib/edu-catalog.ts), so the server bundle carries none.
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  ChevronDown,
  ChevronRight,
  ConciergeBell,
  Cog,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Newspaper,
  Palette,
  PawPrint,
  Search,
  ShieldCheck,
  Sprout,
  Stethoscope,
  X,
  type LucideIcon,
} from "lucide-react";
import { Fragment, lazy, Suspense, useMemo, useState, type ReactNode } from "react";
import { z } from "zod";

import { Empty } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { EduDisciplineId } from "@/content/edu-catalog";
import type { EduAreaCode, EduRow } from "@/content/edu-catalog-plan";
import { engPlan, type EngComponent, type EngCycle } from "@/content/engineering-plan";
import type { EduGroupEntry } from "@/lib/edu-catalog-model";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

// The disciplines of Proto AI Engineering load when the reader opens them under group B057.
const EngineeringDisciplines = lazy(() => import("@/components/lms/catalog-engineering"));

export const Route = createFileRoute("/disciplines")({
  validateSearch: z.object({
    area: z.string().optional().catch(undefined),
    group: z.string().optional().catch(undefined),
  }),
  // Rendered in the browser only: the server bundle (a Worker with a 3 MiB limit) carries no
  // catalog data.
  ssr: false,
  pendingComponent: CatalogSkeleton,
  loader: async ({ context }) => {
    const { loadEduCatalog } = await import("@/lib/edu-catalog");
    return loadEduCatalog(context.locale);
  },
  head: ({ match, loaderData }) => {
    const c = lmsStrings[match.context.locale].engineering.catalog;
    const code = match.search.group;
    const groups: Readonly<Record<string, string>> | undefined = loaderData?.text.groups;
    const name = code ? groups?.[code] : undefined;
    const title = name ? `${code} ${name} — ${c.title}` : c.title;
    return {
      meta: [{ title: `${title} | Proto AI` }, { name: "description", content: c.description }],
    };
  },
  errorComponent: CatalogError,
  component: CatalogPage,
});

const years = [1, 2, 3, 4] as const;
const cycles: readonly EngCycle[] = ["ood", "bd", "pd", "ia"];
const components: readonly EngComponent[] = ["ok", "vk", "kv"];

const areaIcon: Readonly<Record<EduAreaCode, LucideIcon>> = {
  "6B01": GraduationCap,
  "6B02": Palette,
  "6B03": Newspaper,
  "6B04": Briefcase,
  "6B05": FlaskConical,
  "6B06": Cpu,
  "6B07": Cog,
  "6B08": Sprout,
  "6B09": PawPrint,
  "6B10": Stethoscope,
  "6B11": ConciergeBell,
  "6B12": ShieldCheck,
};

// One blue ramp for the cycles of a plan; the final attestation is the finish, in green.
const cycleTone: Readonly<Record<EngCycle, string>> = {
  ood: "bg-muted text-muted-foreground",
  bd: "bg-primary/10 text-primary",
  pd: "bg-primary text-primary-foreground",
  ia: "bg-success/15 text-success",
};

// The documents behind the catalog: laws on adilet.zan.kz (in Kazakh for Kazakh readers) and the
// registry of educational programmes.
type SourceKey = "classifier" | "registry" | "order" | "standard" | "health";
const adiletDocs: Readonly<Record<Exclude<SourceKey, "registry">, string>> = {
  classifier: "V1800017565",
  order: "G25HN000309",
  standard: "V2200028916",
  health: "V2200028716",
};

const hero =
  "pointer-events-none absolute inset-0 bg-[radial-gradient(55%_90%_at_100%_0%,color-mix(in_oklab,var(--primary)_13%,transparent),transparent_70%)]";
const card = "surface press group flex h-full flex-col rounded-2xl bg-card hover:shadow-lg";

function useCatalog() {
  const { model, text } = Route.useLoaderData();
  const { lms, locale } = useI18n();
  return { model, text, locale, e: lms.engineering, c: lms.engineering.catalog };
}

function CatalogPage() {
  const { model } = useCatalog();
  const { area, group } = Route.useSearch();
  const [query, setQuery] = useState("");
  // Each place in the catalog opens without a search.
  const place = `${area ?? ""}/${group ?? ""}`;
  const [shownPlace, setShownPlace] = useState(place);
  if (shownPlace !== place) {
    setShownPlace(place);
    setQuery("");
  }
  const current = model.findGroup(group);
  const areaCode = current ? model.areaOf(current.dir) : model.isArea(area) ? area : undefined;

  return (
    <div className="space-y-6">
      {areaCode ? (
        <TopBar area={areaCode} group={current} query={query} onQuery={setQuery} />
      ) : (
        <Hero query={query} onQuery={setQuery} />
      )}
      {query.trim() ? (
        <Results query={query} onClear={() => setQuery("")} />
      ) : current ? (
        <GroupView group={current} />
      ) : areaCode ? (
        <AreaView area={areaCode} />
      ) : (
        <Overview />
      )}
    </div>
  );
}

type SearchProps = { query: string; onQuery: (value: string) => void };

function SearchField({ query, onQuery, large = false }: SearchProps & { large?: boolean }) {
  const { c } = useCatalog();
  return (
    <div
      role="search"
      className={cn(
        "flex items-center gap-2.5 rounded-2xl border border-input bg-background px-4 shadow-sm transition-colors duration-150 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20",
        large ? "h-14" : "h-11",
      )}
    >
      <Search className={cn("shrink-0 text-primary", large ? "size-5" : "size-4")} />
      <input
        type="search"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        placeholder={c.search}
        aria-label={c.search}
        enterKeyHint="search"
        className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-sm placeholder:text-muted-foreground sm:placeholder:text-base [&::-webkit-search-cancel-button]:appearance-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQuery("")}
          aria-label={c.clear}
          className="press -mr-1.5 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

function Hero({ query, onQuery }: SearchProps) {
  const { model, c } = useCatalog();
  const disciplines = useMemo(() => model.allDisciplines().length, [model]);
  const stats = [
    [model.eduAreaCodes.length, c.stats.areas],
    [model.eduDirections.length, c.stats.directions],
    [model.eduGroups.length, c.stats.groups],
    [disciplines, c.stats.disciplines],
  ] as const;
  return (
    <section className="surface relative overflow-hidden rounded-3xl bg-card px-5 py-7 sm:px-8 sm:py-9">
      <div aria-hidden="true" className={hero} />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{c.eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 max-w-3xl text-pretty text-muted-foreground sm:text-lg">
          {c.lead(model.eduAreaCodes.length, model.eduGroups.length)}
        </p>
        <div className="mt-6 max-w-2xl">
          <SearchField query={query} onQuery={onQuery} large />
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse border-l-2 border-primary/30 pl-3">
              <dt className="text-xs text-muted-foreground sm:text-sm">{label}</dt>
              <dd className="font-display text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function TopBar({
  area,
  group,
  query,
  onQuery,
}: SearchProps & { area: EduAreaCode; group: EduGroupEntry | undefined }) {
  const { text, c } = useCatalog();
  const chevron = (
    <li aria-hidden="true">
      <ChevronRight className="size-3.5" />
    </li>
  );
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label={c.title} className="min-w-0">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
          <li>
            <Link to="/disciplines" search={{}} className="press font-medium hover:text-primary">
              {c.title}
            </Link>
          </li>
          {chevron}
          <li>
            {group ? (
              <Link to="/disciplines" search={{ area }} className="press hover:text-primary">
                {text.areas[area].name}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-foreground">
                {text.areas[area].name}
              </span>
            )}
          </li>
          {group && chevron}
          {group && (
            <li aria-current="page" className="font-mono font-semibold text-foreground">
              {group.code}
            </li>
          )}
        </ol>
      </nav>
      <div className="w-full sm:w-96">
        <SearchField query={query} onQuery={onQuery} />
      </div>
    </div>
  );
}

function Overview() {
  const { model, c } = useCatalog();
  return (
    <>
      <section aria-labelledby="catalog-areas" className="space-y-4">
        <h2
          id="catalog-areas"
          className="font-display text-xl font-bold tracking-tight text-foreground"
        >
          {c.areas}
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {model.eduAreaCodes.map((area) => (
            <li key={area}>
              <AreaTile area={area} />
            </li>
          ))}
        </ul>
      </section>
      <EngineeringPromo />
      <div className="grid gap-4 lg:grid-cols-2">
        <StructureCard />
        <OodCard />
      </div>
      <Sources keys={["classifier", "registry", "order", "standard", "health"]} />
    </>
  );
}

function AreaTile({ area }: { area: EduAreaCode }) {
  const { model, text, c } = useCatalog();
  const Icon = areaIcon[area];
  return (
    <Link to="/disciplines" search={{ area }} className={cn(card, "p-5")}>
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors duration-150 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-5" />
        </span>
        <span className="font-mono text-xs font-semibold text-muted-foreground">{area}</span>
      </div>
      <h3 className="mt-4 text-pretty font-display text-[1.05rem] font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
        {text.areas[area].name}
      </h3>
      <p className="mt-1.5 line-clamp-3 text-pretty text-sm text-muted-foreground">
        {text.areas[area].about}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs font-medium text-muted-foreground">
        <span>
          {c.directions(model.directionsOf(area).length)} ·{" "}
          {c.specialties(model.groupsIn(area).length)}
        </span>
        <ChevronRight className="size-4 shrink-0 text-primary" />
      </div>
    </Link>
  );
}

function EngineeringPromo() {
  const { model, text, c } = useCatalog();
  const code = model.ENGINEERING_GROUP;
  return (
    <Link
      to="/disciplines"
      search={{ group: code }}
      className={cn(card, "relative flex-row items-center gap-4 overflow-hidden p-5 sm:p-6")}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-primary" />
      <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground sm:grid">
        <BookOpenCheck className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-lg font-bold text-foreground transition-colors duration-150 group-hover:text-primary">
          {c.eng.title}
        </h2>
        <p className="mt-1 text-pretty text-sm text-muted-foreground">
          {c.eng.text(code, text.groups[code], engPlan.length)}
        </p>
      </div>
      <ArrowRight className="size-5 shrink-0 text-primary" />
    </Link>
  );
}

function AreaView({ area }: { area: EduAreaCode }) {
  const { model, text, c } = useCatalog();
  const Icon = areaIcon[area];
  const directions = model.directionsOf(area);
  return (
    <>
      <AreaSwitcher current={area} />
      <header className="surface relative overflow-hidden rounded-3xl bg-card px-5 py-6 sm:px-8 sm:py-8">
        <div aria-hidden="true" className={hero} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Icon className="size-7" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {c.area} · {area}
            </p>
            <h1 className="mt-1 text-pretty font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {text.areas[area].name}
            </h1>
            <p className="mt-2 max-w-3xl text-pretty text-muted-foreground">
              {text.areas[area].about}
            </p>
            <p className="mt-3 text-sm font-medium text-foreground">
              {c.directions(directions.length)} · {c.specialties(model.groupsIn(area).length)}
            </p>
          </div>
        </div>
      </header>
      {directions.map((direction) => {
        const groups = model.groupsOf(direction.code);
        return (
          <section
            key={direction.code}
            aria-labelledby={`direction-${direction.code}`}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-2">
              <h2
                id={`direction-${direction.code}`}
                className="text-pretty font-display text-lg font-bold text-foreground"
              >
                <span className="font-mono text-sm font-semibold text-primary">
                  {direction.code}
                </span>{" "}
                {text.directions[direction.code]}
              </h2>
              <span className="text-xs text-muted-foreground">
                {c.isced} {direction.isced} · {c.specialties(groups.length)}
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {groups.map((group) => (
                <li key={group.code}>
                  <GroupCard group={group} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

// The other areas, one tap away; the row scrolls sideways on a phone.
function AreaSwitcher({ current }: { current: EduAreaCode }) {
  const { model, text, c } = useCatalog();
  return (
    <nav aria-label={c.areas} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex w-max gap-2">
        {model.eduAreaCodes.map((area) => {
          const Icon = areaIcon[area];
          const active = area === current;
          return (
            <li key={area}>
              <Link
                to="/disciplines"
                search={{ area }}
                title={text.areas[area].name}
                aria-label={`${area} ${text.areas[area].name}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "press inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 font-mono text-xs font-semibold",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary",
                )}
              >
                <Icon className="size-4" />
                {area}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const fold = (value: string) => value.toLowerCase().replaceAll("ё", "е");

// The part of a name that matches the search, marked.
function Highlight({ text, query }: { text: string; query: string }) {
  const q = fold(query.trim());
  const folded = fold(text);
  const at = q && folded.length === text.length ? folded.indexOf(q) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded bg-primary/15 px-0.5 text-foreground">
        {text.slice(at, at + q.length)}
      </mark>
      {text.slice(at + q.length)}
    </>
  );
}

function GroupCard({
  group,
  query = "",
  matched = [],
}: {
  group: EduGroupEntry;
  query?: string;
  matched?: readonly EduDisciplineId[];
}) {
  const { model, text, c } = useCatalog();
  const { bd, pd } = model.keyDisciplines(group);
  const engineering = group.code === model.ENGINEERING_GROUP;
  return (
    <Link to="/disciplines" search={{ group: group.code }} className={cn(card, "p-4")}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-semibold text-primary">
          <Highlight text={group.code} query={query} />
        </span>
        {engineering && (
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
            Proto AI Engineering
          </span>
        )}
      </div>
      <h3 className="mt-2.5 text-pretty font-display text-[1.05rem] font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
        <Highlight text={text.groups[group.code]} query={query} />
      </h3>
      {query && (
        <p className="mt-1 text-xs text-muted-foreground">
          {group.dir} · <Highlight text={text.directions[group.dir]} query={query} />
        </p>
      )}
      {matched.length > 0 ? (
        <p className="mt-2 text-pretty text-sm text-foreground">
          <span className="text-muted-foreground">{c.matched}: </span>
          {matched.map((id, i) => (
            <Fragment key={id}>
              {i > 0 && ", "}
              <Highlight text={text.disciplines[id]} query={query} />
            </Fragment>
          ))}
        </p>
      ) : (
        <p className="mt-1.5 line-clamp-2 text-pretty text-sm text-muted-foreground">
          {/* Its own disciplines tell a specialty from its neighbours; the shared ones do not. */}
          {[...group.pd, ...group.bd]
            .slice(0, 4)
            .map((id) => text.disciplines[id])
            .join(" · ")}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs font-medium text-muted-foreground">
        <span>
          {c.key}: {bd.length + pd.length}
        </span>
        <ChevronRight className="size-4 shrink-0 text-primary" />
      </div>
    </Link>
  );
}

function Results({ query, onClear }: { query: string; onClear: () => void }) {
  const { model, text, c } = useCatalog();
  const matches = useMemo(() => model.searchGroups(text, query), [model, text, query]);
  if (matches.length === 0) {
    return (
      <Empty icon="🔎">
        <span aria-live="polite">{c.noResults}</span>
        <button
          type="button"
          onClick={onClear}
          className="press font-semibold text-primary underline-offset-4 hover:underline"
        >
          {c.clear}
        </button>
      </Empty>
    );
  }
  return (
    <section aria-labelledby="catalog-results" className="space-y-4">
      <h2
        id="catalog-results"
        aria-live="polite"
        className="font-display text-lg font-bold text-foreground"
      >
        {c.results(matches.length)}
      </h2>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {matches.map((match) => (
          <li key={match.group.code}>
            <GroupCard group={match.group} query={query} matched={match.disciplines} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function GroupView({ group }: { group: EduGroupEntry }) {
  const { model, text, e, c } = useCatalog();
  const area = model.areaOf(group.dir);
  const direction = model.eduDirections.find((item) => item.code === group.dir);
  const { bd, pd } = model.keyDisciplines(group);
  const rows = useMemo(() => model.groupPlan(group), [model, group]);
  const engineering = group.code === model.ENGINEERING_GROUP;
  return (
    <>
      <header className="surface relative overflow-hidden rounded-3xl bg-card px-5 py-6 sm:px-8 sm:py-8">
        <div aria-hidden="true" className={hero} />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-primary px-2.5 py-1 font-mono text-sm font-bold text-primary-foreground">
              {group.code}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {c.group}
            </span>
          </div>
          <h1 className="mt-3 text-pretty font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {text.groups[group.code]}
          </h1>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-[1fr_1fr_auto]">
            <Fact label={c.area}>
              <Link
                to="/disciplines"
                search={{ area }}
                className="press text-primary underline-offset-4 hover:underline"
              >
                {area} · {text.areas[area].name}
              </Link>
            </Fact>
            <Fact label={c.direction}>
              {group.dir} · {text.directions[group.dir]}
            </Fact>
            {direction && <Fact label={c.isced}>{direction.isced}</Fact>}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
              {e.years.credits(model.eduStructure.total)}
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-foreground">
              {c.disciplines(rows.length)}
            </span>
          </div>
        </div>
      </header>
      {group.integrated && <Note>{c.integrated}</Note>}
      {engineering && <EngineeringBlock />}
      <KeyDisciplines bd={bd} pd={pd} />
      <PlanSection rows={rows} />
      <div className="grid gap-4 lg:grid-cols-2">
        <StructureCard />
        <Sources
          keys={[
            "classifier",
            "registry",
            "order",
            "standard",
            ...(group.integrated ? (["health"] as const) : []),
          ]}
        />
      </div>
    </>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-muted/50 px-3 py-2.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-pretty font-medium text-foreground">{children}</dd>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-pretty text-sm text-foreground">
      <Info className="mt-0.5 size-4 shrink-0 text-primary" />
      <span>{children}</span>
    </p>
  );
}

function EngineeringBlock() {
  const { model, text, c } = useCatalog();
  const [open, setOpen] = useState(false);
  const code = model.ENGINEERING_GROUP;
  return (
    <section
      aria-labelledby="catalog-engineering"
      className="surface relative overflow-hidden rounded-2xl bg-card p-5 sm:p-6"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-primary" />
      <div className="flex gap-4">
        <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground sm:grid">
          <BookOpenCheck className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="catalog-engineering" className="font-display text-lg font-bold text-foreground">
            {c.eng.title}
          </h2>
          <p className="mt-1 max-w-3xl text-pretty text-sm text-muted-foreground">
            {c.eng.text(code, text.groups[code], engPlan.length)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              className="press"
              aria-expanded={open}
              aria-controls="catalog-engineering-list"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? c.eng.hide : c.eng.show}
              <ChevronDown
                className={cn("transition-transform duration-150", open && "rotate-180")}
              />
            </Button>
            <Button asChild variant="outline" className="press">
              <Link to="/engineering">
                {c.eng.open}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div id="catalog-engineering-list" hidden={!open} className="mt-6">
        {open && (
          <Suspense fallback={<Skeleton className="h-72 w-full rounded-2xl" />}>
            <EngineeringDisciplines />
          </Suspense>
        )}
      </div>
    </section>
  );
}

function CycleBadge({ cycle }: { cycle: EngCycle }) {
  const { e } = useCatalog();
  return (
    <span
      title={e.cycleName[cycle]}
      className={cn(
        "inline-flex min-w-10 shrink-0 justify-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
        cycleTone[cycle],
      )}
    >
      {e.cycle[cycle]}
    </span>
  );
}

function KeyDisciplines({
  bd,
  pd,
}: {
  bd: readonly EduDisciplineId[];
  pd: readonly EduDisciplineId[];
}) {
  const { text, c } = useCatalog();
  const lists = [
    ["bd", bd],
    ["pd", pd],
  ] as const;
  return (
    <section aria-labelledby="catalog-key" className="space-y-3">
      <h2
        id="catalog-key"
        className="font-display text-xl font-bold tracking-tight text-foreground"
      >
        {c.key}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {lists.map(([cycle, ids]) => (
          <div key={cycle} className="surface rounded-2xl bg-card p-5">
            <h3 className="flex items-center gap-2 font-display font-semibold text-foreground">
              <CycleBadge cycle={cycle} />
              {c[cycle]}
              <span className="ml-auto text-xs font-medium text-muted-foreground">
                {c.disciplines(ids.length)}
              </span>
            </h3>
            <ul className="mt-3 space-y-2">
              {ids.map((id) => (
                <li key={id} className="flex gap-2.5 text-pretty text-sm text-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {text.disciplines[id]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlanSection({ rows }: { rows: readonly EduRow[] }) {
  const { model, e, c } = useCatalog();
  return (
    <section aria-labelledby="catalog-plan" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <h2
            id="catalog-plan"
            className="font-display text-xl font-bold tracking-tight text-foreground"
          >
            {c.plan}
          </h2>
          <p className="mt-1 max-w-3xl text-pretty text-sm text-muted-foreground">{c.planNote}</p>
        </div>
        <span className="shrink-0 text-sm font-medium text-muted-foreground">
          {c.planCredits(model.planCredits(rows), model.eduStructure.total)}
        </span>
      </div>
      <Legend />
      <div className="space-y-4">
        {years.map((year) => (
          <div key={year} className="surface overflow-hidden rounded-2xl bg-card">
            <h3 className="border-b border-border bg-muted/40 px-5 py-3 font-display font-semibold text-foreground">
              {e.years.tab(year)}
            </h3>
            <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              {[year * 2 - 1, year * 2].map((semester) => (
                <div key={semester} className="px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {e.years.semester(semester)}
                  </p>
                  <ul className="mt-1 divide-y divide-border">
                    {rows
                      .filter((row) => row.semesters[0] === semester)
                      .map((row) => (
                        <PlanRow key={row.id} row={row} />
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlanRow({ row }: { row: EduRow }) {
  const { text, e, c } = useCatalog();
  const first = row.semesters[0];
  const last = row.semesters[row.semesters.length - 1];
  return (
    <li className="flex items-start gap-3 py-2.5">
      <CycleBadge cycle={row.cycle} />
      <span className="min-w-0 flex-1 text-pretty text-sm leading-snug text-foreground">
        {text.disciplines[row.id]}
        {first !== last && (
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {c.semesters(`${first}–${last}`)}
          </span>
        )}
      </span>
      <span className="shrink-0 whitespace-nowrap text-right text-xs text-muted-foreground">
        <abbr title={e.component[row.component]} className="no-underline">
          {c.componentShort[row.component]}
        </abbr>
        {" · "}
        <span className="font-semibold tabular-nums text-foreground">
          {e.years.credits(row.credits)}
        </span>
      </span>
    </li>
  );
}

function Legend() {
  const { e, c } = useCatalog();
  return (
    <div className="rounded-2xl bg-muted/50 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {c.legend}
      </p>
      <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        {cycles.map((cycle) => (
          <div key={cycle} className="flex items-center gap-1.5">
            <dt>
              <CycleBadge cycle={cycle} />
            </dt>
            <dd>{e.cycleName[cycle]}</dd>
          </div>
        ))}
        {components.map((component) => (
          <div key={component} className="flex items-center gap-1.5">
            <dt className="font-semibold text-foreground">{c.componentShort[component]}</dt>
            <dd>{e.component[component]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function StructureCard() {
  const { model, e, c } = useCatalog();
  const { ood, bdpd, ia, total } = model.eduStructure;
  const parts = [
    { key: "ood", credits: ood, tone: "bg-primary/35" },
    { key: "bdpd", credits: bdpd, tone: "bg-primary" },
    { key: "ia", credits: ia, tone: "bg-success" },
  ] as const;
  return (
    <section aria-labelledby="catalog-structure" className="surface rounded-2xl bg-card p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="catalog-structure" className="font-display text-lg font-bold text-foreground">
          {c.structure}
        </h2>
        <span className="shrink-0 font-display text-lg font-extrabold tabular-nums text-primary">
          {e.years.credits(total)}
        </span>
      </div>
      <p className="mt-1 text-pretty text-sm text-muted-foreground">{c.structureNote}</p>
      {/* Widths by flex-grow: the credits themselves, so no rounding reaches the styles. */}
      <div aria-hidden="true" className="mt-5 flex h-3.5 gap-0.5 overflow-hidden rounded-full">
        {parts.map((part) => (
          <span
            key={part.key}
            className={cn("basis-0", part.tone)}
            style={{ flexGrow: part.credits }}
          />
        ))}
      </div>
      <dl className="mt-4 space-y-2.5">
        {parts.map((part) => (
          <div key={part.key} className="flex items-center gap-3 text-sm">
            <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-sm", part.tone)} />
            <dt className="min-w-0 flex-1 text-muted-foreground">{c.parts[part.key]}</dt>
            <dd className="shrink-0 font-semibold tabular-nums text-foreground">
              {e.years.credits(part.credits)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function OodCard() {
  const { model, text, e, c } = useCatalog();
  return (
    <section aria-labelledby="catalog-ood" className="surface rounded-2xl bg-card p-5 sm:p-6">
      <h2 id="catalog-ood" className="font-display text-lg font-bold text-foreground">
        {c.ood}
      </h2>
      <p className="mt-1 text-pretty text-sm text-muted-foreground">{c.oodNote}</p>
      <ul className="mt-3 divide-y divide-border">
        {model.eduOod.map((row) => (
          <li key={row.id} className="flex items-start justify-between gap-3 py-2 text-sm">
            <span className="min-w-0 text-pretty text-foreground">{text.disciplines[row.id]}</span>
            <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">
              <abbr title={e.component[row.component]} className="no-underline">
                {c.componentShort[row.component]}
              </abbr>
              {" · "}
              <span className="font-semibold tabular-nums text-foreground">
                {e.years.credits(row.credits)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sources({ keys }: { keys: readonly SourceKey[] }) {
  const { c, locale } = useCatalog();
  const lang = locale === "kk" ? "kaz" : "rus";
  const href = (key: SourceKey) =>
    key === "registry"
      ? "https://epvo.kz/"
      : `https://adilet.zan.kz/${lang}/docs/${adiletDocs[key]}`;
  return (
    <section
      aria-labelledby="catalog-sources"
      className="rounded-2xl border border-dashed border-border p-5 sm:p-6"
    >
      <h2 id="catalog-sources" className="font-display text-lg font-bold text-foreground">
        {c.sources.title}
      </h2>
      <p className="mt-1 text-pretty text-sm text-muted-foreground">{c.sources.note}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {keys.map((key) => (
          <li key={key}>
            <a
              href={href(key)}
              target="_blank"
              rel="noreferrer"
              className="text-pretty text-primary underline-offset-4 hover:underline"
            >
              {c.sources[key]}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CatalogSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <Skeleton className="h-72 w-full rounded-3xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Skeleton key={item} className="h-48 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

function CatalogError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const { lms } = useI18n();
  const c = lms.engineering.catalog;
  return (
    <Empty icon="📡">
      {c.failed}
      <Button
        type="button"
        className="press"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        {c.retry}
      </Button>
    </Empty>
  );
}
