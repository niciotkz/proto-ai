// The slides of a lesson's own presentation in the style of /presentation: white sheets with 3D
// scenes, a road where the text has an order and a climb where it grows. `lessonArt[…].deck`
// (lesson-pictures.ts) names the scenes of every slide; the words are the slide's own
// (src/content/proto-slides.ts). Draws the kinds of slides such a lesson has and leaves the others
// to lesson-deck.tsx. The paper is white in both themes, so the colours are the deck's tokens.
// Sizes follow the deck's unit (--u: a hundredth of its width); a phone gets one column.
import { ArrowRight, Check, Home, School, X } from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { at } from "@/components/lms/deck-parts";
import { bind, Marked, Scene } from "@/components/lms/lesson-art";
import type { PictureName, SlideArt } from "@/components/lms/lesson-pictures";
import { Eyebrow } from "@/components/lms/module-deck";
import type { DeckLessonSlide } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const drawn: ReadonlySet<string> = new Set<DeckLessonSlide["kind"]>([
  "lesson-title",
  "stat",
  "points",
  "route",
  "compare",
  "formula",
  "scores",
  "timeline",
  "chain",
  "quote",
  "outcomes",
  "tasks",
  "summary",
]);

export const isArtSlide = (slide: DeckLessonSlide) => drawn.has(slide.kind);

const tile = "rounded-2xl bg-deck-accent/[0.06]";
const tilePad = "p-[clamp(0.8rem,calc(var(--u)*1.3),2rem)]";

// A glossy disc with a number.
function Disc({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "gloss flex size-[1.9em] shrink-0 items-center justify-center rounded-full font-display font-extrabold tabular-nums",
        className,
      )}
    >
      <span className="text-[0.85em]">{children}</span>
    </span>
  );
}

// The line at the bottom of a slide: the rule to remember, the result or what comes next.
function Tip({
  scene,
  label,
  children,
}: {
  scene: PictureName;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        tile,
        "deck-body flex w-fit max-w-full items-center gap-[0.9em] py-[0.5em] pr-[1.4em] pl-[1em]",
      )}
    >
      <Scene
        name={scene}
        eager
        className="h-[clamp(2rem,calc(var(--u)*3.6),5.5rem)] w-auto shrink-0"
      />
      <p className="flex min-w-0 flex-col gap-x-[0.9em] @3xl:flex-row @3xl:items-center">
        {label && (
          <span className="shrink-0 font-display font-bold text-deck-accent @3xl:border-r @3xl:border-deck-accent/30 @3xl:pr-[0.9em]">
            {label.replace(/\s*:$/, "")}
            <span className="sr-only">: </span>
          </span>
        )}
        <span className="min-w-0 font-medium text-pretty">{children}</span>
      </p>
    </div>
  );
}

function Sheet({
  slide,
  scene,
  footer,
  children,
}: {
  slide: DeckLessonSlide;
  // A scene at the end of the heading; the slide's own pictures usually say enough.
  scene?: PictureName | undefined;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="deck-slide deck-pad deck-gap relative grid flex-1 grid-rows-[auto_1fr_auto]">
      <header className={cn(scene && "@3xl:pr-[calc(var(--u)*17)]")}>
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <h3 className="deck-heading mt-[0.35em] font-display font-extrabold text-balance">
          {bind(slide.title)}
        </h3>
      </header>
      <Scene
        name={scene}
        eager
        className="absolute top-[calc(var(--u)*1.6)] right-[calc(var(--u)*2.6)] hidden h-[calc(var(--u)*13)] w-auto @3xl:block"
      />
      {/* A short slide sits in the middle of the space between the title and the bottom line. */}
      <div className="min-w-0 self-center">{children}</div>
      {footer ?? <span />}
    </div>
  );
}

// Columns of equal width on a wide deck, one column on a phone.
const columns = "grid @3xl:auto-cols-fr @3xl:grid-flow-col";

export function ArtSlide({ slide, art }: { slide: DeckLessonSlide; art: SlideArt }) {
  const { t, lms } = useI18n();
  const deck = t.module.deck;
  const rule = (text: string | undefined) =>
    text && (
      <Tip scene="rule" label={deck.rule}>
        {text}
      </Tip>
    );
  const scene = (i: number) => art.items?.[i];

  switch (slide.kind) {
    case "lesson-title":
      return (
        <div className="deck-slide deck-pad relative flex flex-1 flex-col justify-center">
          <Scene
            name={art.scene}
            eager
            className="absolute top-1/2 right-[3%] hidden h-[calc(var(--u)*42)] w-auto -translate-y-1/2 @3xl:block"
          />
          <div className="relative @3xl:max-w-[52%]">
            <Scene name={art.scene} eager className="mb-4 h-44 w-auto @3xl:hidden" />
            <Eyebrow>{slide.eyebrow}</Eyebrow>
            <h3 className="deck-title mt-[0.35em] font-display font-extrabold text-balance">
              {bind(slide.title)}
            </h3>
            <p className="deck-lead mt-[0.8em] text-pretty text-deck-muted">{slide.lead}</p>
            <ul className="deck-small mt-[clamp(1rem,calc(var(--u)*2.4),4rem)] flex flex-col gap-y-2 font-semibold @3xl:flex-row @3xl:divide-x @3xl:divide-deck-line">
              {slide.meta.map((item, i) => (
                <li
                  key={item}
                  className="deck-rise leading-snug text-balance @3xl:px-[1.1em] @3xl:first:pl-0 @3xl:last:pr-0"
                  style={at(i + 1)}
                >
                  <Marked
                    text={item}
                    value={item.match(/\d+/)?.[0]}
                    className="text-[2.1em] text-deck-accent"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "stat":
      return (
        <Sheet slide={slide} footer={slide.note && <Tip scene="bulb">{slide.note}</Tip>}>
          <div className="deck-gap grid items-center @3xl:grid-cols-2">
            <div className="deck-rise" style={at(1)}>
              <div className="flex items-end gap-[calc(var(--u)*2)]">
                <p className="font-display text-[clamp(4rem,calc(var(--u)*13),16rem)] leading-[0.85] font-extrabold tracking-[-0.05em] text-deck-accent">
                  {slide.value}
                </p>
                <Scene
                  name={art.scene}
                  eager
                  className="-mb-[2%] h-[clamp(7rem,calc(var(--u)*15),18rem)] w-auto"
                />
              </div>
              <p className="deck-lead mt-[0.9em] font-medium text-pretty">{slide.text}</p>
              <p className="deck-small mt-[0.5em] text-deck-muted">{slide.source}</p>
            </div>
            <ul className="deck-gap grid">
              {slide.facts.map((fact, i) => {
                const percent = Number(fact.value.match(/\d+/)?.[0] ?? 0);
                const open = 20 - Math.round(percent / 5);
                return (
                  <li
                    key={fact.label}
                    className={cn(
                      tile,
                      tilePad,
                      "deck-rise grid grid-cols-2 items-center gap-[1em]",
                    )}
                    style={at(i + 2)}
                  >
                    <div>
                      <p className="deck-stat font-display font-extrabold">{fact.value}</p>
                      <p className="deck-small mt-[0.45em] text-pretty text-deck-muted">
                        {fact.label}
                      </p>
                    </div>
                    {/* Twenty organisations, one for every 5%: the grey ones have closed. */}
                    <div aria-hidden className="grid grid-cols-5 gap-x-[6%] gap-y-[2px]">
                      {Array.from({ length: 20 }, (_, k) => (
                        <Scene
                          key={k}
                          name={k < open ? "open" : "closed"}
                          eager
                          className="w-full"
                        />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Sheet>
      );

    case "points":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          {slide.lead && <p className="deck-body max-w-[70ch] text-deck-muted">{slide.lead}</p>}
          <ol className={cn("deck-gap grid @3xl:grid-cols-2", slide.lead && "mt-[0.8em]")}>
            {slide.items.map((item, i) => (
              <li
                key={item.term}
                className={cn(
                  tile,
                  tilePad,
                  "deck-rise deck-body grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[1em]",
                )}
                style={at(i + 1)}
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-[0.6em] font-display text-[1.15em] leading-tight font-bold">
                    <Disc className="text-[0.85em]">{i + 1}</Disc>
                    {item.term}
                  </p>
                  <p className="mt-[0.5em] text-pretty text-deck-muted">{item.text}</p>
                </div>
                <Scene
                  name={scene(i)}
                  eager
                  className="h-[clamp(4rem,calc(var(--u)*9),11rem)] w-[clamp(4.5rem,calc(var(--u)*11),13rem)]"
                />
              </li>
            ))}
          </ol>
        </Sheet>
      );

    case "route":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          {slide.lead && (
            <p className="deck-body mb-[1em] max-w-[70ch] text-pretty text-deck-muted">
              {slide.lead}
            </p>
          )}
          {slide.current === undefined ? (
            <Road items={slide.items} scene={scene} />
          ) : (
            <Climb
              items={slide.items}
              current={slide.current}
              here={lms.engineering.hero.here}
              scene={scene}
            />
          )}
        </Sheet>
      );

    case "compare": {
      const topic = slide.rows.some((row) => row.topic);
      const line = topic
        ? "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)_calc(var(--u)*2.4)_minmax(0,8fr)]"
        : "@3xl:grid-cols-[minmax(0,1fr)_calc(var(--u)*2.4)_minmax(0,1fr)]";
      const side = (good: boolean) => (
        <div className="flex items-center gap-[calc(var(--u)*1.2)]">
          <Scene
            name={scene(good ? 1 : 0)}
            eager
            className={cn(
              "w-auto shrink-0",
              topic
                ? "h-[clamp(3.5rem,calc(var(--u)*9.5),12rem)]"
                : "h-[clamp(4rem,calc(var(--u)*11),14rem)]",
            )}
          />
          <span
            className={cn(
              "deck-lead font-display text-[1.25em] leading-tight font-extrabold",
              good ? "text-deck-accent" : "text-deck-muted",
            )}
          >
            {slide.labels[good ? 1 : 0]}
          </span>
        </div>
      );
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <div className={cn("grid grid-cols-2 gap-x-[calc(var(--u)*1.2)] @3xl:items-end", line)}>
            {topic && <span className="hidden @3xl:block" />}
            {side(false)}
            <span className="hidden @3xl:block" />
            {side(true)}
          </div>
          <ul className="deck-body mt-[0.9em] space-y-[clamp(0.35rem,calc(var(--u)*0.65),1rem)]">
            {slide.rows.map((row, i) => (
              <li
                key={row.bad}
                className={cn("deck-rise grid gap-x-[calc(var(--u)*1.2)] gap-y-1.5", line)}
                style={at(i + 1)}
              >
                {topic && (
                  <span className="self-center font-display font-bold @max-3xl:mt-2">
                    {row.topic}
                  </span>
                )}
                <span className="flex items-center gap-[0.6em] rounded-2xl rounded-bl-md bg-deck-line/45 px-[0.9em] py-[0.65em] text-deck-muted @max-3xl:mr-6">
                  <span className="sr-only">{slide.labels[0]}: </span>
                  <X aria-hidden className="size-[1.05em] shrink-0" strokeWidth={3} />
                  <span className="min-w-0">{bind(row.bad)}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="hidden size-[1.4em] self-center justify-self-center text-deck-accent @3xl:block"
                  strokeWidth={2.5}
                />
                <span className="flex items-center gap-[0.6em] rounded-2xl rounded-br-md bg-deck-accent/10 px-[0.9em] py-[0.65em] font-semibold @max-3xl:ml-6">
                  <span className="sr-only">{slide.labels[1]}: </span>
                  <Check
                    aria-hidden
                    className="size-[1.05em] shrink-0 text-deck-accent"
                    strokeWidth={3}
                  />
                  <span className="min-w-0">{bind(row.good)}</span>
                </span>
              </li>
            ))}
          </ul>
        </Sheet>
      );
    }

    case "formula":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <p className="deck-body flex flex-wrap items-center gap-[0.6em]">
            <span className="flex items-center gap-[0.4em] font-semibold text-deck-wrong">
              <X aria-hidden className="size-[1.05em]" strokeWidth={3} />
              {deck.wrong}
            </span>
            <span className="text-deck-muted line-through decoration-deck-wrong/60">
              {slide.idea}
            </span>
          </p>
          <ol className={cn(columns, "deck-gap mt-[1em]")}>
            {slide.parts.map((part, i) => (
              <li
                key={part.label}
                className={cn(
                  tile,
                  tilePad,
                  "deck-rise relative flex items-center gap-4 @3xl:flex-col @3xl:items-stretch @3xl:gap-0",
                )}
                style={at(i + 1)}
              >
                {i > 0 && <Next />}
                <Scene
                  name={scene(i)}
                  eager
                  className="h-16 w-20 shrink-0 @3xl:mb-[calc(var(--u)*1)] @3xl:h-[calc(var(--u)*10)] @3xl:w-full"
                />
                <div className="min-w-0">
                  <p className="deck-small font-semibold tracking-[0.04em] text-deck-accent uppercase">
                    {part.label}
                  </p>
                  <p className="deck-body mt-[0.35em] leading-snug font-semibold text-pretty">
                    <Marked
                      text={part.value}
                      value={/^\d/.test(part.value) ? part.value.match(/\d+/)?.[0] : null}
                      className="text-[2em] text-deck-accent"
                    />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Sheet>
      );

    case "scores":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <div className="deck-rise overflow-x-auto" style={at(1)}>
            <table className="deck-small w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr>
                  <th />
                  {slide.criteria.map((criterion) => (
                    <th
                      key={criterion}
                      scope="col"
                      className="px-[0.3em] pb-[0.7em] text-center font-semibold text-deck-muted"
                    >
                      {criterion}
                    </th>
                  ))}
                  <th scope="col" className="pb-[0.7em] pl-[0.8em] font-semibold text-deck-muted">
                    {slide.total}
                  </th>
                </tr>
              </thead>
              <tbody>
                {slide.items.map((item, row) => (
                  <tr key={item.name} className="border-t border-deck-line">
                    <th scope="row" className="py-[0.7em] pr-[0.8em]">
                      <span className="deck-body flex items-center gap-[0.8em] font-display leading-tight font-bold">
                        <Scene
                          name={scene(row)}
                          eager
                          className="h-[clamp(2.5rem,calc(var(--u)*5.6),7rem)] w-[clamp(2.5rem,calc(var(--u)*5.8),7.4rem)] shrink-0"
                        />
                        {item.name}
                      </span>
                    </th>
                    {item.scores.map((score, j) => (
                      <td key={`${item.name}-${j}`} className="px-[0.3em] text-center">
                        <span
                          className={cn(
                            "deck-body inline-flex size-[2.1em] items-center justify-center rounded-full font-display font-extrabold tabular-nums",
                            score === 2 ? "gloss" : score === 1 ? "gloss-soft" : "gloss-grey",
                          )}
                        >
                          {score}
                        </span>
                      </td>
                    ))}
                    <td className="pl-[0.8em]">
                      <span
                        className={cn(
                          "inline-flex items-center gap-[0.4em] rounded-full px-[0.9em] py-[0.35em] font-bold whitespace-nowrap",
                          item.pass
                            ? "bg-deck-accent text-deck-accent-ink"
                            : "bg-deck-line/60 text-deck-ink",
                        )}
                      >
                        {item.pass && (
                          <Check aria-hidden className="size-[1.05em]" strokeWidth={3} />
                        )}
                        {item.verdict}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Sheet>
      );

    case "timeline": {
      const parts = slide.items.map(({ time }) => {
        const [from = 0, to = 0] = (time.match(/\d+/g) ?? []).map(Number);
        // «2–10 мин» → «8 мин»
        return { length: to - from, text: time.replace(/\d+\D+\d+/, String(to - from)) };
      });
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          {/* The talk as one strip: a part is as long as it takes. */}
          <div aria-hidden className="deck-body mb-[1.1em] hidden gap-[0.35em] @3xl:flex">
            {parts.map(({ length, text }, i) => (
              <span
                key={i}
                className={cn(
                  "deck-rise flex h-[2.4em] items-center justify-center rounded-full font-display font-bold whitespace-nowrap tabular-nums",
                  i % 2 ? "gloss" : "gloss-soft text-deck-ink",
                )}
                style={{ ...at(i + 1), flexGrow: length, flexBasis: 0 } as CSSProperties}
              >
                {bind(text)}
              </span>
            ))}
          </div>
          <ol className={cn(columns, "deck-gap")}>
            {slide.items.map((item, i) => (
              <li
                key={item.time}
                className={cn(tile, tilePad, "deck-rise flex flex-col")}
                style={at(i + 2)}
              >
                <p className="deck-body flex items-center gap-[0.5em] font-semibold whitespace-nowrap text-deck-accent tabular-nums">
                  <Disc>{i + 1}</Disc>
                  {item.time}
                </p>
                <p className="deck-body mt-[0.7em] font-display text-[length:1.15em] leading-tight font-bold">
                  {item.title}
                </p>
                <p className="deck-small mt-[0.5em] text-pretty text-deck-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </Sheet>
      );
    }

    case "chain":
      return (
        <Sheet slide={slide} footer={<Tip scene="bullseye">{slide.end}</Tip>}>
          <div className="grid items-center gap-x-[calc(var(--u)*2.4)] gap-y-4 @3xl:grid-cols-[auto_minmax(0,1fr)]">
            <Scene
              name={art.scene}
              eager
              className="mx-auto h-48 w-auto @3xl:h-[calc(var(--u)*30)]"
            />
            <ol className="deck-body space-y-[clamp(0.4rem,calc(var(--u)*0.8),1.2rem)]">
              {slide.items.map((item, i) => (
                <li
                  key={item.q}
                  className={cn(
                    "deck-rise grid items-center gap-x-[1em] gap-y-[0.3em] rounded-2xl px-[0.9em] py-[0.45em] @3xl:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)]",
                    depth[Math.min(i, depth.length - 1)],
                  )}
                  style={at(i + 1)}
                >
                  <span className="flex items-center gap-[0.7em] font-display leading-tight font-bold">
                    <Disc>{i + 1}</Disc>
                    {bind(item.q)}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="hidden size-[1.3em] text-deck-accent @3xl:block"
                    strokeWidth={2.5}
                  />
                  <span className="leading-snug @max-3xl:pl-[2.6em]">{bind(item.a)}</span>
                </li>
              ))}
            </ol>
          </div>
        </Sheet>
      );

    case "quote": {
      // A part for every gap: «Когда […]», «я хочу […]», «чтобы […]». Kazakh names the aim before the
      // action, both in one clause: the parts are still three, the last two scenes change places.
      const clauses = slide.template.split(", ");
      const parts = clauses.flatMap((clause) =>
        clause.replace(/(\][^[]*) \[/g, "$1\n[").split("\n"),
      );
      const order = parts.length > clauses.length ? [0, 2, 1] : [0, 1, 2];
      return (
        <Sheet
          slide={slide}
          scene={art.scene}
          footer={slide.note && <Tip scene="bulb">{slide.note}</Tip>}
        >
          {parts.length === art.items?.length ? (
            <ol className={cn(columns, "deck-gap")}>
              {parts.map((part, i) => (
                <li
                  key={part}
                  className={cn(
                    tile,
                    tilePad,
                    "deck-rise relative flex items-center gap-4 @3xl:flex-col @3xl:gap-[calc(var(--u)*1)]",
                  )}
                  style={at(i + 1)}
                >
                  {i > 0 && <Next />}
                  <Scene
                    name={scene(order[i] ?? i)}
                    eager
                    className="h-20 w-24 shrink-0 @3xl:h-[calc(var(--u)*12)] @3xl:w-full"
                  />
                  <p className="deck-lead font-display font-bold @3xl:text-center">
                    <Template text={part} />
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="deck-lead font-display font-bold">
              <Template text={slide.template} />
            </p>
          )}
          <blockquote
            className="deck-rise deck-lead mt-[1em] rounded-r-2xl border-l-4 border-deck-accent bg-deck-card py-[0.3em] pl-[1em] font-medium text-pretty"
            style={at(4)}
          >
            {slide.quote}
          </blockquote>
        </Sheet>
      );
    }

    case "outcomes":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <ul className="grid gap-4 @3xl:grid-cols-3 @3xl:gap-[calc(var(--u)*1.6)]">
            {slide.items.map((item, i) => (
              <li
                key={item.title}
                className="deck-rise flex items-center gap-4 @3xl:flex-col @3xl:items-stretch @3xl:gap-0"
                style={at(i + 1)}
              >
                <Scene
                  name={scene(i)}
                  eager
                  className="h-20 w-20 shrink-0 @3xl:mx-auto @3xl:h-[calc(var(--u)*14)] @3xl:w-full"
                />
                <div
                  className={cn(
                    tilePad,
                    "min-w-0 flex-1 rounded-2xl border-deck-accent @3xl:rounded-t-none @3xl:border-t-[3px]",
                    item.tone === "go"
                      ? "bg-deck-accent text-deck-accent-ink"
                      : item.tone === "change"
                        ? "bg-deck-accent/10"
                        : "bg-deck-line/45 @3xl:border-deck-muted/60",
                  )}
                >
                  <p className="deck-lead font-display leading-tight font-extrabold">
                    {item.title}
                  </p>
                  <p
                    className={cn(
                      "deck-body mt-[0.5em] leading-snug text-pretty",
                      item.tone === "go" ? "opacity-95" : "text-deck-muted",
                    )}
                  >
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Sheet>
      );

    case "tasks":
      return (
        <Sheet
          slide={slide}
          scene={art.scene}
          footer={
            <Tip scene="clip" label={deck.result}>
              {slide.result}
            </Tip>
          }
        >
          <div className="deck-gap grid @3xl:grid-cols-2">
            {slide.groups.map((group, g) => (
              <section
                key={group.title}
                className={cn(tile, tilePad, "deck-rise")}
                style={at(g + 1)}
              >
                <div className="flex items-center justify-between gap-[1em]">
                  <h4 className="deck-lead flex items-center gap-[0.6em] font-display leading-tight font-bold">
                    {g === 0 ? (
                      <School aria-hidden className="size-[1.2em] shrink-0 text-deck-accent" />
                    ) : (
                      <Home aria-hidden className="size-[1.2em] shrink-0 text-deck-accent" />
                    )}
                    {group.title}
                  </h4>
                  <Scene
                    name={scene(g)}
                    eager
                    className="h-[clamp(4rem,calc(var(--u)*9.5),12rem)] w-auto shrink-0"
                  />
                </div>
                <ol className="deck-body mt-[0.6em] space-y-[0.55em]">
                  {group.items.map((item, i) => (
                    <li key={item} className="flex gap-[0.7em]">
                      <Disc className="-mt-[0.2em]">{i + 1}</Disc>
                      <span className="min-w-0 text-pretty">{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </Sheet>
      );

    case "summary":
      return (
        <div className="deck-slide deck-pad deck-gap flex flex-1 flex-col justify-center">
          <div className="grid items-center gap-x-[calc(var(--u)*3)] gap-y-3 @3xl:grid-cols-[minmax(0,1fr)_auto]">
            <Scene
              name={art.scene}
              eager
              className="h-40 w-auto @3xl:order-last @3xl:mr-[calc(var(--u)*2)] @3xl:h-[calc(var(--u)*27)]"
            />
            <div className="min-w-0">
              <Eyebrow>{slide.eyebrow}</Eyebrow>
              <h3 className="deck-title mt-[0.3em] font-display font-extrabold text-balance">
                {bind(slide.title)}
              </h3>
              <ul className="deck-lead mt-[0.9em] space-y-[0.6em]">
                {slide.points.map((point, i) => (
                  <li key={point} className="deck-rise flex gap-[0.7em]" style={at(i + 1)}>
                    <span
                      aria-hidden
                      className="gloss mt-[0.15em] flex size-[1.25em] shrink-0 items-center justify-center rounded-full"
                    >
                      <Check className="size-[0.75em]" strokeWidth={4} />
                    </span>
                    <span className="min-w-0 leading-snug text-pretty">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Tip scene="signpost" label={deck.onward}>
            {slide.next}
          </Tip>
        </div>
      );

    default:
      return null;
  }
}

// An arrow on the edge between two neighbours of a row.
function Next() {
  return (
    <span
      aria-hidden
      className="absolute top-[calc(var(--u)*6.4)] -left-[calc(clamp(0.75rem,calc(var(--u)*1.4),2.25rem)/2)] z-10 hidden size-[calc(var(--u)*2.8)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-deck-card text-deck-accent shadow-[var(--shadow-card)] @3xl:flex"
    >
      <ArrowRight className="size-[60%]" strokeWidth={2.5} />
    </span>
  );
}

// «Когда [ситуация]»: what the student writes themselves is lighter than the words that stay.
function Template({ text }: { text: string }) {
  return text.split(/(\[[^\]]*\])/).map((part, i) =>
    part.startsWith("[") ? (
      <span key={i} className="font-medium text-deck-muted">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part && <span className="text-deck-accent">{part}</span>}</Fragment>
    ),
  );
}

const depth = [
  "bg-deck-accent/[0.05]",
  "bg-deck-accent/[0.09]",
  "bg-deck-accent/[0.14]",
  "bg-deck-accent/20",
];

type Stop = { title: string; text: string; tag?: string | undefined };
type SceneOf = (i: number) => PictureName | undefined;

// Stages: each stands one step higher than the one before it.
function Climb({
  items,
  current,
  here,
  scene,
}: {
  items: readonly Stop[];
  current: number;
  here: string;
  scene: SceneOf;
}) {
  return (
    <ol className="grid gap-3 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:items-end @3xl:gap-0">
      {items.map((item, i) => {
        const active = i === current;
        return (
          <li
            key={item.title}
            aria-current={active ? "step" : undefined}
            className="deck-rise flex items-center gap-3 @3xl:flex-col @3xl:items-stretch @3xl:gap-0"
            style={{ ...at(i + 1), "--rise": i } as CSSProperties}
          >
            <Scene
              name={scene(i)}
              eager
              className="h-20 w-24 shrink-0 @3xl:mx-auto @3xl:h-[calc(var(--u)*10)] @3xl:w-full"
            />
            <div
              className={cn(
                tilePad,
                "relative min-w-0 flex-1 rounded-2xl @3xl:min-h-[calc(max(7rem,var(--u)*12)+var(--u)*2.2*var(--rise))] @3xl:flex-none @3xl:rounded-none @3xl:border-t-[3px] @3xl:border-deck-accent",
                "@3xl:before:absolute @3xl:before:-top-[3px] @3xl:before:left-0 @3xl:before:w-[3px] @3xl:before:bg-deck-accent",
                i > 0 && "@3xl:before:h-[calc(var(--u)*2.2)]",
                i === 0 && "@3xl:rounded-bl-2xl",
                i === items.length - 1 && "@3xl:rounded-br-2xl",
                active ? "bg-deck-accent text-deck-accent-ink" : depth[i],
              )}
            >
              {active && (
                <span className="deck-small mb-[0.5em] inline-flex items-center gap-[0.35em] rounded-full bg-deck-card py-[0.2em] pr-[0.9em] pl-[0.6em] font-bold text-deck-accent">
                  <Scene name="pin" eager className="-mt-[0.7em] h-[2em] w-auto" />
                  {here}
                </span>
              )}
              <p className="deck-body font-display text-[1.1em] leading-tight font-bold">
                <span className={cn("mr-[0.4em]", !active && "text-deck-accent")}>{i + 1}</span>
                {item.title}
              </p>
              <p
                className={cn(
                  "deck-small mt-[0.4em] leading-snug",
                  active ? "opacity-95" : "text-deck-muted",
                )}
              >
                {item.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// Steps: a road with a stop for each. Steps taken in the same place stand under one ribbon.
function Road({ items, scene }: { items: readonly Stop[]; scene: SceneOf }) {
  const runs: { tag: string; count: number }[] = [];
  for (const item of items) {
    const last = runs.at(-1);
    if (last && last.tag === item.tag) last.count += 1;
    else runs.push({ tag: item.tag ?? "", count: 1 });
  }
  const grid = {
    "--stops": `repeat(${items.length}, minmax(0, 1fr))`,
  } as CSSProperties;
  const wide = "@3xl:[grid-template-columns:var(--stops)] @3xl:gap-x-[calc(var(--u)*1.6)]";
  return (
    <>
      {runs.some((run) => run.tag) && (
        <div
          aria-hidden
          className={cn("deck-small mb-[0.8em] hidden @3xl:grid", wide)}
          style={grid}
        >
          {runs.map((run, i) => {
            const Icon = i === runs.length - 1 && runs.length > 1 ? Home : School;
            return (
              <span
                key={run.tag}
                style={{ gridColumn: `span ${run.count}` }}
                className={cn(
                  "flex items-center justify-center gap-[0.5em] rounded-full px-[1em] py-[0.35em] font-semibold text-deck-accent",
                  Icon === Home
                    ? "border border-dashed border-deck-accent/50"
                    : "bg-deck-accent/10",
                )}
              >
                <Icon className="size-[1.15em] shrink-0" />
                {run.tag}
              </span>
            );
          })}
        </div>
      )}
      <ol className={cn("grid", wide)} style={grid}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li
              key={item.title}
              className="deck-rise relative grid grid-cols-[2rem_minmax(0,1fr)_5.5rem] items-start gap-x-3 pb-5 last:pb-0 @3xl:flex @3xl:flex-col @3xl:pb-0"
              style={at(i + 1)}
            >
              {/* The road: down the left side on a phone, across the slide on a wide deck. */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-4 bottom-0 left-[0.9375rem] w-0.5 bg-deck-accent @3xl:hidden"
                />
              )}
              <div className="deck-body relative flex w-full items-center @3xl:order-2">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 hidden h-[3px] bg-deck-accent @3xl:block",
                    last ? "right-0 rounded-r-full" : "-right-[calc(var(--u)*1.6)]",
                  )}
                />
                <Disc className="relative size-[2.2em] ring-[0.3em] ring-deck-bg">{i + 1}</Disc>
              </div>
              <div className="min-w-0 pt-1 @3xl:order-3 @3xl:pt-[calc(var(--u)*1)]">
                <p className="deck-body font-display text-[1.1em] leading-tight font-bold text-balance">
                  {bind(item.title)}
                </p>
                <p className="deck-small mt-[0.4em] text-pretty text-deck-muted">{item.text}</p>
                {item.tag && (
                  <p className="deck-small mt-2 font-semibold text-deck-accent @3xl:sr-only">
                    {item.tag}
                  </p>
                )}
              </div>
              <Scene
                name={scene(i)}
                eager
                className="h-20 w-full @3xl:order-1 @3xl:mb-[calc(var(--u)*0.9)] @3xl:h-[calc(var(--u)*11.2)]"
              />
            </li>
          );
        })}
      </ol>
    </>
  );
}
