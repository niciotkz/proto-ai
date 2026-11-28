import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Compass,
  Factory,
  Layers,
  Route as RouteIcon,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";

import { RouteView } from "@/components/lms/eng-course";
import { StrandDot, sectionClass, useEngineering } from "@/components/lms/engineering-ui";
import { engDomains, engPlan, engTracks, engYears } from "@/content/engineering-plan";
import { projectItems, projectTheoryCount, yearOf } from "@/lib/engineering";
import { cn } from "@/lib/utils";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/engineering/project")({
  head: ({ match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    return {
      meta: [{ title: e.meta.project }, { name: "description", content: e.project.lead }],
    };
  },
  component: ProjectPage,
});

const byTrackPlans = engPlan.filter((plan) => plan.byTrack);

function ProjectPage() {
  const { e, text, profile, choose, signedIn, hydrated } = useEngineering();
  const total = projectTheoryCount(text, profile);
  const ready = hydrated && (profile.track || profile.domain);

  return (
    <div className="space-y-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{text.name}</p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground">
          {e.project.title}
        </h1>
        <p className="mt-2.5 max-w-[65ch] text-pretty text-muted-foreground sm:text-lg">
          {e.project.lead}
        </p>
      </header>

      <section aria-labelledby="eng-track">
        <h2 id="eng-track" className={sectionClass()}>
          <Compass className="size-5 shrink-0 text-primary" />
          {e.project.track}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{e.project.trackNote}</p>
        <div role="radiogroup" className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {engTracks.map((track) => {
            const t = text.tracks[track];
            const active = hydrated && profile.track === track;
            return (
              <button
                key={track}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => void choose("track", track)}
                className={cn(
                  "press relative rounded-2xl p-5 text-left transition-colors duration-150",
                  active
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "bg-card shadow-[var(--shadow-card)] hover:bg-secondary/60",
                )}
              >
                {active && <Check className="absolute right-4 top-4 size-5" strokeWidth={3} />}
                <span className="block pr-6 font-display text-lg font-bold">{t.name}</span>
                <span
                  className={cn(
                    "mt-1 block text-pretty text-sm",
                    active ? "text-primary-foreground/85" : "text-muted-foreground",
                  )}
                >
                  {t.text}
                </span>
                <span
                  className={cn(
                    "mt-3 block text-xs",
                    active ? "text-primary-foreground/70" : "text-muted-foreground",
                  )}
                >
                  {e.project.examples}: {t.examples}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="eng-minor">
        <h2 id="eng-minor" className={sectionClass()}>
          <Layers className="size-5 shrink-0 text-primary" />
          {e.project.minor}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{e.project.minorNote}</p>
        <div role="radiogroup" className="mt-4 flex flex-wrap gap-2">
          {[null, ...engTracks.filter((track) => track !== profile.track)].map((track) => {
            const active = hydrated && (profile.minor ?? null) === track;
            return (
              <button
                key={track ?? "none"}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={!profile.track}
                onClick={() => void choose("minor", track)}
                className={cn(
                  "press inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 disabled:opacity-50",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground shadow-[var(--shadow-card)] hover:bg-secondary/60",
                )}
              >
                {active && <Check className="size-4" strokeWidth={3} />}
                {track ? text.tracks[track].name : e.project.noMinor}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="eng-domain">
        <h2 id="eng-domain" className={sectionClass()}>
          <Factory className="size-5 shrink-0 text-primary" />
          {e.project.domain}
        </h2>
        <div role="radiogroup" className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {engDomains.map((domain) => {
            const t = text.domains[domain];
            const active = hydrated && profile.domain === domain;
            return (
              <button
                key={domain}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => void choose("domain", domain)}
                className={cn(
                  "press relative rounded-2xl p-5 text-left transition-colors duration-150",
                  active
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "bg-card shadow-[var(--shadow-card)] hover:bg-secondary/60",
                )}
              >
                {active && <Check className="absolute right-4 top-4 size-5" strokeWidth={3} />}
                <span className="block pr-6 font-display text-lg font-bold">{t.name}</span>
                <span
                  className={cn(
                    "mt-1 block text-pretty text-sm",
                    active ? "text-primary-foreground/85" : "text-muted-foreground",
                  )}
                >
                  {t.text}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary/50 px-5 py-4">
          <p className="max-w-[70ch] text-pretty text-sm text-foreground">{e.project.caseText}</p>
          <button
            type="button"
            onClick={async () => {
              await choose("track", "ai");
              await choose("domain", "edu");
            }}
            className="press shrink-0 rounded-xl bg-card px-4 py-2 text-sm font-semibold text-primary shadow-[var(--shadow-card)] hover:bg-secondary"
          >
            {e.project.useCase}
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {signedIn ? e.project.savedAccount : e.project.savedLocal}
        </p>
      </section>

      <section aria-labelledby="eng-route" className="border-t border-border pt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="eng-route" className={sectionClass()}>
            <RouteIcon className="size-5 shrink-0 text-primary" />
            {e.project.routeTitle}
          </h2>
          {hydrated && profile.track && (
            <Link
              to="/engineering/roadmap"
              className="press inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-accent"
            >
              {e.project.openRoute}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        {hydrated && profile.track ? (
          <div className="mt-5 animate-in fade-in duration-150">
            <RouteView />
          </div>
        ) : (
          <p className="mt-3 text-muted-foreground">{e.project.pickMajor}</p>
        )}
      </section>

      <section aria-labelledby="eng-theory" className="border-t border-border pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="eng-theory" className={sectionClass()}>
            <Sparkles className="size-5 shrink-0 text-primary" />
            {e.project.theory}
          </h2>
          {ready && (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              {e.project.theoryCount(total)}
            </span>
          )}
        </div>
        {!ready || !(profile.track && profile.domain) ? (
          <p className="mt-3 text-muted-foreground">{e.project.pickBoth}</p>
        ) : null}
        {ready && <TheoryByYear />}
      </section>

      <Compare />
    </div>
  );
}

function TheoryByYear() {
  const { e, text, profile } = useEngineering();
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      {engYears.map(({ year }) => {
        const rows = engPlan
          .filter((plan) => yearOf(plan) === year)
          .map((plan) => ({ plan, items: projectItems(plan, text, profile) }))
          .filter((row) => row.items.length > 0);
        if (rows.length === 0) return null;
        return (
          <div key={year} className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
            <p className="font-display text-lg font-bold text-foreground">
              {e.years.tab(year)} · {text.years[year - 1]?.level}
            </p>
            <ul className="mt-3 space-y-4">
              {rows.map(({ plan, items }) => (
                <li key={plan.id}>
                  <Link
                    to="/engineering/$disciplineId"
                    params={{ disciplineId: plan.id }}
                    className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
                  >
                    <StrandDot strand={plan.strand} />
                    {text.disciplines[plan.id]?.title}
                  </Link>
                  {plan.elective && profile.track && (
                    <p className="mt-1 pl-[1.125rem] text-xs font-medium text-primary">
                      {text.tracks[profile.track].electives[plan.elective - 1]?.title}
                    </p>
                  )}
                  <ul className="mt-1 space-y-1 pl-[1.125rem]">
                    {items.map((item) => (
                      <li key={item.mark} className="text-pretty text-sm text-muted-foreground">
                        {item.kind === "domain" && item.facet && (
                          <span className="font-medium text-foreground">
                            {e.discipline.facets[item.facet]}:{" "}
                          </span>
                        )}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function Compare() {
  const { e, text, profile } = useEngineering();
  const [selected, setSelected] = useState("db");
  const d = text.disciplines[selected];
  return (
    <section aria-labelledby="eng-compare" className="border-t border-border pt-10">
      <h2 id="eng-compare" className={sectionClass()}>
        <Target className="size-5 shrink-0 text-primary" />
        {e.project.compare}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">{e.project.compareLead}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {byTrackPlans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => setSelected(plan.id)}
            className={cn(
              "press rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150",
              selected === plan.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent",
            )}
          >
            {text.disciplines[plan.id]?.short}
          </button>
        ))}
      </div>
      {d?.tracks && (
        <div
          key={selected}
          className="mt-5 grid animate-in gap-3 fade-in duration-150 sm:grid-cols-2 lg:grid-cols-3"
        >
          {engTracks.map((track) => (
            <div
              key={track}
              className={cn(
                "rounded-2xl p-4",
                track === profile.track
                  ? "bg-primary/10 ring-2 ring-primary/40"
                  : "bg-card shadow-[var(--shadow-card)]",
              )}
            >
              <p className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
                {text.tracks[track].name}
                {track === profile.track && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                    {e.project.yours}
                  </span>
                )}
              </p>
              <p className="mt-1.5 text-pretty font-medium text-foreground">{d.tracks?.[track]}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
