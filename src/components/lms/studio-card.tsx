// The catalog card of «Google AI Studio: от новичка до профи», a course of the platform itself: it is
// not a row of the campus database, so it shows whatever the catalog's backend says.
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Languages, Layers3, Sparkles } from "lucide-react";

import { studioLessonIds, studioModules } from "@/content/ai-studio";
import { useI18n } from "@/lib/i18n";

import { AiLevelBadge, courseGradient } from "./campus-ui";

export function StudioCourseCard() {
  const { lms } = useI18n();
  const s = lms.studio;
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        to="/ai-studio"
        className="relative block h-28 overflow-hidden"
        style={{ background: courseGradient(214) }}
      >
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="relative flex h-full flex-col justify-between p-4 text-white">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-white/85">
            <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono">AIS-101</span>
            <span className="flex items-center gap-1 rounded-md bg-white/20 px-1.5 py-0.5">
              <Sparkles className="size-3" />
              {s.eyebrow}
            </span>
          </span>
          <span className="line-clamp-2 font-display text-lg font-bold leading-tight">{s.title}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="line-clamp-3 text-sm text-muted-foreground">{s.description}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpenCheck className="size-3.5" />
            {s.lessons(studioLessonIds.length)}
          </span>
          <span className="flex items-center gap-1">
            <Layers3 className="size-3.5" />
            {s.modules(studioModules.length)}
          </span>
          <span className="flex items-center gap-1">
            <Languages className="size-3.5" />
            {s.languages}
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Link
            to="/ai-studio"
            className="press inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {s.open}
            <ArrowRight className="size-4" />
          </Link>
          <AiLevelBadge level={4} />
        </div>
      </div>
    </div>
  );
}
