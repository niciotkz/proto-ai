import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Mobile reads stage I, its year, then stage II and its three years; wide screens put
// the stages over the years they cover.
type Stage = ReturnType<typeof useI18n>["lms"]["landing"]["path"]["stages"][number];

const yearOrder = ["order-2", "order-4", "order-5", "order-6"];

/** One project for four years: the course builds the prototype, later disciplines layer on it. */
export function ProjectPath({ frame }: { frame: string }) {
  const { lms } = useI18n();
  const p = lms.landing.path;
  // The strings always hold exactly the two stages.
  const [first, second] = p.stages as [Stage, Stage];
  let before = 0;

  return (
    <section id="path" className={cn(frame, "py-20 lg:py-28")}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">{p.eyebrow}</p>
          <h2 className="type-title mt-2 text-foreground">{p.title}</h2>
          <p className="type-lead mt-5 max-w-[60ch] text-muted-foreground">{p.lead}</p>
        </div>
        <ol className="space-y-3">
          {p.principles.map((line, i) => (
            <li key={line} className="flex items-baseline gap-3">
              <span className="font-hand text-[1.5rem] font-bold leading-none text-pen">
                {i + 1})
              </span>
              <span className="type-body font-medium text-foreground">{line}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14 grid gap-x-5 gap-y-5 lg:grid-cols-4 lg:gap-y-8">
        <Link
          to="/course"
          className={cn(
            "order-1 surface-sheet bg-squared group press relative flex flex-col rounded-[14px] bg-paper p-6 [--paper-line:var(--paper-line-soft)] lg:order-none",
          )}
        >
          <StageHead mark={first.mark} years={first.years} />
          <h3 className="type-heading mt-3 text-foreground">{first.title}</h3>
          <p className="type-small mt-3 text-muted-foreground">{first.text}</p>
          <p className="type-small mt-4 font-semibold text-foreground">{first.result}</p>
          <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
            {first.link}
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </span>
        </Link>

        <Link
          to="/engineering"
          className={cn(
            "order-3 surface group press flex flex-col rounded-[14px] bg-card p-6 lg:order-none lg:col-span-3",
          )}
        >
          <StageHead mark={second.mark} years={second.years} />
          <h3 className="type-heading mt-3 text-foreground">{second.title}</h3>
          <p className="type-small mt-3 max-w-[70ch] text-muted-foreground">{second.text}</p>
          <p className="type-small mt-4 font-semibold text-foreground">{second.result}</p>
          <p className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-sm font-semibold text-primary">
            {p.years.map((year, i) => (
              <span key={year.level} className="flex items-center gap-2">
                {i > 0 && <ArrowRight aria-hidden size={14} strokeWidth={2} />}
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1",
                    i === 0 ? "text-muted-foreground" : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {year.level}
                </span>
              </span>
            ))}
          </p>
          <span className="flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
            {second.link}
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </span>
        </Link>

        {p.years.map((year, i) => {
          const start = before;
          before += year.layers.length;
          return (
            <article key={year.year} className={cn(yearOrder[i], "lg:order-none")}>
              {/* The maturity line runs through all four years; its dot marks this year's level. */}
              <div className="relative flex items-center gap-3">
                {i < p.years.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-1.5 right-[-1.25rem] top-1/2 hidden h-0.5 -translate-y-1/2 bg-primary/25 lg:block"
                  />
                )}
                <span className="relative size-3 shrink-0 rounded-full bg-primary ring-4 ring-background" />
                <span className="relative bg-background pr-2 font-hand text-[1.5rem] font-bold leading-none text-pen">
                  {year.year}
                </span>
                <span className="relative ml-auto rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                  {year.level}
                </span>
              </div>

              {/* Layers pile up: earlier years stay underneath, this year's land on top. */}
              <div aria-hidden className="mt-5 flex h-[5.25rem] flex-col-reverse gap-[3px]">
                {Array.from({ length: start + year.layers.length }, (_, n) => (
                  <span
                    key={n}
                    className={cn("h-1 rounded-full", n < start ? "bg-primary/20" : "bg-primary")}
                  />
                ))}
              </div>

              <p className="type-small mt-4 font-semibold text-muted-foreground">{p.layers}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {year.layers.map((layer) => (
                  <li
                    key={layer}
                    className="rounded-md bg-primary/[0.07] px-2 py-1 text-[0.8125rem] font-medium leading-snug text-foreground"
                  >
                    {layer}
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="type-small font-semibold text-muted-foreground">{p.artifact}</dt>
                  <dd className="type-small mt-0.5 text-foreground">{year.artifact}</dd>
                </div>
                <div>
                  <dt className="type-small font-semibold text-muted-foreground">{p.gate}</dt>
                  <dd className="type-small mt-0.5 flex items-baseline gap-2 text-foreground">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      className="size-4 shrink-0 translate-y-0.5 text-approved"
                    >
                      <path
                        d="M3 13 L9 19 L21 5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {year.gate}
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>

      <p className="type-small mt-10 max-w-[80ch] text-muted-foreground">{p.note}</p>
    </section>
  );
}

function StageHead({ mark, years }: { mark: string; years: string }) {
  return (
    <p className="flex items-baseline justify-between gap-3">
      <span className="font-hand text-[1.75rem] font-bold leading-none text-pen">{mark}</span>
      <span className="text-sm font-semibold text-primary">{years}</span>
    </p>
  );
}
