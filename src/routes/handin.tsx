import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Cloud,
  ExternalLink,
  FileText,
  Github,
  Loader2,
  Pencil,
  PartyPopper,
  Presentation,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { Ring } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAction } from "@/lms/client";
import { formatDay } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { handinCount, handinItems, handinUrlOk, type Handin, type HandinItem } from "@/lms/handin";
import { rpc } from "@/lms/rpc";

export const Route = createFileRoute("/handin")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("library.handin"),
  head: ({ match }) => ({
    meta: [{ title: `${match.context.locale === "kk" ? "АБ2 жобасы" : "Проект к РК2"} | Proto AI` }],
  }),
  component: HandinPage,
});

const icons: Record<HandinItem, LucideIcon> = {
  github: Github,
  deploy: Cloud,
  slides: Presentation,
  video: Video,
  report: FileText,
};

// "https://github.com/a/b/" → "github.com/a/b": the link as a person reads it.
const shortLink = (url: string) => url.replace(/^https:\/\//, "").replace(/\/$/, "");

function HandinPage() {
  const { lms, locale } = useI18n();
  const h = lms.handin;
  const [handin, setHandin] = useState<Handin>(Route.useLoaderData());
  const done = handinCount(handin);
  const total = handinItems.length;
  const ready = done === total;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-mesh p-6 text-white shadow-lg sm:p-8">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{h.eyebrow}</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="text-gradient">{h.title}</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/75">{h.subtitle}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
              {lms.campus.periods.rk2} · {h.deadline}
            </span>
          </div>
          <Ring
            value={done / total}
            size={128}
            stroke={11}
            tone={ready ? "var(--success)" : "var(--primary)"}
            className="shrink-0 self-center"
          >
            <span className="font-display text-3xl font-bold text-white">
              {done}
              <span className="text-lg text-white/60">/{total}</span>
            </span>
            <span className="text-[11px] uppercase tracking-wider text-white/60">{h.progress}</span>
          </Ring>
        </div>
        <div className="relative mt-6 flex gap-1.5" aria-hidden>
          {handinItems.map((item) => (
            <span
              key={item}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                handin[item] ? (ready ? "bg-success" : "bg-primary") : "bg-white/15",
              )}
            />
          ))}
        </div>
      </section>

      {ready ? (
        <div className="flex items-start gap-3 rounded-2xl border border-success/30 bg-success/10 p-4">
          <PartyPopper className="mt-0.5 size-5 shrink-0 text-success" />
          <div>
            <p className="font-semibold text-foreground">{h.ready}</p>
            <p className="text-sm text-muted-foreground">{h.readyText}</p>
          </div>
        </div>
      ) : (
        <p className="text-sm font-medium text-muted-foreground">{h.left(total - done)}</p>
      )}

      <ol className="relative space-y-3">
        <span className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-border" aria-hidden />
        {handinItems.map((item, index) => (
          <HandinRow key={item} item={item} index={index} value={handin[item]} onSaved={setHandin} />
        ))}
      </ol>

      {handin.updatedAt && (
        <p className="text-center text-xs text-muted-foreground">{h.updated(formatDay(handin.updatedAt, locale))}</p>
      )}
    </div>
  );
}

function HandinRow({
  item,
  index,
  value,
  onSaved,
}: {
  item: HandinItem;
  index: number;
  value: string;
  onSaved: (handin: Handin) => void;
}) {
  const { lms } = useI18n();
  const h = lms.handin;
  const text = h.items[item];
  const Icon = icons[item];
  const run = useAction();
  const [editing, setEditing] = useState(!value);
  const [draft, setDraft] = useState(value);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const filled = Boolean(value);

  async function save(url: string) {
    // A link pasted without the scheme ("math-agent.workers.dev") gets https:// added.
    const typed = url.trim();
    const clean = typed && !/^[a-z]+:\/\//i.test(typed) ? `https://${typed}` : typed;
    if (clean && !handinUrlOk(item, clean)) {
      setError(item === "github" ? h.badGithub : h.badLink);
      return;
    }
    setBusy(true);
    setError(null);
    const result = await run(() => rpc("library.saveHandin", { item, url: clean }), clean ? h.saved : undefined);
    setBusy(false);
    if (result) {
      onSaved(result);
      setDraft(clean);
      setEditing(!clean);
    }
  }

  return (
    <li
      className={cn(
        "surface relative flex gap-4 rounded-2xl border bg-card p-4 shadow-sm transition-colors sm:p-5",
        filled ? "border-primary/30" : "border-border",
      )}
    >
      <span
        className={cn(
          "relative z-10 grid size-11 shrink-0 place-items-center rounded-xl transition-colors",
          filled ? "bg-primary text-primary-foreground" : "bg-secondary text-primary",
        )}
      >
        {filled ? <Check className="size-5" /> : <Icon className="size-5" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono text-xs text-muted-foreground">{index + 1}</span>
          <h2 className="font-display text-base font-semibold text-foreground">{text.title}</h2>
          <span
            className={cn(
              "ml-auto rounded-full px-2 py-0.5 text-[11px] font-medium",
              filled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
            )}
          >
            {filled ? h.done : h.todo}
          </span>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{text.hint}</p>

        {filled && !editing ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-primary hover:underline"
            >
              <ExternalLink className="size-3.5 shrink-0" />
              <span className="truncate">{shortLink(value)}</span>
            </a>
            <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
              <Pencil />
              {h.edit}
            </Button>
          </div>
        ) : (
          <form
            className="mt-3 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              void save(draft);
            }}
          >
            <input
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={draft}
              placeholder={text.placeholder}
              aria-label={text.title}
              aria-invalid={Boolean(error)}
              onChange={(event) => {
                setDraft(event.target.value);
                setError(null);
              }}
              className={cn(
                "h-10 min-w-0 flex-1 rounded-xl border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20",
                error ? "border-destructive" : "border-input",
              )}
            />
            <div className="flex gap-2">
              <Button type="submit" className="press h-10 rounded-xl" disabled={busy || !draft.trim()}>
                {busy ? <Loader2 className="animate-spin" /> : <Check />}
                {h.save}
              </Button>
              {filled && (
                <>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-10 rounded-xl"
                    onClick={() => {
                      setDraft(value);
                      setError(null);
                      setEditing(false);
                    }}
                  >
                    {h.cancel}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-10 rounded-xl text-muted-foreground"
                    disabled={busy}
                    onClick={() => void save("")}
                    aria-label={h.clear}
                    title={h.clear}
                  >
                    <X />
                  </Button>
                </>
              )}
            </div>
          </form>
        )}
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    </li>
  );
}
