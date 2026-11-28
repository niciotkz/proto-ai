// Shared pieces of the Proto AI Engineering pages: the reader's programme state, the maturity
// line, check rows and discipline rows.
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

import type { EngDisciplinePlan, EngStrand } from "@/content/engineering-plan";
import { engPlan, engYears } from "@/content/engineering-plan";
import {
  disciplineProgress,
  engineeringTexts,
  gateProgress,
  levelReached,
  profileOf,
  type EngProfile,
} from "@/lib/engineering";
import { domainMark, ENG_PROFILE, minorMark, trackMark } from "@/lib/engineering-marks";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLms } from "@/lms/client";

// One hue per layer of the product, used for small marks only; the page stays blue.
export const strandHue: Readonly<Record<EngStrand, number>> = {
  spine: 258,
  track: 290,
  code: 232,
  math: 205,
  data: 180,
  interface: 320,
  platform: 215,
  ai: 275,
  quality: 150,
  trust: 25,
  market: 65,
  human: 345,
};

export const strandColor = (strand: EngStrand) => `oklch(0.6 0.15 ${strandHue[strand]})`;

export function useEngineering() {
  const { contentLocale, lms } = useI18n();
  const { progress, hydrated, setStep, status } = useLms();
  const text = engineeringTexts[contentLocale];
  const steps = progress.steps;
  const profile: EngProfile = profileOf(steps);
  const signedIn = Boolean(status.user);

  // One product type and one industry at a time. An account's server drops the previous choice
  // itself; a guest's browser does it here.
  const choose = async (kind: "track" | "minor" | "domain", id: string | null) => {
    const mark = kind === "track" ? trackMark : kind === "minor" ? minorMark : domainMark;
    const current =
      kind === "track"
        ? profile.track
        : kind === "minor"
          ? (profile.minor ?? null)
          : profile.domain;
    if (current === id) return;
    // The second direction is never the main one.
    if (kind === "minor" && id && id === profile.track) return;
    if (kind === "track" && id && profile.minor === id) {
      await setStep(ENG_PROFILE, minorMark(id as never), false);
    }
    // An account's server drops the previous choice itself; clearing and guests do it here.
    if (current && (!signedIn || !id)) {
      await setStep(ENG_PROFILE, mark(current as never), false);
    }
    if (id) await setStep(ENG_PROFILE, mark(id as never), true);
  };

  return {
    e: lms.engineering,
    text,
    steps,
    profile,
    hydrated,
    signedIn,
    setStep,
    choose,
    progressOf: (plan: EngDisciplinePlan) => disciplineProgress(plan, text, profile, steps),
    gateOf: (year: number) => gateProgress(year, text, steps),
    level: levelReached(text, steps),
  };
}

export const semestersLabel = (plan: EngDisciplinePlan) =>
  plan.semesters.length > 1
    ? `${plan.semesters[0]}–${plan.semesters[plan.semesters.length - 1]}`
    : String(plan.semesters[0]);

export function StrandDot({ strand, className }: { strand: EngStrand; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block size-2.5 shrink-0 rounded-full", className)}
      style={{ background: strandColor(strand) }}
    />
  );
}

export function CheckRow({
  checked,
  onToggle,
  children,
  hint,
  disabled,
}: {
  checked: boolean;
  onToggle: (next: boolean) => void;
  children: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "group flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/60",
        disabled && "cursor-default opacity-60 hover:bg-transparent",
      )}
    >
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onToggle(event.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
          checked ? "border-success bg-success text-white" : "border-border bg-card",
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-pretty text-[0.95rem] leading-6",
            checked ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {children}
        </span>
        {hint && <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>}
      </span>
    </label>
  );
}

// Prototype → MVP → Beta → Production, with the reader's position after the gates passed.
export function MaturityLine({ level }: { level: number }) {
  const { e, text } = useEngineering();
  return (
    <ol className="grid grid-cols-4 gap-2">
      {text.years.map((year, i) => {
        const passed = i < level;
        const current = i === level;
        return (
          <li key={year.level} className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  passed ? "bg-success" : current ? "bg-primary" : "bg-primary/15",
                )}
              />
            </div>
            <p className="mt-2 truncate text-sm font-semibold text-foreground">{year.level}</p>
            <p className="text-xs text-muted-foreground">
              {e.years.trl(engYears[i]?.trl ?? "")}
              {current && <span className="ml-1.5 font-semibold">· {e.hero.here}</span>}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export function KindBadge({ plan }: { plan: EngDisciplinePlan }) {
  const { e } = useEngineering();
  if (plan.kind === "course") return null;
  return (
    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
      {e.kind[plan.kind]}
    </span>
  );
}

export function DisciplineRow({ plan }: { plan: EngDisciplinePlan }) {
  const { e, text, progressOf, hydrated } = useEngineering();
  const t = text.disciplines[plan.id];
  const p = progressOf(plan);
  const started = p.done > 0;
  const credits = plan.credits / plan.semesters.length;
  return (
    <Link
      to="/engineering/$disciplineId"
      params={{ disciplineId: plan.id }}
      className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-secondary/70"
    >
      <StrandDot strand={plan.strand} className="mt-2" />
      <span className="min-w-0 flex-1">
        <span className="block text-pretty font-medium leading-6 text-foreground">{t?.title}</span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span>{e.years.credits(credits)}</span>
          <KindBadge plan={plan} />
        </span>
      </span>
      <span
        className={cn(
          "mt-0.5 flex shrink-0 items-center gap-1 text-xs tabular-nums transition-opacity duration-150",
          hydrated ? "opacity-100" : "opacity-0",
          p.layer
            ? "font-semibold text-success"
            : started
              ? "text-primary"
              : "text-muted-foreground",
        )}
      >
        {p.layer && <Check className="size-3.5" strokeWidth={3} />}
        {p.done}/{p.total}
      </span>
    </Link>
  );
}

export function sectionClass() {
  return "flex items-center gap-2 font-display text-lg font-bold tracking-[-0.01em] text-foreground";
}

export const programDisciplines = engPlan;
