import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Clock,
  ExternalLink,
  Flag,
  Languages,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

import { AiLevelBadge } from "@/components/lms/campus-ui";
import { EngPageSkeleton } from "@/components/lms/eng-skeleton";
import { Markdown } from "@/components/lms/markdown";
import { studioModules } from "@/content/ai-studio";
import { useI18n } from "@/lib/i18n";
import { studioLessonState, studioMinutes, studioProgress } from "@/lib/studio";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/ai-studio/")({
  // Rendered in the browser only: the course's plans and text load per language (lib/studio-load.ts)
  // and never reach the server bundle. The import is dynamic for the same reason.
  ssr: false,
  pendingComponent: EngPageSkeleton,
  loader: async ({ context }) => {
    const { loadStudio } = await import("@/lib/studio-load");
    return loadStudio(context.locale);
  },
  head: ({ match }) => {
    const s = lmsStrings[match.context.locale].studio;
    return {
      meta: [
        { title: `${s.title} | Proto AI` },
        { name: "description", content: s.description },
        { property: "og:title", content: s.title },
      ],
    };
  },
  component: StudioCoursePage,
});

function StudioCoursePage() {
  const { plans, text, sources } = Route.useLoaderData();
  const { lms } = useI18n();
  const s = lms.studio;
  const e = lms.engineering;
  const { progress, hydrated } = useLms();
  const state = studioProgress(progress.steps, plans);
  const byId = new Map(plans.map((plan) => [plan.id, plan]));
  const target = state.next ?? plans[0];
  const share = state.total ? Math.round((state.done / state.total) * 100) : 0;
  const reveal = cn("transition-opacity duration-150", hydrated ? "opacity-100" : "opacity-0");
  let number = 0;

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{s.eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground">
          {s.title}
        </h1>
        <Markdown
          text={text.intro}
          className="mt-4 max-w-3xl text-pretty leading-relaxed text-muted-foreground"
        />
        <div className="mt-5 flex flex-wrap gap-2 text-sm text-foreground">
          <Chip icon={<BookOpenCheck className="size-4" />}>{s.lessons(plans.length)}</Chip>
          <Chip icon={<Layers3 className="size-4" />}>{s.modules(studioModules.length)}</Chip>
          <Chip icon={<Clock className="size-4" />}>
            {s.hours(Math.round(studioMinutes(plans) / 60))}
          </Chip>
          <Chip icon={<Languages className="size-4" />}>{s.languages}</Chip>
        </div>
        {target && (
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link
              to="/ai-studio/$lessonId"
              params={{ lessonId: target.id }}
              className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {hydrated && !state.next ? s.finished : hydrated && state.done > 0 ? s.continue : s.start}
              {hydrated && state.next && state.done > 0 && `: ${text.lessons[target.id]?.title ?? ""}`}
              <ArrowRight className="size-4" />
            </Link>
            <span className={cn("flex items-center gap-3 text-sm text-muted-foreground", reveal)}>
              <span className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                <span className="block h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
              </span>
              {s.done(state.done, state.total)}
            </span>
          </div>
        )}
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="space-y-6">
          {studioModules.map((module, m) => (
            <section
              key={module.id}
              aria-labelledby={`module-${module.id}`}
              className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {s.module(m + 1)} · {s.levels[module.level]}
              </p>
              <h2
                id={`module-${module.id}`}
                className="mt-1 font-display text-xl font-bold tracking-[-0.01em] text-foreground"
              >
                {text.modules[m]?.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{text.modules[m]?.summary}</p>
              <ol className="mt-4 space-y-1">
                {module.lessons.map(([id]) => {
                  const plan = byId.get(id);
                  if (!plan) return null;
                  number += 1;
                  const done = hydrated && studioLessonState(progress.steps, plan).done;
                  return (
                    <li key={id}>
                      <Link
                        to="/ai-studio/$lessonId"
                        params={{ lessonId: id }}
                        className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/60"
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums",
                            done
                              ? "border-success bg-success text-white"
                              : "border-border text-muted-foreground",
                          )}
                        >
                          {done ? <Check className="size-3.5" strokeWidth={3} /> : number}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium leading-snug text-foreground group-hover:text-primary">
                            {text.lessons[id]?.title}
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            <span>{e.course.minutes(plan.minutes)}</span>
                            <span>{s.tasks(plan.practice.length)}</span>
                            {plan.kind === "project" && (
                              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                                <Flag className="size-3" />
                                {s.project}
                              </span>
                            )}
                            <AiLevelBadge level={plan.ai} />
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-foreground">
              <ShieldCheck className="size-4 text-primary" />
              {s.practiceTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {s.practice.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/60" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <h2 className="font-display text-base font-bold text-foreground">{s.sources}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{s.sourcesNote}</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  >
                    {source.title}
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1">
      <span className="text-primary">{icon}</span>
      {children}
    </span>
  );
}
