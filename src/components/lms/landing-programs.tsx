import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Program = ReturnType<typeof useI18n>["lms"]["landing"]["programs"]["items"][number];

const cta =
  "press inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors duration-150 ease-out";

/**
 * The fork after the hero: the same method leads humanities students to a prototype in one
 * course and technical students to production over four years.
 */
export function Programs({ frame }: { frame: string }) {
  const { lms, content } = useI18n();
  const p = lms.landing.programs;
  // The strings always hold exactly the two programs.
  const [course, engineering] = p.items as [Program, Program];

  return (
    <section id="programs" className={cn(frame, "pt-16 lg:pt-24")}>
      <p className="text-sm font-semibold text-primary">{p.eyebrow}</p>
      <h2 className="type-title mt-2 text-foreground">{p.title}</h2>
      <p className="type-lead mt-5 max-w-[60ch] text-muted-foreground">{p.lead}</p>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Card
          program={course}
          className="surface-sheet bg-squared bg-paper [--paper-line:var(--paper-line-soft)]"
          track={content.courseModules.map((mod) => mod.code)}
          action={
            <Link
              to="/course"
              className={cn(cta, "bg-primary text-primary-foreground hover:bg-primary/90")}
            >
              {course.cta}
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          }
        />
        <Card
          program={engineering}
          className="surface bg-card"
          track={lms.landing.path.years.map((year) => year.level)}
          action={
            <Link
              to="/engineering"
              className={cn(cta, "bg-secondary text-secondary-foreground hover:bg-accent")}
            >
              {engineering.cta}
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          }
        />
      </div>
    </section>
  );
}

function Card({
  program,
  className,
  track,
  action,
}: {
  program: Program;
  className: string;
  track: string[];
  action: ReactNode;
}) {
  return (
    <article className={cn("flex flex-col rounded-[14px] p-6 sm:p-8", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold text-primary">{program.tag}</p>
        <p className="text-sm text-muted-foreground">{program.duration}</p>
      </div>
      <p className="mt-4 font-hand text-[1.75rem] font-bold leading-none text-pen">
        {program.name}
      </p>
      <h3 className="type-heading mt-2 text-foreground">{program.title}</h3>
      <p className="type-body mt-3 text-muted-foreground">{program.text}</p>

      {/* The route at a glance: five modules for the course, four maturity levels for the years. */}
      <ol className="mt-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
        {track.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            {i > 0 && <ArrowRight aria-hidden size={12} className="text-muted-foreground" />}
            <span
              className={cn(
                "rounded-full px-2.5 py-1",
                i === track.length - 1
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>

      <ol className="mt-6 space-y-2">
        {program.points.map((point, i) => (
          <li key={point} className="flex items-baseline gap-3">
            <span className="font-hand text-[1.375rem] font-bold leading-none text-pen">
              {i + 1})
            </span>
            <span className="type-small text-foreground">{point}</span>
          </li>
        ))}
      </ol>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
        <p className="flex items-center gap-2 type-small font-semibold text-foreground">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            className="size-4 shrink-0 text-approved"
          >
            <path
              d="M3 13 L9 19 L21 5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {program.result}
        </p>
        {action}
      </div>
    </article>
  );
}
