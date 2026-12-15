// The slides of a lesson's own presentation in the style of /presentation: white sheets with 3D
// scenes, a road where the text has an order and a climb where it grows. `lessonArt[…].deck`
// (lesson-pictures.ts) names the scenes of every slide; the words are the slide's own
// (src/content/proto-slides.ts). Draws the kinds of slides such a lesson has and leaves the others
// to lesson-deck.tsx. The paper is white in both themes, so the colours are the deck's tokens.
// Sizes follow the deck's unit (--u: a hundredth of its width); a phone gets one column.
import { ArrowRight, Check, Clock, Home, School, Star, X } from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { at } from "@/components/lms/deck-parts";
import { Hundred, Marked, Scene } from "@/components/lms/lesson-art";
import { vennSpots, type PictureName, type SlideArt } from "@/components/lms/lesson-pictures";
import { Eyebrow } from "@/components/lms/module-deck";
import type { DeckLessonSlide } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import { bind, factOf, gapsOf, isTime, measureOf, readLegend, ribbons } from "@/lib/lesson-text";
import { cn } from "@/lib/utils";

const drawn: ReadonlySet<string> = new Set<DeckLessonSlide["kind"]>([
  "lesson-title",
  "stat",
  "points",
  "route",
  "compare",
  "form",
  "equation",
  "formula",
  "cards",
  "funnel",
  "matrix",
  "venn",
  "evidence",
  "scores",
  "timeline",
  "chain",
  "quote",
  "outcomes",
  "tasks",
  "summary",
  "bars",
  "nest",
]);

export const isArtSlide = (slide: DeckLessonSlide) => drawn.has(slide.kind);

const tile = "rounded-2xl bg-deck-accent/[0.06]";
const tilePad = "p-[clamp(0.8rem,calc(var(--u)*1.3),2rem)]";
// Tables are as small as the notes on a narrow deck and grow faster than they do.
const tableText = "text-[length:clamp(0.8rem,calc(var(--u)*1.3),1.8rem)] leading-[1.35]";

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
        {bind(text)}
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
            <p className="deck-lead mt-[0.8em] text-pretty text-deck-muted">{bind(slide.lead)}</p>
            <ul className="deck-small mt-[clamp(1rem,calc(var(--u)*2.4),4rem)] flex flex-col gap-y-2 font-semibold @3xl:flex-row @3xl:divide-x @3xl:divide-deck-line">
              {slide.meta.map((item, i) => {
                const fact = factOf(item);
                return (
                  <li
                    key={item}
                    className="deck-rise leading-snug text-balance @3xl:px-[1.1em] @3xl:first:pl-0 @3xl:last:pr-0"
                    style={at(i + 1)}
                  >
                    {/* «60 минут» stays in one piece. */}
                    <span className={cn(fact.value.length <= 10 && "whitespace-nowrap")}>
                      <Marked
                        text={fact.value}
                        value={fact.number}
                        className="text-[2.1em] text-deck-accent"
                      />
                    </span>
                    {fact.label && (
                      <span className="block font-medium text-deck-muted">{fact.label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      );

    case "stat": {
      const percent = (value: string) => Number(/(\d+)\s?%/.exec(value)?.[1] ?? NaN);
      // The facts that are not percents have scenes of their own.
      const counts = slide.facts.filter(({ value }) => Number.isNaN(percent(value)));
      return (
        <Sheet slide={slide} footer={slide.note && <Tip scene="bulb">{bind(slide.note)}</Tip>}>
          <div className="deck-gap grid items-center @3xl:grid-cols-2">
            <div className="deck-rise" style={at(1)}>
              <div className="flex items-end gap-[max(0.9rem,calc(var(--u)*2))]">
                {/* «42%» stands huge; a longer number («5 000 $») stays on one line. */}
                <p
                  className={cn(
                    "font-display leading-[0.85] font-extrabold tracking-[-0.05em] whitespace-nowrap text-deck-accent",
                    slide.value.length > 4
                      ? "text-[clamp(3rem,calc(var(--u)*7.5),10rem)]"
                      : "text-[clamp(4rem,calc(var(--u)*13),16rem)]",
                  )}
                >
                  {slide.value}
                </p>
                {art.hundred ? (
                  <Hundred
                    value={percent(slide.value)}
                    className="w-[clamp(7rem,calc(var(--u)*15),18rem)] gap-[calc(var(--u)*0.25)]"
                  />
                ) : (
                  <Scene
                    name={art.scene}
                    eager
                    className="-mb-[2%] h-[clamp(7rem,calc(var(--u)*15),18rem)] w-auto"
                  />
                )}
              </div>
              <p className="deck-lead mt-[0.9em] max-w-[26em] font-medium text-balance">
                {bind(slide.text)}
              </p>
              <p className="deck-small mt-[0.5em] text-deck-muted">{slide.source}</p>
            </div>
            <ul className="deck-gap grid @3xl:auto-rows-fr">
              {slide.facts.map((fact, i) => {
                const share = percent(fact.value);
                const open = 20 - Math.round(share / 5);
                const own = Number.isNaN(share) ? scene(counts.indexOf(fact)) : undefined;
                return (
                  <li
                    key={fact.label}
                    className={cn(
                      tile,
                      tilePad,
                      "deck-rise grid items-center gap-[1em]",
                      own || art.hundred ? "grid-cols-[minmax(0,1fr)_auto]" : "grid-cols-2",
                    )}
                    style={at(i + 2)}
                  >
                    <div>
                      <p className="deck-stat font-display font-extrabold">{fact.value}</p>
                      <p className="deck-small mt-[0.45em] text-pretty text-deck-muted">
                        {bind(fact.label)}
                      </p>
                    </div>
                    {own ? (
                      <Scene
                        name={own}
                        eager
                        className="h-[clamp(6rem,calc(var(--u)*13),15rem)] w-[clamp(5rem,calc(var(--u)*10),12rem)]"
                      />
                    ) : art.hundred ? (
                      <Hundred
                        value={share}
                        className="w-[clamp(6rem,calc(var(--u)*12),15rem)] gap-[calc(var(--u)*0.2)]"
                      />
                    ) : (
                      // Twenty organisations, one for every 5%: the grey ones have closed.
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
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Sheet>
      );
    }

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
                  <p className="mt-[0.5em] text-pretty text-deck-muted">{bind(item.text)}</p>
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
            <p className="deck-body mb-[0.6em] max-w-[70ch] text-pretty text-deck-muted">
              {bind(slide.lead)}
            </p>
          )}
          {slide.current === undefined ? (
            <Road items={slide.items} scene={scene} tight={!!slide.lead} />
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
      const many = slide.rows.length > 4;
      // On a narrow deck four rows may take two lines each: the scenes and the rows give way.
      const four = slide.rows.length === 4;
      // A slogan and what should stand in its place: the longer side takes the wider column.
      const length = (side: "bad" | "good") =>
        slide.rows.reduce((sum, row) => sum + row[side].length, 0);
      const slogans = length("good") > 2 * length("bad");
      const cell = cn(
        "flex items-center gap-[0.6em] rounded-2xl px-[0.9em]",
        many
          ? "py-[max(0.4em,calc(var(--u)*0.75))]"
          : topic
            ? "py-[max(0.45em,calc(var(--u)*0.9))]"
            : "py-[0.65em]",
        four &&
          (topic
            ? "@3xl:py-[clamp(0.4em,calc(var(--u)*1.7-0.5rem),calc(var(--u)*0.9))]"
            : "@3xl:py-[clamp(0.4em,calc(var(--u)*1.7-0.5rem),0.65em)]"),
      );
      const line = topic
        ? "@3xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)_calc(var(--u)*2.4)_minmax(0,8fr)]"
        : slogans
          ? "@3xl:grid-cols-[minmax(0,2fr)_calc(var(--u)*2.4)_minmax(0,3fr)]"
          : "@3xl:grid-cols-[minmax(0,1fr)_calc(var(--u)*2.4)_minmax(0,1fr)]";
      const side = (good: boolean) => (
        <div className="flex flex-col items-start gap-x-[calc(var(--u)*1.2)] gap-y-1 @3xl:flex-row @3xl:items-center">
          <Scene
            name={scene(good ? 1 : 0)}
            eager
            className={cn(
              "w-auto shrink-0",
              topic || many
                ? "h-[clamp(3.5rem,calc(var(--u)*14-3rem),12rem)]"
                : "h-[clamp(4rem,calc(var(--u)*11),14rem)]",
              four &&
                (topic
                  ? "@3xl:h-[min(calc(var(--u)*14-3rem),calc(var(--u)*20-7.5rem),12rem)]"
                  : "@3xl:h-[min(calc(var(--u)*11),calc(var(--u)*18-5rem),14rem)]"),
            )}
          />
          <span
            className={cn(
              "deck-lead font-display text-[1.25em] leading-tight font-extrabold",
              good ? "text-deck-accent" : "text-deck-muted",
            )}
          >
            {bind(slide.labels[good ? 1 : 0])}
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
                <span
                  className={cn(
                    cell,
                    "rounded-bl-md bg-deck-line/45 text-deck-muted @max-3xl:mr-6",
                  )}
                >
                  <span className="sr-only">{slide.labels[0]}: </span>
                  <X aria-hidden className="size-[1.05em] shrink-0" strokeWidth={3} />
                  <span className="min-w-0">{bind(row.bad)}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="hidden size-[1.4em] self-center justify-self-center text-deck-accent @3xl:block"
                  strokeWidth={2.5}
                />
                <span
                  className={cn(
                    cell,
                    "rounded-br-md bg-deck-accent/10 font-semibold @max-3xl:ml-6",
                  )}
                >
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
                      value={/^[\d<>≤≥]/.test(part.value) ? measureOf(part.value) : null}
                      className={cn(
                        "text-deck-accent",
                        part.value.includes("→") ? "text-[1.65em]" : "text-[2em]",
                      )}
                    />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Sheet>
      );

    case "form":
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <dl className="grid gap-[clamp(0.5rem,calc(var(--u)*1.1),1.8rem)] @3xl:grid-cols-2">
            {slide.fields.map((field, i) => (
              <div
                key={field.label}
                className={cn(
                  tile,
                  "deck-rise flex items-center gap-[calc(var(--u)*1.2)] px-[clamp(0.7rem,calc(var(--u)*1.2),2rem)] py-[clamp(0.45rem,calc(var(--u)*0.8),1.4rem)]",
                )}
                style={at(i + 1)}
              >
                <Scene
                  name={scene(i)}
                  eager
                  className="h-16 w-[4.5rem] shrink-0 @3xl:h-[calc(var(--u)*8)] @3xl:w-[calc(var(--u)*8.6)]"
                />
                <div className="min-w-0 flex-1">
                  <dt className="flex flex-wrap items-center justify-between gap-x-[0.8em] gap-y-[0.2em]">
                    <span className="deck-small font-semibold tracking-[0.04em] text-deck-accent uppercase">
                      {field.label}
                    </span>
                    {field.source && (
                      <span className="rounded-full bg-deck-accent/10 px-[0.8em] py-[0.1em] text-[length:clamp(0.72rem,calc(var(--u)*1),1.4rem)] font-semibold text-deck-accent">
                        {field.source}
                      </span>
                    )}
                  </dt>
                  {/* A card holds more text than a slide, so its values may get a little smaller
                      than body text on a narrow deck. */}
                  <dd className="mt-[0.2em] text-[length:clamp(0.8rem,calc(var(--u)*1.35),2rem)] leading-[1.32] font-semibold text-pretty">
                    {bind(field.value)}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Sheet>
      );

    case "equation": {
      // A result the next line goes on with is only tinted, the others stand on a blue plate.
      const carried = (value: string, l: number) =>
        slide.lines
          .slice(l + 1)
          .some(({ factors }) => factors.some((factor) => factor.value === value));
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          <ol className="space-y-[max(1.75rem,calc(var(--u)*1.8))] @3xl:space-y-[calc(var(--u)*1.8)]">
            {slide.lines.map((line, l) => {
              const before = slide.lines
                .slice(0, l)
                .reduce((count, { factors }) => count + factors.length + 1, 0);
              // A long sum has narrow columns: the scene stands over the number.
              const upright = line.factors.length > 2;
              return (
                <li
                  key={`${line.result.value}-${line.result.label}`}
                  className="grid gap-5 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:gap-[calc(var(--u)*2.6)]"
                >
                  {[...line.factors, line.result].map((term, i) => {
                    const result = i === line.factors.length;
                    const answer = result && !carried(term.value, l);
                    return (
                      <div
                        key={`${term.value}-${term.label}`}
                        className={cn(
                          "deck-rise relative flex items-center rounded-2xl",
                          upright && "@3xl:flex-col @3xl:items-stretch",
                          result ? "bg-deck-accent/[0.14]" : "bg-deck-accent/[0.06]",
                        )}
                        style={at(before + i + 1)}
                      >
                        {i > 0 && (
                          <span
                            className={cn(
                              "absolute -top-2.5 left-12 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-deck-card font-display text-[1.625rem] leading-none font-extrabold text-deck-accent shadow-[var(--shadow-card)] @3xl:-left-[calc(var(--u)*1.3)] @3xl:size-[calc(var(--u)*3.8)] @3xl:text-[length:calc(var(--u)*3)]",
                              upright ? "@3xl:top-[calc(var(--u)*8)]" : "@3xl:top-1/2",
                            )}
                          >
                            {result ? (line.eq ?? "=") : (line.op ?? "×")}
                          </span>
                        )}
                        <Scene
                          name={scene(before + i)}
                          eager
                          className={cn(
                            "mx-3 my-2.5 h-16 w-[4.5rem] shrink-0",
                            upright
                              ? "@3xl:mx-auto @3xl:my-[calc(var(--u)*1.6)] @3xl:h-[calc(var(--u)*13)] @3xl:w-full @3xl:px-[calc(var(--u)*1.8)]"
                              : "@3xl:mr-[calc(var(--u)*1)] @3xl:ml-[calc(var(--u)*1.6)] @3xl:my-[calc(var(--u)*1.2)] @3xl:h-[calc(var(--u)*11)] @3xl:w-[calc(var(--u)*9)]",
                          )}
                        />
                        <p
                          className={cn(
                            "flex min-w-0 flex-1 flex-col justify-center self-stretch rounded-2xl pr-3",
                            answer ? "gloss pl-[clamp(0.7rem,calc(var(--u)*1.2),2rem)]" : "pl-1",
                            upright
                              ? "@3xl:justify-start @3xl:px-[calc(var(--u)*0.8)] @3xl:py-[calc(var(--u)*1.6)] @3xl:text-center"
                              : "@3xl:pr-[calc(var(--u)*0.8)]",
                          )}
                        >
                          <span
                            className={cn(
                              "font-display leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums",
                              upright
                                ? "text-[length:clamp(1.4rem,calc(var(--u)*5),7.5rem)]"
                                : "text-[length:clamp(1.4rem,calc(var(--u)*2.9),4.4rem)]",
                              result && !answer && "text-deck-accent",
                            )}
                          >
                            {term.value}
                          </span>
                          <span
                            className={cn(
                              "deck-small mt-[0.5em] leading-tight font-medium text-balance",
                              !answer && "text-deck-muted",
                            )}
                          >
                            {bind(term.label)}
                          </span>
                        </p>
                      </div>
                    );
                  })}
                </li>
              );
            })}
          </ol>
        </Sheet>
      );
    }

    case "cards": {
      const many = slide.items.length > 4;
      return (
        <Sheet slide={slide} scene={art.scene} footer={rule(slide.rule)}>
          {slide.lead && (
            <p className="deck-body mb-[0.8em] max-w-[78ch] text-pretty text-deck-muted">
              {slide.lead}
            </p>
          )}
          {art.main ? (
            <Targets slide={slide} scene={scene} />
          ) : (
            <ul
              className={cn(
                columns,
                "gap-3 @3xl:gap-x-[calc(var(--u)*1.3)] @3xl:gap-y-0",
                many ? "@3xl:grid-rows-[auto_1fr_auto]" : "@3xl:grid-rows-[auto_auto_1fr_auto]",
              )}
            >
              {slide.items.map((item, i) => (
                <li
                  key={item.title}
                  className={cn(
                    tile,
                    "deck-rise flex items-center gap-4 p-[clamp(0.65rem,calc(var(--u)*1.2),2rem)] @3xl:grid @3xl:grid-rows-subgrid @3xl:items-start @3xl:gap-0",
                    many ? "@3xl:row-span-3" : "@3xl:row-span-4",
                  )}
                  style={at(i + 1)}
                >
                  <Scene
                    name={scene(i)}
                    eager
                    className={cn(
                      "h-20 w-20 shrink-0 @3xl:mb-[calc(var(--u)*0.7)] @3xl:w-full",
                      many
                        ? "@3xl:h-[calc(var(--u)*14-3rem)]"
                        : "@3xl:h-[min(calc(var(--u)*11.5),calc(var(--u)*16-3rem))]",
                    )}
                  />
                  <div className="min-w-0 flex-1 @3xl:contents">
                    <div className={cn(!many && "@3xl:contents")}>
                      <p className="deck-lead font-display leading-tight font-bold">{item.title}</p>
                      <p className="deck-small mt-[0.35em] text-pretty text-deck-muted">
                        {bind(item.text)}
                      </p>
                    </div>
                    <p className="deck-small mt-[0.6em] border-t border-deck-accent/20 pt-[0.5em] font-semibold text-pretty text-deck-accent @3xl:self-stretch">
                      {slide.noteLabel && (
                        <span className="block font-medium text-deck-muted">{slide.noteLabel}</span>
                      )}
                      {bind(item.note)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Sheet>
      );
    }

    case "funnel":
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          {slide.lead && (
            <p className="deck-body mb-[0.8em] max-w-[70ch] text-deck-muted">{slide.lead}</p>
          )}
          <div className="grid items-center gap-x-[calc(var(--u)*2.4)] gap-y-6 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex items-center gap-[calc(var(--u)*1.6)]">
              <Scene
                name={art.scene}
                eager
                className="h-48 w-auto shrink-0 @3xl:h-[calc(var(--u)*27)]"
              />
              <ol className="min-w-0 space-y-[max(0.8rem,calc(var(--u)*1.5))]">
                {slide.steps.map((step, i) => (
                  <li key={step.label} className="deck-rise" style={at(i + 1)}>
                    <p className="font-display text-[length:clamp(2.4rem,calc(var(--u)*5),7.5rem)] leading-[0.85] font-extrabold tracking-[-0.04em] text-deck-accent tabular-nums">
                      {step.value}
                    </p>
                    <p className="deck-small mt-[0.45em] leading-tight font-semibold">
                      {bind(step.label)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div
              className="deck-rise min-w-0 overflow-x-auto @3xl:border-l @3xl:border-deck-line @3xl:pl-[calc(var(--u)*2.4)]"
              style={at(slide.steps.length + 1)}
            >
              <table className={cn(tableText, "w-full border-collapse text-left")}>
                <thead>
                  <tr className="align-bottom text-deck-muted">
                    <th className="pr-[0.8em] pb-[0.6em] font-semibold">{slide.head[0]}</th>
                    <th className="pr-[0.8em] pb-[0.6em] font-semibold">{slide.head[1]}</th>
                    <th className="pr-[0.8em] pb-[0.6em] text-right font-semibold">
                      {slide.head[2]}
                    </th>
                    <th className="pb-[0.6em] text-right font-semibold">{slide.head[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  {slide.log.map((row) => (
                    <tr key={row.source} className="border-t border-deck-line">
                      <th className="py-[0.7em] pr-[0.8em] font-display font-bold">
                        {bind(row.source)}
                      </th>
                      <td className="py-[0.7em] pr-[0.8em] text-deck-muted">{row.query}</td>
                      <td className="deck-lead pr-[0.8em] text-right font-display font-bold tabular-nums">
                        {row.found}
                      </td>
                      <td className="text-right">
                        <span className="gloss deck-body inline-flex size-[1.9em] items-center justify-center rounded-full font-display font-extrabold tabular-nums">
                          {row.fit}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Sheet>
      );

    case "matrix": {
      const focus = new Set(slide.focus ?? []);
      const { marks, end } = readLegend(slide.legend);
      const last = slide.rows.length - 1;
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          <div
            className={cn(
              "grid items-center gap-x-[calc(var(--u)*2.4)] gap-y-4",
              slide.finding && "@3xl:grid-cols-[minmax(0,1fr)_calc(var(--u)*21)]",
            )}
          >
            <div className="deck-rise min-w-0 overflow-x-auto" style={at(1)}>
              {/* The columns the finding is about read as one band from the head to the last row. On a
                  phone the heads stand upright, so every column is in sight. */}
              <table className={cn(tableText, "w-full border-separate border-spacing-0 text-left")}>
                <thead>
                  <tr className="align-bottom leading-tight">
                    <th className="pr-[0.8em] pb-[0.5em] font-semibold text-deck-muted @3xl:w-[37%]">
                      {slide.corner}
                    </th>
                    {slide.columns.map((column, j) => (
                      <th
                        key={column}
                        scope="col"
                        className={cn(
                          "px-[0.2em] py-[0.5em] text-center font-semibold @3xl:px-[0.4em]",
                          focus.has(j)
                            ? "bg-deck-accent/[0.09] text-deck-accent"
                            : "text-deck-muted",
                          focus.has(j) && !focus.has(j - 1) && "rounded-tl-xl",
                          focus.has(j) && !focus.has(j + 1) && "rounded-tr-xl",
                        )}
                      >
                        <span className="inline-block rotate-180 [writing-mode:vertical-rl] @3xl:inline @3xl:rotate-0 @3xl:[writing-mode:horizontal-tb]">
                          {column}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {slide.rows.map((row, i) => (
                    <tr key={row.name}>
                      <th
                        scope="row"
                        className="border-t border-deck-line py-[0.2em] pr-[0.6em] font-display leading-tight font-bold"
                      >
                        <span className="flex items-center gap-[0.7em]">
                          <Scene
                            name={scene(i)}
                            eager
                            className="h-9 w-9 shrink-0 @3xl:h-[calc(var(--u)*4.8-0.75rem)] @3xl:w-[calc(var(--u)*4.2)]"
                          />
                          {bind(row.name)}
                        </span>
                      </th>
                      {row.marks.map((mark, j) => (
                        <td
                          key={slide.columns[j]}
                          className={cn(
                            "border-t border-deck-line px-[0.2em] py-[0.2em] text-center @3xl:px-[0.4em]",
                            focus.has(j) && "bg-deck-accent/[0.09]",
                            focus.has(j) && i === last && !focus.has(j - 1) && "rounded-bl-xl",
                            focus.has(j) && i === last && !focus.has(j + 1) && "rounded-br-xl",
                          )}
                        >
                          <Sign mark={mark} className="deck-body" />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="deck-small mt-[0.7em] flex flex-wrap gap-x-[1.4em] gap-y-[0.3em] text-deck-muted">
                {marks.map(([mark, text]) => (
                  <li key={mark} className="flex items-center gap-[0.5em]">
                    <Sign mark={mark} className="text-[0.75em]" />
                    {text}
                  </li>
                ))}
                {end && <li>{end}</li>}
              </ul>
            </div>
            {slide.finding && (
              <div
                className={cn(
                  tilePad,
                  "deck-rise flex items-center gap-4 rounded-2xl bg-deck-accent/[0.09] @3xl:flex-col @3xl:gap-[calc(var(--u)*1)] @3xl:text-center",
                )}
                style={at(2)}
              >
                <Scene
                  name={art.scene}
                  eager
                  className="h-20 w-auto shrink-0 @3xl:h-[calc(var(--u)*13)]"
                />
                <p className="deck-body leading-snug font-semibold text-pretty">
                  {bind(slide.finding)}
                </p>
              </div>
            )}
          </div>
        </Sheet>
      );
    }

    case "venn":
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          <div className="grid items-center gap-x-[calc(var(--u)*2.6)] gap-y-4 @3xl:grid-cols-[auto_minmax(0,1fr)]">
            {/* The picture repeats the list beside it, so screen readers get the list only. */}
            <div
              aria-hidden
              className="deck-rise relative mx-auto @3xl:ml-[calc(var(--u)*0.4)]"
              style={at(1)}
            >
              <Scene name={art.scene} eager className="h-60 w-auto @3xl:h-[calc(var(--u)*33)]" />
              {vennSpots.map((spot, i) => (
                <span
                  key={i}
                  className="deck-lead absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-[0.25em] ring-deck-bg"
                  style={spot}
                >
                  <Disc>{i + 1}</Disc>
                </span>
              ))}
            </div>
            <div>
              <ol className="space-y-[clamp(0.5rem,calc(var(--u)*1),1.6rem)]">
                {slide.items.map((item, i) => (
                  <li
                    key={item.title}
                    className={cn(
                      tile,
                      "deck-rise deck-body flex gap-[0.8em] px-[clamp(0.8rem,calc(var(--u)*1.3),2rem)] py-[clamp(0.6rem,calc(var(--u)*1.2),1.9rem)]",
                    )}
                    style={at(i + 2)}
                  >
                    <Disc>{i + 1}</Disc>
                    <div className="min-w-0">
                      <p className="font-display text-[1.15em] leading-tight font-bold">
                        {item.title}
                      </p>
                      <p className="mt-[0.25em] text-pretty text-deck-muted">{bind(item.text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p
                className={cn(
                  "gloss deck-rise deck-lead mt-[clamp(0.5rem,calc(var(--u)*1),1.6rem)] flex items-center gap-[0.7em] rounded-2xl px-[clamp(0.8rem,calc(var(--u)*1.3),2rem)] py-[0.55em] font-display font-extrabold",
                )}
                style={at(slide.items.length + 2)}
              >
                <span className="flex size-[1.6em] shrink-0 items-center justify-center rounded-full bg-white text-deck-accent">
                  <Star aria-hidden className="size-[0.95em] fill-current" />
                </span>
                {slide.center}
              </p>
            </div>
          </div>
        </Sheet>
      );

    case "evidence":
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          <div className="deck-gap grid @3xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div className="deck-gap grid">
              {[slide.claim, slide.basis].map((part, i) => (
                <section
                  key={part.label}
                  className={cn(
                    tilePad,
                    "deck-rise flex items-center gap-[calc(var(--u)*1.6)] rounded-2xl",
                    i === 0 ? "bg-deck-accent/[0.14]" : "bg-deck-accent/[0.06]",
                  )}
                  style={at(i + 1)}
                >
                  <Scene
                    name={scene(i)}
                    eager
                    className="h-20 w-20 shrink-0 @3xl:h-[calc(var(--u)*11.5)] @3xl:w-[calc(var(--u)*11.5)]"
                  />
                  <div className="min-w-0">
                    <p className="deck-small font-semibold tracking-[0.04em] text-deck-accent uppercase">
                      {part.label}
                    </p>
                    <p
                      className={cn(
                        "mt-[0.35em] leading-snug text-pretty",
                        i === 0 ? "deck-lead font-display font-bold" : "deck-body font-medium",
                      )}
                    >
                      {bind(part.text)}
                    </p>
                  </div>
                </section>
              ))}
            </div>
            {/* People's own words: whoever said them stands by the bubble. */}
            <ul className="deck-gap grid">
              {slide.quotes.map((quote, i) => (
                <li
                  key={quote.text}
                  className="deck-rise flex items-center gap-[calc(var(--u)*1.2)]"
                  style={at(i + 3)}
                >
                  <Scene
                    name={scene(i + 2)}
                    eager
                    className="h-20 w-20 shrink-0 @3xl:h-[calc(var(--u)*11)] @3xl:w-[calc(var(--u)*10)]"
                  />
                  <blockquote className="min-w-0 flex-1 rounded-3xl rounded-bl-md border-2 border-deck-accent/25 bg-deck-card px-[1.1em] py-[0.8em]">
                    <p className="deck-body leading-snug font-semibold text-pretty">
                      {bind(quote.text)}
                    </p>
                    <footer className="deck-small mt-[0.4em] font-semibold text-deck-accent">
                      {quote.source}
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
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

    case "bars":
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          <div className="grid items-center gap-x-[calc(var(--u)*3)] gap-y-5 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div
              className="deck-rise flex items-center gap-4 @3xl:flex-col @3xl:items-start @3xl:gap-[calc(var(--u)*1.2)]"
              style={at(1)}
            >
              <Scene
                name={art.scene}
                eager
                className="h-20 w-auto shrink-0 @3xl:h-[calc(var(--u)*12)]"
              />
              <div className="min-w-0">
                <p className="deck-lead rounded-2xl rounded-bl-md bg-deck-accent/10 px-[0.9em] py-[0.5em] font-display font-bold">
                  {bind(slide.prompt)}
                </p>
                {slide.lead && (
                  <p className="deck-body mt-[0.8em] text-pretty text-deck-muted">
                    {bind(slide.lead)}
                  </p>
                )}
              </div>
            </div>
            <ul className="deck-body space-y-[clamp(0.6rem,calc(var(--u)*1.5),2.2rem)]">
              {slide.bars.map((bar, i) => (
                <li key={bar.label} className="deck-rise" style={at(i + 2)}>
                  <div className="flex items-end justify-between gap-[1em]">
                    <span
                      className={cn(
                        "leading-snug",
                        bar.accent ? "font-display font-bold" : "text-deck-muted",
                      )}
                    >
                      {bind(bar.label)}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[2em] leading-none font-extrabold tabular-nums",
                        bar.accent && "text-deck-accent",
                      )}
                    >
                      {bar.value}%
                    </span>
                  </div>
                  <div className="gloss-track mt-[0.45em] h-[max(0.6rem,calc(var(--u)*1.1))] rounded-full">
                    <div
                      className={cn("h-full rounded-full", bar.accent ? "gloss" : "gloss-soft")}
                      style={{ width: `${Math.max(Math.round(bar.value), 2)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Sheet>
      );

    case "nest": {
      const end = slide.items.length - 1;
      // Every box holds the next one: on a wide deck they open to the right, on a phone downwards.
      const box = (i: number): ReactNode => {
        const item = slide.items[i];
        return (
          item && (
            <div
              className={cn(
                "flex h-full min-w-0 flex-col gap-[clamp(0.4rem,calc(var(--u)*0.6),1rem)] rounded-[clamp(0.9rem,calc(var(--u)*1.5),2rem)] p-[clamp(0.4rem,calc(var(--u)*0.7),1.1rem)] @3xl:flex-row",
                i === end ? "gloss" : "bg-deck-accent/[0.06] ring-1 ring-deck-accent/15 ring-inset",
              )}
            >
              <div
                className="deck-rise flex min-w-0 items-center gap-[0.8em] @3xl:flex-1 @3xl:basis-0 @3xl:flex-col @3xl:items-start @3xl:gap-[calc(var(--u)*0.5)] @3xl:p-[calc(var(--u)*0.4)]"
                style={at(i + 1)}
              >
                <Scene
                  name={scene(i)}
                  eager
                  className="h-12 w-14 shrink-0 @3xl:h-[calc(var(--u)*8.5)] @3xl:w-auto"
                />
                <p className="min-w-0">
                  <span className="deck-body block font-display leading-tight font-bold">
                    {bind(item.label)}
                  </span>
                  <span
                    className={cn(
                      "deck-small mt-[0.3em] block leading-snug",
                      i < end && "text-deck-muted",
                    )}
                  >
                    {bind(item.value)}
                  </span>
                </p>
              </div>
              {i < end && (
                <div
                  className="min-w-0 @3xl:flex-[var(--rest)_1_0%]"
                  style={{ "--rest": end - i } as CSSProperties}
                >
                  {box(i + 1)}
                </div>
              )}
            </div>
          )
        );
      };
      return (
        <Sheet slide={slide} footer={rule(slide.rule)}>
          {box(0)}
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
      const parts = gapsOf(slide.template);
      const many = parts.length > 3;
      // Kazakh names the aim of «Когда […], я хочу […], чтобы […]» before the action, both in one
      // clause: the last two scenes change places.
      const order = !many && parts.length > slide.template.split(", ").length ? [0, 2, 1] : [];
      return (
        <Sheet
          slide={slide}
          scene={art.scene}
          footer={slide.note && <Tip scene="bulb">{bind(slide.note)}</Tip>}
        >
          {parts.length === art.items?.length ? (
            <ol className={cn(columns, "deck-gap")}>
              {parts.map((part, i) => (
                <li
                  key={part}
                  className={cn(
                    tile,
                    "deck-rise relative flex items-center gap-4 @3xl:flex-col",
                    many
                      ? "p-[clamp(0.6rem,calc(var(--u)*1),1.6rem)] @3xl:gap-[calc(var(--u)*0.7)]"
                      : cn(tilePad, "@3xl:gap-[calc(var(--u)*1)]"),
                  )}
                  style={at(i + 1)}
                >
                  {i > 0 && <Next />}
                  <Scene
                    name={scene(order[i] ?? i)}
                    eager
                    className={cn(
                      "shrink-0 @3xl:w-full",
                      many
                        ? "h-16 w-20 @3xl:h-[calc(var(--u)*14-3rem)]"
                        : "h-20 w-24 @3xl:h-[calc(var(--u)*12)]",
                    )}
                  />
                  <p
                    className={cn(
                      "font-display font-bold @3xl:text-center",
                      many ? "deck-body leading-tight" : "deck-lead",
                    )}
                  >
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
            className={cn(
              "deck-rise mt-[1em] rounded-r-2xl border-l-4 border-deck-accent bg-deck-card py-[0.3em] pl-[1em] font-medium text-pretty",
              many ? "deck-body" : "deck-lead",
            )}
            style={at(parts.length + 1)}
          >
            {bind(slide.quote)}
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
                    {bind(item.text)}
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
              {bind(slide.result)}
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
                    className={cn(
                      "w-auto shrink-0",
                      slide.groups.some(({ items }) => items.length > 3)
                        ? "h-[clamp(4rem,calc(var(--u)*8.4),11rem)]"
                        : "h-[clamp(4rem,calc(var(--u)*9.5),12rem)]",
                    )}
                  />
                </div>
                <ol className="deck-body mt-[0.5em] space-y-[0.5em]">
                  {group.items.map((item, i) => (
                    <li key={item} className="flex gap-[0.7em]">
                      <Disc className="-mt-[0.2em]">{i + 1}</Disc>
                      <span className="min-w-0 text-pretty">{bind(item)}</span>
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
                    <span className="min-w-0 leading-snug text-pretty">{bind(point)}</span>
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

// A mark of the matrix of analogues: good, partly, poor, could not check.
const signTone: Readonly<Record<string, string>> = {
  "+": "gloss",
  "±": "gloss-soft",
  "−": "gloss-grey",
};

function Sign({ mark, className }: { mark: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-[1.9em] shrink-0 items-center justify-center rounded-full font-display leading-none font-extrabold",
        signTone[mark] ?? "border-2 border-dashed border-deck-muted/50 text-deck-muted",
        className,
      )}
    >
      {mark}
    </span>
  );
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

// One aim and what guards it: the aim on a blue plate, the number of each drawn large.
function Targets({
  slide,
  scene,
}: {
  slide: Extract<DeckLessonSlide, { kind: "cards" }>;
  scene: SceneOf;
}) {
  return (
    <ul className="grid gap-3 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:grid-rows-[auto_1fr] @3xl:gap-x-[calc(var(--u)*1.6)] @3xl:gap-y-0">
      {slide.items.map((item, i) => {
        const main = i === 0;
        return (
          <li
            key={item.title}
            className={cn(
              "deck-rise flex items-center rounded-2xl @3xl:row-span-2 @3xl:grid @3xl:grid-rows-subgrid",
              main ? "bg-deck-accent/[0.14]" : "bg-deck-accent/[0.06]",
            )}
            style={at(i + 1)}
          >
            <Scene
              name={scene(i)}
              eager
              className="mx-3 my-3 h-16 w-[4.5rem] shrink-0 @3xl:mx-auto @3xl:my-[calc(var(--u)*1)] @3xl:h-[calc(var(--u)*16-4rem)] @3xl:w-full"
            />
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col self-stretch rounded-2xl px-[clamp(0.8rem,calc(var(--u)*1.5),2.2rem)] py-[clamp(0.6rem,calc(var(--u)*1.1),1.8rem)]",
                main && "gloss",
              )}
            >
              <p className="deck-lead font-display leading-tight font-bold">{item.title}</p>
              <p
                className={cn("deck-small mt-[0.25em]", main ? "text-white/90" : "text-deck-muted")}
              >
                {item.text}
              </p>
              <p className="deck-small mt-auto pt-[0.6em] leading-snug font-semibold text-pretty">
                {slide.noteLabel && (
                  <span
                    className={cn("block font-medium", main ? "text-white/90" : "text-deck-muted")}
                  >
                    {slide.noteLabel}
                  </span>
                )}
                <Marked
                  text={item.note}
                  value={measureOf(item.note)}
                  className={cn(
                    "text-[length:clamp(1.5rem,calc(var(--u)*3.2),5rem)]",
                    main ? "text-white" : "text-deck-accent",
                  )}
                />
              </p>
            </div>
          </li>
        );
      })}
    </ul>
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

// Steps: a road with a stop for each, under ribbons that say where it happens or how long it takes.
function Road({ items, scene, tight }: { items: readonly Stop[]; scene: SceneOf; tight: boolean }) {
  const runs = ribbons(items);
  const grid = {
    "--stops": `repeat(${items.length}, minmax(0, 1fr))`,
  } as CSSProperties;
  const wide = "@3xl:[grid-template-columns:var(--stops)] @3xl:gap-x-[calc(var(--u)*1.6)]";
  return (
    <>
      {runs.some((run) => run.tag) && (
        <div
          aria-hidden
          className={cn("deck-small mb-[0.7em] hidden @3xl:grid", wide)}
          style={grid}
        >
          {runs.map((run, i) => {
            const Icon = isTime(run.tag)
              ? Clock
              : i === runs.length - 1 && runs.length > 1
                ? Home
                : School;
            return (
              <span
                key={run.from}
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
                <p className="deck-small mt-[0.4em] text-pretty text-deck-muted">
                  {bind(item.text)}
                </p>
                {item.tag && (
                  <p className="deck-small mt-2 font-semibold text-deck-accent @3xl:sr-only">
                    {item.tag}
                  </p>
                )}
              </div>
              <Scene
                name={scene(i)}
                eager
                className={cn(
                  "h-20 w-full @3xl:order-1 @3xl:mb-[calc(var(--u)*0.9)]",
                  tight ? "@3xl:h-[calc(var(--u)*16-4rem)]" : "@3xl:h-[calc(var(--u)*11.2)]",
                )}
              />
            </li>
          );
        })}
      </ol>
    </>
  );
}
