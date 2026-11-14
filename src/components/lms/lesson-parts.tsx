import { ArrowDown, Clock } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export type Part = {
  key: string;
  // What the reader does in this part: understand, see the example, check, do.
  label: string;
  title: string;
  minutes: number | null;
  body: ReactNode;
};

// A stage in short parts, one opened at a time: a screen holds one idea, and the reader sets
// the pace. A part that was opened stays in view, so nothing has to be kept in the head.
export function Parts({
  parts,
  open,
}: {
  parts: Part[];
  // A stage already taken shows all its parts at once.
  open: boolean;
}) {
  const { t } = useI18n();
  const f = t.lesson.flow;
  const [shown, setShown] = useState(1);
  const last = useRef<HTMLLIElement>(null);
  const visible = open ? parts.length : Math.min(shown, parts.length);
  const next = parts[visible];

  // The part just opened comes to the top of the screen.
  const revealed = useRef(shown);
  useEffect(() => {
    if (revealed.current === shown) return;
    revealed.current = shown;
    last.current?.scrollIntoView({ block: "start" });
  }, [shown]);

  return (
    <ol className="space-y-7">
      {parts.slice(0, visible).map((part, i) => (
        <li key={part.key} ref={i === visible - 1 ? last : null} className="deck-rise scroll-mt-24">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-semibold uppercase tracking-wide text-primary">
              {i + 1} / {parts.length} · {part.label}
            </span>
            {part.minutes !== null && (
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="size-3.5" />
                {f.readTime(part.minutes)}
              </span>
            )}
          </p>
          <h3 className="mt-2 font-display text-lg font-semibold text-foreground">{part.title}</h3>
          <div className="mt-3">{part.body}</div>
        </li>
      ))}
      {next && (
        <li>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShown(visible + 1)}
            className="h-auto min-h-11 w-full justify-between gap-3 whitespace-normal py-2.5 text-left sm:w-auto"
          >
            <span>
              {f.reveal}: {next.label}
              <span className="ml-2 font-normal text-muted-foreground">
                {f.partsLeft(parts.length - visible)}
              </span>
            </span>
            <ArrowDown />
          </Button>
        </li>
      )}
    </ol>
  );
}
