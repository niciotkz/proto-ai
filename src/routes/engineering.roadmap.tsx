import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { RouteView } from "@/components/lms/eng-course";
import { useEngineering } from "@/components/lms/engineering-ui";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/engineering/roadmap")({
  head: ({ match }) => {
    const e = lmsStrings[match.context.locale].engineering;
    return {
      meta: [
        { title: `${e.route.title} — Proto AI Engineering` },
        { name: "description", content: e.route.lead },
      ],
    };
  },
  component: RoutePage,
});

function RoutePage() {
  const { e, text, profile, hydrated } = useEngineering();
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{text.name}</p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-foreground">
          {e.route.title}
        </h1>
        <p className="mt-2.5 max-w-[70ch] text-pretty text-muted-foreground sm:text-lg">
          {e.route.lead}
        </p>
      </header>
      {!hydrated ? null : profile.track ? (
        <RouteView />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] p-5">
          <p className="text-pretty text-foreground">{e.route.empty}</p>
          <Link
            to="/engineering/project"
            className="press inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {e.route.choose}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
