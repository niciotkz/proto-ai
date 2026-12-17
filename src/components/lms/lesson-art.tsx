// A lesson drawn in the style of the presentation: white sheets with 3D scenes, large numbers, a
// road where the text has an order and a climb where it grows. `lessonArt` (lesson-pictures.ts)
// says which lessons look like this and which scene stands where; the words and the numbers are
// always the lesson's own. A kind of figure that is not drawn here falls back to LessonFigure.
// Sizes follow the width of the sheet (container queries), because the course outline beside the
// lesson makes the column narrower on a wider screen.
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  Ban,
  BellRing,
  Bot,
  CalendarDays,
  Check,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Code2,
  Cpu,
  EyeOff,
  Home,
  Link2,
  School,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { LessonFigure } from "@/components/lesson-figure";
import {
  picture,
  vennSpots,
  type FigureArt,
  type PictureName,
} from "@/components/lms/lesson-pictures";
import type { Figure, TheoryBlock } from "@/content/types";
import { useI18n } from "@/lib/i18n";
import {
  bind,
  blockOf,
  divide,
  fieldsOf,
  growthOf,
  isTime,
  isWeek,
  matrixOf,
  measureOf,
  ownNumber,
  readLegend,
  ribbons,
  unquoted,
} from "@/lib/lesson-text";
import { cn } from "@/lib/utils";

type FigureOf<K extends Figure["kind"]> = Extract<Figure, { kind: K }>;
type Drawn<K extends Figure["kind"]> = { figure: FigureOf<K>; art: FigureArt };

// Rounded, so the page and its tests write the same inline styles.
const pct = (value: number, max: number) => `${Math.round((value / max) * 1000) / 10}%`;

export function Scene({
  name,
  className,
  eager,
}: {
  name: PictureName | undefined;
  className?: string | undefined;
  eager?: boolean | undefined;
}) {
  if (!name) return null;
  const { src, width, height } = picture(name);
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={cn("pointer-events-none object-contain select-none", className)}
    />
  );
}

// A small caption with a dash before it, as on the slides.
export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <span
      className={cn(
        "flex items-start gap-3 text-xs leading-4 font-semibold tracking-wide text-primary uppercase",
        className,
      )}
    >
      <span aria-hidden className="mt-[7px] h-0.5 w-6 shrink-0 rounded-full bg-primary" />
      {children}
    </span>
  );
}

// One number of a line drawn large in its place: «40 минут на 10 работ» with a big 40. It may come
// with a sign or with the number it turns into: «43 → 26 минут».
export function Marked({
  text,
  value,
  className = "text-3xl",
}: {
  text: string;
  value?: string | null | undefined;
  className?: string | undefined;
}) {
  const line = bind(text);
  const found =
    value && new RegExp(`(?<!\\d)${value.replace(/\s/g, "\\s")}(?!\\d)`, "u").exec(line);
  if (!found) return <>{line}</>;
  return (
    <>
      {line.slice(0, found.index)}
      <span
        className={cn(
          "font-display leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap text-primary tabular-nums",
          className,
        )}
      >
        {found[0]}
      </span>
      {line.slice(found.index + found[0].length).replace(/^\u00a0/, " ")}
    </>
  );
}

function Sheet({
  title,
  caption,
  top,
  children,
}: {
  title: string;
  caption?: string | undefined;
  top?: PictureName | undefined;
  children: ReactNode;
}) {
  return (
    <figure className="@container rounded-3xl bg-card shadow-[var(--shadow-sheet)]">
      <div className="relative p-5 @2xl:p-7">
        <figcaption className={cn(top && "min-h-14 pr-32 @2xl:min-h-12 @2xl:pr-48")}>
          <Kicker>{bind(title)}</Kicker>
        </figcaption>
        <Scene
          name={top}
          className="absolute -top-9 right-4 h-28 w-auto @2xl:-top-[4.5rem] @2xl:right-8 @2xl:h-40"
        />
        <div className="mt-5">{children}</div>
      </div>
      {caption && (
        <p className="border-t border-border px-5 py-3 text-xs text-pretty text-muted-foreground @2xl:px-7">
          {caption}
        </p>
      )}
    </figure>
  );
}

function Drawing({ figure, art }: { figure: Figure; art: FigureArt }) {
  switch (figure.kind) {
    case "bars":
      return art.hundred ? (
        <Hundreds figure={figure} />
      ) : art.against ? (
        <Against figure={figure} art={art} />
      ) : art.floor ? (
        <Gates figure={figure} art={art} />
      ) : (
        <Bars figure={figure} art={art} />
      );
    case "stages":
      return <Stages figure={figure} art={art} />;
    case "route":
      return <Route figure={figure} art={art} />;
    case "formula":
      return art.look === "marks" ? (
        <Marks figure={figure} art={art} />
      ) : art.look === "phrase" ? (
        <Phrase figure={figure} art={art} />
      ) : art.look === "growth" ? (
        <Growth figure={figure} art={art} />
      ) : art.look === "nest" ? (
        <Nest figure={figure} art={art} />
      ) : art.look === "hub" ? (
        <Hub figure={figure} art={art} />
      ) : art.look === "talk" ? (
        <Talk figure={figure} art={art} />
      ) : art.look === "loop" ? (
        <Loop figure={figure} art={art} />
      ) : art.look === "row" ? (
        <Row figure={figure} art={art} />
      ) : art.look === "layers" ? (
        <Layers figure={figure} art={art} />
      ) : art.look === "tables" ? (
        <Tables figure={figure} art={art} />
      ) : art.look === "trail" ? (
        <Trail figure={figure} art={art} />
      ) : (
        <CaseParts figure={figure} art={art} />
      );
    case "equation":
      return <Equation figure={figure} art={art} />;
    case "cards":
      return art.main ? (
        <Targets figure={figure} art={art} />
      ) : art.screens ? (
        <Screens figure={figure} art={art} />
      ) : figure.items.length > 4 ? (
        <CardRow figure={figure} art={art} />
      ) : (
        <Cards figure={figure} art={art} />
      );
    case "funnel":
      return art.overlap ? <Overlap figure={figure} /> : <Funnel figure={figure} art={art} />;
    case "matrix":
      return art.shields ? (
        <Shields figure={figure} art={art} />
      ) : (
        <Matrix figure={figure} art={art} />
      );
    case "venn":
      return <Venn figure={figure} art={art} />;
    case "scores":
      return <Scores figure={figure} art={art} />;
    case "contrast":
      return <Contrast figure={figure} art={art} />;
    case "timeline":
      return <Timeline figure={figure} art={art} />;
    case "chain":
      return art.by ? <Pipe figure={figure} art={art} /> : <Chain figure={figure} art={art} />;
    case "outcomes":
      return <Outcomes figure={figure} art={art} />;
    case "stats":
      return <Stats figure={figure} art={art} />;
    default:
      return null;
  }
}

const drawn: ReadonlySet<Figure["kind"]> = new Set([
  "bars",
  "stages",
  "route",
  "formula",
  "equation",
  "cards",
  "funnel",
  "matrix",
  "venn",
  "scores",
  "contrast",
  "timeline",
  "chain",
  "outcomes",
  "stats",
]);

export function ArtFigure({ figure, art }: { figure: Figure; art: FigureArt }) {
  if (!drawn.has(figure.kind)) return <LessonFigure figure={figure} />;
  return (
    <Sheet title={figure.title} caption={figure.caption} top={art.top}>
      <Drawing figure={figure} art={art} />
    </Sheet>
  );
}

// Percents. The first group may be drawn as twenty organisations per row, one for every 5%. A
// single group takes the whole width.
function Bars({ figure, art }: Drawn<"bars">) {
  return (
    <div className={cn("grid gap-8 @2xl:gap-0", figure.groups.length > 1 && "@2xl:grid-cols-2")}>
      {figure.groups.map((group, g) => (
        <div
          key={group.label}
          className={cn(
            g === 0 ? "@2xl:pr-7" : "@2xl:border-l @2xl:border-border @2xl:pl-7",
            "min-w-0",
          )}
        >
          <p className="font-display text-lg leading-snug font-bold text-foreground">
            {group.label}
          </p>
          {g === 0 && art.units ? (
            <ul className="mt-4 space-y-4">
              {group.bars.map((bar, i) => {
                const counted = Math.round(bar.value / 5);
                const closed = art.units?.[i] === "closed";
                const open = closed ? 20 - counted : counted;
                return (
                  <li key={bar.label}>
                    <p className="flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "font-display text-3xl leading-none font-extrabold tracking-[-0.02em] tabular-nums",
                          closed ? "text-foreground" : "text-primary",
                        )}
                      >
                        {bar.value}%
                      </span>
                      <span className="text-sm font-semibold text-foreground">{bar.label}</span>
                    </p>
                    <div aria-hidden className="mt-2 grid max-w-sm grid-cols-10 gap-x-1 gap-y-0.5">
                      {Array.from({ length: 20 }, (_, k) => (
                        <Scene key={k} name={k < open ? "open" : "closed"} className="w-full" />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="mt-4 space-y-4">
              {group.bars.map((bar) => (
                <li key={bar.label}>
                  <div className="flex items-end justify-between gap-3">
                    <span
                      className={cn(
                        "text-sm leading-snug",
                        bar.accent ? "font-semibold text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {bar.label}
                    </span>
                    <span
                      className={cn(
                        "font-display text-2xl leading-none font-extrabold tracking-[-0.02em] tabular-nums",
                        bar.accent ? "text-primary" : "text-foreground",
                      )}
                    >
                      {bar.value}%
                    </span>
                  </div>
                  <div className="gloss-track mt-2 h-4 rounded-full">
                    <div
                      className={cn("h-full rounded-full", bar.accent ? "gloss" : "gloss-soft")}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

// What was expected against what came out: bars on both sides of one zero line, so a result that
// went the other way is seen before its number is read.
function Against({ figure, art }: Drawn<"bars">) {
  const group = figure.groups[0];
  if (!group) return null;
  const most = Math.max(...group.bars.map((bar) => bar.value));
  return (
    <div>
      <p className="font-display text-lg leading-snug font-bold text-foreground">{group.label}</p>
      <ul className="mt-2">
        {group.bars.map((bar, i) => {
          const back = Boolean(art.against?.includes(i));
          const Way = back ? ChevronsLeft : ChevronsRight;
          const share = Math.round((bar.value / most) * 1000) / 1000;
          return (
            <li key={bar.label} className="grid grid-cols-2 items-center">
              {/* On a wide screen the words stand across the line, on the side the bar leaves empty. */}
              <div
                className={cn(
                  "col-span-2 flex items-center gap-4 pt-3 @2xl:col-span-1 @2xl:row-start-1 @2xl:py-2",
                  back
                    ? "@2xl:col-start-2 @2xl:flex-row-reverse @2xl:pl-5"
                    : "@2xl:col-start-1 @2xl:pr-5 @2xl:text-right",
                )}
              >
                <Scene name={art.items?.[i]} className="h-14 w-16 shrink-0 @2xl:h-20 @2xl:w-24" />
                <p
                  className={cn(
                    "min-w-0 flex-1 text-sm leading-snug text-balance @2xl:text-base @2xl:leading-snug",
                    bar.accent ? "font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  {bind(bar.label)}
                </p>
              </div>
              <span
                aria-hidden
                className="col-start-2 row-start-2 -ml-px w-0.5 self-stretch justify-self-start bg-primary/40 @2xl:row-start-1"
              />
              <p
                className={cn(
                  "row-start-2 flex items-center gap-2.5 py-2 @2xl:row-start-1",
                  back ? "col-start-1 flex-row-reverse" : "col-start-2",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex h-9 items-center px-1.5 @2xl:h-12",
                    bar.accent ? "gloss" : "gloss-soft text-primary dark:text-foreground",
                    back ? "rounded-l-xl" : "justify-end rounded-r-xl",
                  )}
                  style={{ width: `calc((100% - 4.25rem) * ${share})` }}
                >
                  <Way className="size-5 shrink-0" strokeWidth={2.5} />
                </span>
                <span
                  className={cn(
                    "font-display text-2xl leading-none font-extrabold tracking-[-0.02em] tabular-nums @2xl:text-[1.75rem]",
                    bar.accent ? "text-primary" : "text-foreground",
                  )}
                >
                  {bar.value}%
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// The least that passes: a bar lies across two posts at its percent, the scene of what is measured
// stands under it, and what is higher than the bar is accepted.
function Gates({ figure, art }: Drawn<"bars">) {
  return (
    <div className="space-y-8">
      {figure.groups.map((group) => (
        <div key={group.label}>
          <p className="font-display text-lg leading-snug font-bold text-foreground">
            {group.label}
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-6 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-cols-none @2xl:gap-x-7">
            {group.bars.map((bar, i) => {
              const level = { bottom: `calc((100% - 2.5rem) * ${bar.value / 100})` };
              return (
                <li key={bar.label}>
                  <div className="relative h-44 border-b-[3px] border-primary @2xl:h-48">
                    <span
                      aria-hidden
                      className="absolute inset-x-3 top-0 rounded-t-lg bg-primary/15"
                      style={level}
                    />
                    {["left-2", "right-2"].map((side) => (
                      <span
                        key={side}
                        aria-hidden
                        className={cn("gloss-grey absolute inset-y-0 w-2.5 rounded-t-full", side)}
                      />
                    ))}
                    <Scene
                      name={art.items?.[i]}
                      className="absolute bottom-1.5 left-1/2 h-[5.25rem] w-[6.5rem] -translate-x-1/2"
                    />
                    <span
                      className={cn(
                        "absolute inset-x-0 flex h-10 items-center justify-center rounded-xl font-display text-2xl leading-none font-extrabold tracking-[-0.02em] tabular-nums",
                        bar.accent ? "gloss" : "gloss-soft text-primary dark:text-foreground",
                      )}
                      style={level}
                    >
                      {bar.value}%
                    </span>
                  </div>
                  <p
                    className={cn(
                      "pt-3 text-center font-display text-[0.9375rem] leading-snug font-bold text-balance",
                      bar.accent ? "text-primary" : "text-foreground",
                    )}
                  >
                    {bind(bar.label)}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

// A hundred of something, ten in a row: the blue balls are its percent.
export function Hundred({ value, className }: { value: number; className?: string }) {
  return (
    <div aria-hidden className={cn("grid grid-cols-10", className)}>
      {Array.from({ length: 100 }, (_, k) => (
        <span
          key={k}
          className={cn("aspect-square rounded-full", k < value ? "gloss" : "gloss-grey")}
        />
      ))}
    </div>
  );
}

// Percents of a hundred things side by side, so the eye compares the two blue parts.
function Hundreds({ figure }: { figure: FigureOf<"bars"> }) {
  return figure.groups.map((group) => (
    <div key={group.label}>
      <p className="font-display text-lg leading-snug font-bold text-foreground">{group.label}</p>
      <ul className="mt-4 grid auto-cols-fr grid-flow-col gap-5 @2xl:gap-8">
        {group.bars.map((bar, i) => (
          <li
            key={bar.label}
            className={cn(
              "flex min-w-0 flex-col gap-3.5 @xl:flex-row @xl:items-center @2xl:gap-6",
              i > 0 && "@2xl:border-l @2xl:border-border @2xl:pl-8",
            )}
          >
            <Hundred value={bar.value} className="w-full max-w-48 shrink-0 gap-[3px] @xl:w-44" />
            <p className="min-w-0">
              <span
                className={cn(
                  "font-display text-[2.5rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums @2xl:text-5xl",
                  bar.accent ? "text-primary" : "text-foreground",
                )}
              >
                {bar.value}%
              </span>
              <span className="mt-1.5 block text-sm leading-snug font-semibold text-foreground">
                {bind(bar.label)}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  ));
}

// A climb: every stage stands one step higher than the one before it.
function Stages({ figure, art }: Drawn<"stages">) {
  const end = figure.items.length - 1;
  return (
    <ol
      className="grid gap-3 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:items-end @2xl:gap-0"
      style={{ "--step": end > 3 ? "1.5rem" : "2rem" } as CSSProperties}
    >
      {figure.items.map((item, i) => {
        const current = i === figure.current;
        return (
          <li
            key={item.title}
            aria-current={current ? "step" : undefined}
            className="flex items-center gap-3 @2xl:flex-col @2xl:items-stretch @2xl:gap-0"
            style={{ "--rise": i } as CSSProperties}
          >
            <Scene
              name={art.items?.[i]}
              className="h-20 w-24 shrink-0 @2xl:mx-auto @2xl:h-28 @2xl:w-full"
            />
            <div
              className={cn(
                "relative min-w-0 flex-1 rounded-2xl p-4 @2xl:flex-none @2xl:rounded-none @2xl:border-t-[3px] @2xl:border-primary",
                "@2xl:min-h-[calc(9rem+var(--step)*var(--rise))]",
                "@2xl:before:absolute @2xl:before:-top-[3px] @2xl:before:left-0 @2xl:before:w-[3px] @2xl:before:bg-primary",
                i > 0 && "@2xl:before:h-[var(--step)]",
                i === 0 && "@2xl:rounded-bl-2xl",
                i === end && "@2xl:rounded-br-2xl",
                // Six steps and more are narrow.
                end > 4 && "@2xl:px-3",
                current ? "bg-primary text-primary-foreground" : tones[i % tones.length],
              )}
            >
              {current && (
                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-card py-1 pr-3 pl-2 text-xs font-bold text-primary">
                  <Scene name="pin" className="-mt-2.5 h-7 w-auto" />
                  {figure.here}
                </span>
              )}
              <p
                className={cn(
                  "font-display text-base leading-snug font-bold",
                  end > 4 && "@2xl:text-[0.9375rem] @3xl:text-base",
                )}
              >
                <span className={cn("mr-1.5", !current && "text-primary")}>
                  {ownNumber(item.title).number ?? i + 1}
                </span>
                {divide(bind(ownNumber(item.title).title))}
              </p>
              <p
                className={cn(
                  "mt-1 text-sm leading-snug",
                  current ? "opacity-90" : "text-muted-foreground",
                )}
              >
                {divide(bind(item.text))}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// A road with a stop for every step. Steps taken in the same place stand under one ribbon.
function Route({ figure, art }: Drawn<"route">) {
  const school = figure.items.some((item) => item.home);
  return (
    <>
      <div
        aria-hidden
        className="mb-3 hidden gap-x-4 @2xl:grid"
        style={{ gridTemplateColumns: `repeat(${figure.items.length}, minmax(0, 1fr))` }}
      >
        {ribbons(figure.items).map((run) => {
          const home = Boolean(figure.items[run.from]?.home) && !isWeek(run.tag);
          const who = art.by?.[run.from];
          return (
            <span
              key={run.from}
              style={{ gridColumn: `span ${run.count}` }}
              className={cn(
                "flex items-center justify-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
                home
                  ? "border border-dashed border-primary/50 text-primary"
                  : who === "agent"
                    ? "gloss"
                    : "bg-primary/10 text-primary",
              )}
            >
              <TagIcon tag={run.tag} home={home} school={school} who={who} />
              {run.tag}
            </span>
          );
        })}
      </div>
      <ol
        className="grid @2xl:[grid-template-columns:var(--stops)] @2xl:gap-x-4"
        style={{ ["--stops" as string]: `repeat(${figure.items.length}, minmax(0, 1fr))` }}
      >
        {figure.items.map((item, i) => {
          const last = i === figure.items.length - 1;
          return (
            <li
              key={item.title}
              className="relative grid grid-cols-[2rem_minmax(0,1fr)_5.5rem] items-start gap-x-3 pb-5 last:pb-0 @2xl:flex @2xl:flex-col @2xl:pb-0"
            >
              {/* The road: down the left side on a phone, across the sheet on a wide screen. */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-4 bottom-0 left-[0.9375rem] w-0.5 bg-primary @2xl:hidden"
                />
              )}
              <div className="relative flex h-8 w-full items-center @2xl:order-2">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 hidden h-[3px] bg-primary @2xl:block",
                    last ? "right-0 rounded-r-full" : "-right-4",
                  )}
                />
                <span className="gloss relative flex size-8 items-center justify-center rounded-full font-display text-sm font-extrabold ring-4 ring-card">
                  {i + 1}
                </span>
              </div>
              <div className="min-w-0 pt-1 @2xl:order-3 @2xl:pt-2">
                <p className="font-display text-base leading-snug font-bold text-balance text-foreground">
                  {bind(item.title)}
                </p>
                <p className="mt-1.5 border-t border-border pt-1.5 text-sm leading-snug text-muted-foreground">
                  {bind(item.result)}
                </p>
                <p
                  className={cn(
                    "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold @2xl:sr-only",
                    art.by?.[i] === "agent" ? "gloss" : "bg-primary/10 text-primary",
                  )}
                >
                  <TagIcon
                    tag={item.tag}
                    home={Boolean(item.home)}
                    school={school}
                    who={art.by?.[i]}
                  />
                  {item.tag}
                </p>
              </div>
              <Scene
                name={art.items?.[i]}
                className="h-20 w-full @2xl:order-1 @2xl:mb-2 @2xl:h-28"
              />
            </li>
          );
        })}
      </ol>
    </>
  );
}

const whoIcon = { person: UserRound, agent: Bot, code: Code2, model: Cpu } as const;

// Minutes, a week of the course, the one who takes the stop, or the place: the school is a place
// only on a road that also goes home. Any other tag, a score for one, says it all in words.
function TagIcon({
  tag,
  home,
  school,
  who,
}: {
  tag: string;
  home: boolean;
  school: boolean;
  who: keyof typeof whoIcon | undefined;
}) {
  const Icon = isTime(tag)
    ? Clock
    : isWeek(tag)
      ? CalendarDays
      : who
        ? whoIcon[who]
        : home
          ? Home
          : school
            ? School
            : null;
  return Icon && <Icon aria-hidden className="size-3.5 shrink-0" />;
}

// Parts that grow out of one another: each stands a step higher than the one before it, and the
// last is what they all lead to.
function Growth({ figure, art }: Drawn<"formula">) {
  const end = figure.parts.length - 1;
  return (
    <ol className="grid gap-3 @md:grid-cols-2 @3xl:flex @3xl:items-end @3xl:gap-0">
      {figure.parts.map((part, i) => (
        <li
          key={part.label}
          className="flex min-w-0 items-center gap-3 @3xl:flex-1 @3xl:flex-col @3xl:items-stretch @3xl:gap-0"
          style={{ "--rise": i } as CSSProperties}
        >
          <Scene
            name={art.items?.[i]}
            className="h-16 w-20 shrink-0 @3xl:mx-auto @3xl:h-[5.5rem] @3xl:w-full @3xl:px-1"
          />
          <div
            className={cn(
              "relative min-w-0 flex-1 self-stretch rounded-2xl p-3 @3xl:flex-none @3xl:rounded-none @3xl:border-t-[3px] @3xl:border-primary",
              "@3xl:min-h-[calc(6.75rem+1.25rem*var(--rise))]",
              "@3xl:before:absolute @3xl:before:-top-[3px] @3xl:before:left-0 @3xl:before:w-[3px] @3xl:before:bg-primary",
              i > 0 && "@3xl:before:h-5",
              i === 0 && "@3xl:rounded-bl-2xl",
              i === end && "@3xl:rounded-br-2xl",
              i === end ? "bg-primary text-primary-foreground" : tones[i % tones.length],
            )}
          >
            <p className="font-display text-[0.9375rem] leading-snug font-bold">
              <span className={cn("mr-1.5", i < end && "text-primary")}>{i + 1}</span>
              {part.label}
            </p>
            <p
              className={cn(
                "mt-1 text-[0.8125rem] leading-snug",
                i === end ? "opacity-90" : "text-muted-foreground",
              )}
            >
              {bind(part.value)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Each step of a climb is a little bluer than the last.
const tones = [
  "bg-primary/[0.05]",
  "bg-primary/[0.08]",
  "bg-primary/[0.11]",
  "bg-primary/[0.15]",
  "bg-primary/20",
];

// Ideas inside one another, from the widest to the narrowest: every box holds the next one, and
// the narrowest is blue.
function Nest({ figure, art }: Drawn<"formula">) {
  const end = figure.parts.length - 1;
  const box = (i: number): ReactNode => {
    const part = figure.parts[i];
    return (
      part && (
        <div
          className={cn(
            "rounded-2xl p-2 @2xl:p-2.5",
            i === end ? "gloss" : "bg-primary/[0.05] ring-1 ring-primary/15 ring-inset",
          )}
        >
          <div className="flex items-center gap-3 pr-2">
            <Scene name={art.items?.[i]} className="h-12 w-14 shrink-0 @2xl:h-14 @2xl:w-16" />
            <p className="min-w-0 text-sm leading-snug">
              <span className="block font-display text-[0.9375rem] font-bold">{part.label}</span>
              <span className={cn("block", i === end ? "opacity-90" : "text-muted-foreground")}>
                {bind(part.value)}
              </span>
            </p>
          </div>
          {i < end && <div className="mt-2">{box(i + 1)}</div>}
        </div>
      )
    );
  };
  return box(0);
}

// The parts of one whole around it: the whole in the middle, half of the parts on either side,
// each joined to it by a line.
function Hub({ figure, art }: Drawn<"formula">) {
  const half = Math.ceil(figure.parts.length / 2);
  const side = (from: number, to: number, left: boolean) => (
    <dl
      className={cn(
        "grid gap-2.5 @md:grid-cols-2 @2xl:grid-cols-1",
        left ? "@2xl:order-1" : "@2xl:order-3",
      )}
    >
      {figure.parts.slice(from, to).map((part, k) => (
        <div
          key={part.label}
          className={cn(
            "relative flex items-center gap-3 rounded-2xl bg-secondary/60 p-2.5 pr-3",
            "@2xl:after:absolute @2xl:after:top-1/2 @2xl:after:h-px @2xl:after:w-5 @2xl:after:bg-primary/30",
            left ? "@2xl:after:left-full" : "@2xl:after:right-full",
          )}
        >
          <Scene name={art.items?.[from + k + 1]} className="h-12 w-14 shrink-0" />
          <div className="min-w-0 text-sm leading-snug">
            <dt className="font-display text-[0.9375rem] font-bold text-foreground">
              {part.label}
            </dt>
            <dd className="text-muted-foreground">{bind(part.value)}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
  return (
    <div className="grid items-center gap-3 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_minmax(0,1fr)] @2xl:gap-5">
      <Scene name={art.items?.[0]} className="h-36 w-full @2xl:order-2 @2xl:h-56" />
      {side(0, half, true)}
      {side(half, figure.parts.length, false)}
    </div>
  );
}

// A conversation between two sides: each heads a lane, and every turn stands in the lane of the
// side that takes it, one turn per row, so the turns go from side to side.
function Talk({ figure, art }: Drawn<"formula">) {
  const sides = [...new Set(figure.parts.map((part) => part.label))];
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 @2xl:gap-x-6">
      {sides.map((side, s) => (
        <p
          key={side}
          className={cn(
            "flex flex-col items-center gap-1 rounded-2xl p-2.5 text-center font-display text-sm font-bold @md:flex-row @md:gap-3 @md:text-left @md:text-[0.9375rem]",
            s === 0 ? "bg-secondary/60 text-foreground" : "gloss",
          )}
        >
          <Scene
            name={art.items?.[s]}
            className="h-10 w-12 shrink-0 @md:h-12 @md:w-14 @2xl:h-14 @2xl:w-16"
          />
          {side}
        </p>
      ))}
      <ol className="col-span-2 grid grid-cols-subgrid gap-y-2.5">
        {figure.parts.map((part, i) => {
          const s = sides.indexOf(part.label);
          return (
            <li
              key={`${i}-${part.label}`}
              style={{ gridRowStart: i + 1 }}
              className={cn(
                "col-span-2 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm leading-snug font-semibold text-foreground @md:col-span-1",
                s === 0
                  ? "mr-8 rounded-tl-md bg-secondary/60 @md:col-start-1 @md:mr-0"
                  : "ml-8 rounded-tr-md bg-primary/10 @md:col-start-2 @md:ml-0",
              )}
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="sr-only">{part.label}: </span>
                {bind(part.value)}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// A loop and its way out: the steps go round the scene of the loop clockwise, and the last part,
// the exit, stands under them on a blue plate.
function Loop({ figure, art }: Drawn<"formula">) {
  const steps = figure.parts.slice(0, -1);
  const exit = figure.parts.at(-1);
  const right = Math.ceil(steps.length / 2);
  // Clockwise from the top left: down the right column, then up the left one. A step takes two
  // rows of the grid, so a left column that is one step shorter stands in the middle of its height.
  const left = steps.length - right;
  const spot = (i: number) => {
    if (i > 0 && i <= right) return [2 * i - 1, 3];
    return [2 * (i === 0 ? 0 : steps.length - i) + 1 + right - left, 1];
  };
  return (
    <div>
      <ol className="grid gap-2.5 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)] @2xl:items-center @2xl:gap-x-5">
        <li
          aria-hidden
          className="@2xl:col-start-2 @2xl:row-span-[var(--rows)] @2xl:row-start-1"
          style={{ "--rows": 2 * right } as CSSProperties}
        >
          <Scene name={art.items?.[0]} className="mx-auto h-32 w-full @2xl:h-48" />
        </li>
        {steps.map((part, i) => {
          const [row, column] = spot(i);
          return (
            <li
              key={part.label}
              style={{ "--row": row, "--column": column } as CSSProperties}
              className="flex items-center gap-3 rounded-2xl bg-secondary/60 p-3 @2xl:[grid-column:var(--column)] @2xl:[grid-row:var(--row)/span_2]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="min-w-0 text-sm leading-snug">
                <span className="block font-display text-[0.9375rem] font-bold text-foreground">
                  {part.label}
                </span>
                <span className="block text-muted-foreground">{bind(part.value)}</span>
              </p>
            </li>
          );
        })}
      </ol>
      {exit && (
        <p className="gloss mt-3 flex items-center gap-3 rounded-2xl p-2.5 pr-4 text-sm leading-snug">
          <Scene name={art.items?.[1]} className="h-12 w-14 shrink-0" />
          <span className="min-w-0">
            <span className="block font-display text-[0.9375rem] font-bold">{exit.label}</span>
            <span className="block opacity-90">{bind(exit.value)}</span>
          </span>
        </p>
      )}
    </div>
  );
}

// Who talks to whom in an app: the browser only with the server, and the server with the model and
// with the database. The three layers are numbered, and the server, which decides, is blue; the
// model is not a part of the app, so its edge is dashed.
function Layers({ figure, art }: Drawn<"formula">) {
  return (
    <dl className="grid grid-cols-2 gap-x-3 gap-y-9 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.2fr)] @2xl:gap-x-12 @2xl:gap-y-4">
      {figure.parts.map((part, i) => {
        const server = i === 1;
        const model = i === 2;
        return (
          <div
            key={part.label}
            className={cn(
              "relative flex rounded-2xl",
              i < 2
                ? "col-span-2 items-center gap-4 p-4 @2xl:col-span-1 @2xl:row-span-2 @2xl:flex-col @2xl:justify-center @2xl:gap-3 @2xl:p-5 @2xl:text-center"
                : "flex-col items-center gap-2 p-3 text-center @2xl:col-start-3 @2xl:flex-row @2xl:gap-3 @2xl:p-4 @2xl:text-left @3xl:gap-4",
              server
                ? "gloss"
                : model
                  ? "border-2 border-dashed border-primary/40 bg-card"
                  : "bg-secondary/60",
            )}
          >
            {i > 0 && (
              <span
                aria-hidden
                className="absolute -top-9 left-1/2 flex h-9 w-0.5 -translate-x-1/2 items-center justify-center bg-primary/40 @2xl:top-1/2 @2xl:-left-12 @2xl:h-0.5 @2xl:w-12 @2xl:translate-x-0 @2xl:-translate-y-1/2"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-[var(--shadow-card)]">
                  <ArrowUpDown className="size-4 @2xl:hidden" strokeWidth={2.5} />
                  <ArrowLeftRight className="hidden size-4 @2xl:block" strokeWidth={2.5} />
                </span>
              </span>
            )}
            <Scene
              name={art.items?.[i]}
              className={
                i < 2
                  ? "h-20 w-24 shrink-0 @2xl:h-28 @2xl:w-full"
                  : "h-16 w-20 shrink-0 @2xl:h-[4.5rem] @2xl:w-16 @3xl:w-20"
              }
            />
            <div className="min-w-0">
              <dt
                className={cn(
                  "font-display text-lg leading-snug font-bold",
                  !server && "text-foreground",
                )}
              >
                {!model && (
                  <span className="gloss absolute -top-2.5 -left-1.5 flex size-7 items-center justify-center rounded-full text-sm font-extrabold ring-[3px] ring-card @2xl:left-4">
                    {Math.min(i + 1, 3)}
                  </span>
                )}
                {part.label}
              </dt>
              <dd
                className={cn(
                  "mt-1 text-sm leading-snug text-balance",
                  server ? "font-semibold" : "text-muted-foreground",
                )}
              >
                {bind(part.value)}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}

// The tables of a database: the name of each on its head, its fields line by line, and a link
// between the neighbours that refer to one another.
function Tables({ figure, art }: Drawn<"formula">) {
  return (
    <dl className="grid gap-y-8 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-rows-[auto_auto_1fr] @2xl:gap-x-9 @2xl:gap-y-0">
      {figure.parts.map((part, i) => (
        <div
          key={part.label}
          className="relative grid grid-cols-[6.5rem_minmax(0,1fr)] items-center rounded-2xl bg-secondary/60 @2xl:row-span-3 @2xl:grid-cols-1 @2xl:grid-rows-subgrid @2xl:items-stretch"
        >
          {i > 0 && (
            <span
              aria-hidden
              className="absolute -top-8 left-1/2 flex h-8 w-0.5 -translate-x-1/2 items-center justify-center bg-primary/40 @2xl:top-24 @2xl:-left-9 @2xl:h-0.5 @2xl:w-9 @2xl:translate-x-0"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-[var(--shadow-card)]">
                <Link2 className="size-3.5" strokeWidth={2.5} />
              </span>
            </span>
          )}
          <dt className="gloss col-span-2 flex items-center justify-center rounded-t-2xl px-3 py-2 text-center font-display text-[0.9375rem] leading-snug font-bold @2xl:col-span-1">
            {bind(part.label)}
          </dt>
          <Scene
            name={art.items?.[i]}
            className="mx-auto my-3 h-16 w-20 @2xl:my-4 @2xl:h-24 @2xl:w-full @2xl:px-3"
          />
          <dd className="min-w-0">
            <ul className="divide-y divide-primary/15 py-1 text-sm leading-snug font-semibold text-foreground @2xl:border-t @2xl:border-primary/15 @2xl:pt-0">
              {fieldsOf(part.value).map((field) => (
                <li key={field} className="px-3 py-2">
                  {divide(bind(field))}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

// A winding way with a stop for every part: each stop has its scene over it, and the last scene is
// what the way leads to. On a narrow sheet the way runs down the left side.
function Trail({ figure, art }: Drawn<"formula">) {
  const stops = figure.parts.length;
  // The stops lie high and low in turn, a hundred units apart.
  const way = figure.parts
    .slice(1)
    .reduce((path, _, i) => {
      const [from, to] = i % 2 ? [54, 22] : [22, 54];
      const x = 100 * i + 50;
      return `${path}C${x + 50} ${from} ${x + 50} ${to} ${x + 100} ${to}`;
    }, "M0 38C22 38 24 22 50 22")
    .concat(`C${100 * stops - 26} ${stops % 2 ? 22 : 54} ${100 * stops - 22} 38 ${100 * stops} 38`);
  return (
    <div className="relative">
      <svg
        aria-hidden
        viewBox={`0 0 ${100 * stops} 80`}
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        className="absolute top-[4.5rem] left-0 hidden h-20 w-full overflow-visible @2xl:block @3xl:w-[calc(100%-6.5rem)]"
      >
        <path
          d={way}
          strokeWidth={24}
          vectorEffect="non-scaling-stroke"
          className="text-primary/15"
        />
        <path
          d={way}
          strokeWidth={2.5}
          strokeDasharray="8 9"
          vectorEffect="non-scaling-stroke"
          className="text-card dark:text-primary/60"
        />
      </svg>
      {/* The way on a narrow sheet. */}
      <span
        aria-hidden
        className="absolute top-8 bottom-10 left-1 w-6 rounded-full bg-primary/15 after:absolute after:inset-y-3 after:left-1/2 after:-ml-px after:border-l-2 after:border-dashed after:border-card dark:after:border-primary/60 @2xl:hidden"
      />
      <ol
        className="relative grid gap-y-2 @2xl:[grid-template-columns:var(--stops)] @3xl:[grid-template-columns:var(--stops)_6.5rem]"
        style={{ "--stops": `repeat(${stops}, minmax(0, 1fr))` } as CSSProperties}
      >
        {figure.parts.map((part, i) => (
          <li
            key={part.label}
            className={cn(
              "grid grid-cols-[2rem_minmax(0,1fr)_5.5rem] items-center gap-x-3 @2xl:flex @2xl:flex-col @2xl:gap-0 @2xl:px-1 @2xl:text-center",
              i % 2 === 1 && "@2xl:pt-8",
            )}
          >
            <span className="gloss flex size-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ring-4 ring-card @2xl:order-2 @2xl:mt-1.5">
              {i + 1}
            </span>
            <div className="min-w-0 @2xl:order-3 @2xl:mt-4 @2xl:w-full">
              <p className="font-display text-base leading-snug font-bold text-balance text-foreground @2xl:text-[0.9375rem]">
                {divide(bind(part.label))}
              </p>
              <p className="mt-0.5 text-sm leading-snug text-balance text-muted-foreground @2xl:text-[0.8125rem]">
                {divide(bind(part.value))}
              </p>
            </div>
            <Scene
              name={art.items?.[i]}
              className="h-[4.5rem] w-full @2xl:order-1 @2xl:h-[4.5rem]"
            />
          </li>
        ))}
        <li
          aria-hidden
          className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 @2xl:hidden @3xl:block @3xl:pt-[3.5rem]"
        >
          <Scene name={art.items?.[stops]} className="col-start-2 h-24 w-28 @3xl:w-full" />
        </li>
      </ol>
    </div>
  );
}

// Numbers with their sources: a scene, the number large, what it counts and where it comes from. A
// number that grew is drawn as two bars, and every card then gives its scene the whole width.
function Stats({ figure, art }: Drawn<"stats">) {
  const growth = figure.items.map((item) => growthOf(item.value));
  const tall = growth.some(Boolean);
  return (
    <ul
      className={cn(
        "grid gap-3 @2xl:gap-4",
        tall && "@2xl:grid-rows-[auto_auto_1fr] @2xl:gap-y-0",
        figure.items.length === 2 ? "@2xl:grid-cols-2" : "@2xl:grid-cols-3",
      )}
    >
      {figure.items.map((item, i) => {
        const grown = growth[i];
        return (
          <li
            key={item.value}
            className={cn(
              "rounded-2xl bg-secondary/60 p-4 @2xl:p-5",
              tall
                ? "@2xl:row-span-3 @2xl:grid @2xl:grid-rows-subgrid"
                : "flex items-center gap-4 @2xl:flex-col @2xl:items-stretch @2xl:gap-3",
            )}
          >
            <Scene
              name={art.items?.[i]}
              className={
                tall
                  ? "mb-4 h-36 w-full @2xl:mb-5 @2xl:h-44"
                  : "h-16 w-20 shrink-0 @2xl:h-24 @2xl:w-full"
              }
            />
            <div className={cn("min-w-0", tall && "@2xl:contents")}>
              {grown ? (
                <Grown from={grown[0]} to={grown[1]} />
              ) : (
                <p
                  className={cn(
                    "font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap text-primary tabular-nums @2xl:text-[2.125rem]",
                    tall && "text-5xl @2xl:self-end @2xl:text-[4.25rem]",
                  )}
                >
                  {item.value}
                </p>
              )}
              <div>
                <p className="mt-2 text-sm leading-snug font-semibold text-pretty text-foreground">
                  {bind(item.label)}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">{item.source}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// What a count was and what it has become: two bars, each as long as its number.
function Grown({ from, to }: Record<"from" | "to", { text: string; count: number }>) {
  return (
    <p className="font-display leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap tabular-nums">
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="gloss-soft h-8 shrink-0 rounded-md"
          style={{ width: pct(from.count, to.count) }}
        />
        <span className="text-xl text-foreground">{from.text}</span>
      </span>
      <span className="sr-only"> → </span>
      <span className="gloss mt-1.5 flex h-11 items-center justify-end rounded-xl px-4 text-[1.75rem]">
        {to.text}
      </span>
    </p>
  );
}

// A sum written out, value by value, with the sign between two neighbours on the edge of the next.
// The answer stands on a blue plate.
function Equation({ figure, art }: Drawn<"equation">) {
  const end = figure.items.length - 1;
  const counts = art.counted ? figure.items.map((item) => Number(item.value)) : [];
  // The answer of a sum holds the cards of all its terms; that of a subtraction, what is left.
  const cardsOf = (i: number) =>
    (i < end
      ? [i]
      : figure.ops.includes("−")
        ? [end]
        : figure.items.slice(0, end).map((_, k) => k)
    ).flatMap((k) => Array.from({ length: counts[k] ?? 0 }, () => k % end));
  return (
    <ol className="grid gap-4 @2xl:auto-cols-fr @2xl:grid-flow-col">
      {figure.items.map((item, i) => {
        const result = /[=≈]/.test(figure.ops[i - 1] ?? "");
        return (
          <li
            key={item.label}
            className={cn(
              "relative flex items-center rounded-2xl @2xl:flex-col @2xl:items-stretch @2xl:pt-4 @2xl:text-center",
              result ? "bg-primary/15" : "bg-secondary/60",
            )}
          >
            {i > 0 && (
              <span className="absolute -top-2 left-12 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card font-display text-[1.625rem] leading-none font-extrabold text-primary shadow-[var(--shadow-card)] @2xl:top-16 @2xl:-left-2">
                {figure.ops[i - 1]}
              </span>
            )}
            {art.counted ? (
              <Pile
                cards={cardsOf(i)}
                scene={art.items?.[0]}
                across={Math.max(...counts) > 12 ? 5 : i === end ? 3 : 1}
              />
            ) : (
              <Scene
                name={art.items?.[i]}
                className="mx-3 my-3 h-16 w-[4.5rem] shrink-0 @2xl:mx-0 @2xl:my-0 @2xl:h-24 @2xl:w-full @2xl:px-3"
              />
            )}
            <p
              className={cn(
                "flex min-w-0 flex-1 flex-col justify-center self-stretch rounded-2xl px-3 py-3 @2xl:justify-start @2xl:px-1.5 @2xl:pb-4",
                i === end && "gloss",
              )}
            >
              <span
                className={cn(
                  "font-display text-2xl leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap tabular-nums @2xl:text-xl @3xl:text-2xl",
                  i !== end && (result ? "text-primary" : "text-foreground"),
                )}
              >
                {item.value}
              </span>
              <span
                className={cn(
                  "mt-1.5 text-[0.8125rem] leading-tight font-medium text-balance",
                  i === end ? "text-white" : "text-muted-foreground",
                )}
              >
                {bind(item.label)}
              </span>
            </p>
          </li>
        );
      })}
    </ol>
  );
}

const pile = ["gloss", "gloss-soft", "bg-primary/25", "gloss-grey"] as const;

// As many cards as a count says, each in the colour of its term: one on another, or a few or five
// across. Cards drawn by a scene stand in two rows, and those of the second term, the ones taken
// away, are grey.
function Pile({
  cards,
  across,
  scene,
}: {
  cards: readonly number[];
  across: 1 | 3 | 5;
  scene: PictureName | undefined;
}) {
  const box =
    "my-3 h-16 shrink-0 content-end justify-center gap-[3px] @2xl:m-0 @2xl:h-[6.75rem] @2xl:w-full @2xl:gap-1 @2xl:pb-3";
  if (scene) {
    const half = cards.length > 3 ? Math.ceil(cards.length / 2) : cards.length;
    return (
      <span aria-hidden className={cn("mx-2 flex w-[5.25rem] flex-col justify-end", box)}>
        {[cards.slice(0, half), cards.slice(half)].map((row, r) => (
          <span key={r} className="flex justify-center @2xl:gap-2">
            {row.map((term, k) => (
              <Scene
                key={k}
                name={scene}
                className={cn(
                  "h-6 w-7 @2xl:h-[2.625rem] @2xl:w-[3.25rem]",
                  term > 0 && "opacity-55 grayscale",
                )}
              />
            ))}
          </span>
        ))}
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={cn("mx-3 grid w-[4.5rem]", box)}
      style={{ gridTemplateColumns: `repeat(${across}, auto)` }}
    >
      {cards.map((term, k) => (
        <span
          key={k}
          className={cn(
            across === 5
              ? "h-3 w-2.5 rounded-[3px] @2xl:h-5 @2xl:w-6 @2xl:rounded-[5px]"
              : "h-2.5 rounded-[3px] @2xl:h-4 @2xl:rounded-[5px]",
            across === 3 && "w-5 @2xl:w-7",
            across === 1 && "w-12 @2xl:w-16",
            pile[Math.min(term, pile.length - 1)],
          )}
        />
      ))}
    </span>
  );
}

// What was found and what was kept: a ball for each, the blue ones pass to the next line. For
// counts that can be taken in at a glance, up to a few dozen.
function Funnel({ figure, art }: Drawn<"funnel">) {
  return (
    <div className="grid items-center gap-6 @2xl:grid-cols-[12rem_minmax(0,1fr)] @2xl:gap-8">
      <Scene name={art.items?.[0]} className="mx-auto h-48 w-auto @2xl:h-60" />
      <ol className="space-y-5">
        {figure.items.map((item, i) => {
          const kept = figure.items[i + 1]?.value ?? item.value;
          return (
            <li key={item.label}>
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-[2rem] leading-none font-extrabold tracking-[-0.02em] text-primary tabular-nums">
                  {item.value}
                </span>
                <span className="text-[0.9375rem] leading-snug font-semibold text-foreground">
                  {bind(item.label)}
                </span>
              </p>
              <div
                aria-hidden
                className="mt-2 grid max-w-md grid-cols-[repeat(18,minmax(0,1fr))] gap-1 @2xl:gap-1.5"
              >
                {Array.from({ length: item.value }, (_, k) => (
                  <span
                    key={k}
                    className={cn("aspect-square rounded-full", k < kept ? "gloss" : "gloss-grey")}
                  />
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Two sets and what they share, a capsule for each thing: what was found in the upper row, what there
// was to find in the lower one, and what is in both, blue, one under another. What is left over is a
// false alarm in the first set and a miss in the second. The share of the blue ones is the Precision
// of the first and the Recall of the second.
function Overlap({ figure }: { figure: FigureOf<"funnel"> }) {
  const [found, there, both] = figure.items;
  if (!found || !there || !both) return null;
  const extra = found.value - both.value;
  const missed = there.value - both.value;
  const set = (item: typeof found, metric: string) => (
    <div className="flex items-end justify-between gap-4">
      <p className="flex min-w-0 items-baseline gap-2.5">
        <span className="font-display text-[2.125rem] leading-none font-extrabold tracking-[-0.02em] text-foreground tabular-nums">
          {item.value}
        </span>
        <span className="text-sm leading-snug font-semibold text-foreground @2xl:text-[0.9375rem]">
          {bind(item.label)}
        </span>
      </p>
      <p className="shrink-0 text-right leading-none">
        <span className="block text-xs font-semibold text-muted-foreground">{metric}</span>
        <span className="mt-1.5 flex items-baseline justify-end gap-2">
          <span className="hidden text-sm font-semibold text-muted-foreground tabular-nums @2xl:inline">
            {both.value} / {item.value} =
          </span>
          <span className="font-display text-[1.75rem] leading-none font-extrabold tracking-[-0.02em] text-primary tabular-nums">
            {Math.round((both.value / item.value) * 100)}%
          </span>
        </span>
      </p>
    </div>
  );
  const capsule = "h-9 rounded-full @2xl:h-12";
  return (
    <div className="space-y-3">
      {set(found, "Precision")}
      <div
        className="grid gap-x-[2px] gap-y-1.5 @2xl:gap-x-1"
        style={{ gridTemplateColumns: `repeat(${found.value + missed}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden
          className="-mx-1 -my-1.5 rounded-2xl bg-primary/10"
          style={{ gridArea: `1 / ${extra + 1} / 4 / ${found.value + 1}` }}
        />
        {Array.from({ length: found.value }, (_, k) => (
          <span
            key={`found ${k}`}
            aria-hidden
            className={cn(capsule, k < extra ? "gloss-grey" : "gloss")}
            style={{ gridArea: `1 / ${k + 1}` }}
          />
        ))}
        {Array.from({ length: there.value }, (_, k) => (
          <span
            key={`there ${k}`}
            aria-hidden
            className={cn(
              capsule,
              k < both.value ? "gloss" : "border-2 border-dashed border-muted-foreground/60",
            )}
            style={{ gridArea: `3 / ${extra + k + 1}` }}
          />
        ))}
        <p
          className="flex items-baseline justify-center gap-2.5 py-1 text-primary"
          style={{ gridArea: `2 / ${extra + 1} / 3 / ${found.value + 1}` }}
        >
          <span className="font-display text-[2.125rem] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
            {both.value}
          </span>
          <span className="text-sm leading-snug font-semibold @2xl:text-[0.9375rem]">
            {bind(both.label)}
          </span>
        </p>
        <span
          aria-hidden
          className="flex flex-col items-center justify-center gap-0.5 font-display text-lg leading-none font-extrabold text-muted-foreground tabular-nums"
          style={{ gridArea: `2 / 1 / 4 / ${extra + 1}` }}
        >
          <BellRing className="size-4 @2xl:size-5" strokeWidth={2.25} />
          {extra}
        </span>
        <span
          aria-hidden
          className="flex flex-col items-center justify-center gap-0.5 font-display text-lg leading-none font-extrabold text-muted-foreground tabular-nums"
          style={{ gridArea: `1 / ${found.value + 1} / 3 / ${found.value + missed + 1}` }}
        >
          <EyeOff className="size-4 @2xl:size-5" strokeWidth={2.25} />
          {missed}
        </span>
      </div>
      {set(there, "Recall")}
    </div>
  );
}

// A mark of the matrix of analogues: good, partly, poor, could not check.
const signTone: Readonly<Record<string, string>> = {
  "+": "gloss",
  "±": "gloss-soft text-secondary-foreground",
  "−": "gloss-grey text-foreground",
};

function Sign({ mark, small }: { mark: string; small?: boolean | undefined }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display leading-none font-extrabold",
        small ? "size-5 text-xs" : "size-8 text-lg",
        signTone[mark] ?? "border-2 border-dashed border-muted-foreground/50 text-muted-foreground",
      )}
    >
      {mark}
    </span>
  );
}

// Analogues by row and criteria by column. The criteria the conclusion is about are one band. A
// narrow sheet gives every analogue its own list, so no column has to be found by its number.
function Matrix({ figure, art }: Drawn<"matrix">) {
  const [corner, ...criteria] = figure.head;
  const focus = new Set(art.focus);
  const { marks, end } = readLegend(figure.legend);
  const last = figure.rows.length - 1;
  return (
    <>
      <table className="hidden w-full table-fixed text-sm @2xl:table">
        <thead>
          <tr>
            <th scope="col" className="w-[32%] pb-2 text-left font-semibold text-muted-foreground">
              {corner}
            </th>
            {criteria.map((criterion, j) => (
              <th
                key={criterion}
                scope="col"
                className={cn(
                  "px-1 pt-2.5 pb-2 text-center text-[0.8125rem] leading-tight font-semibold",
                  focus.has(j) ? "bg-primary/[0.08] text-primary" : "text-foreground",
                  focus.has(j) && !focus.has(j - 1) && "rounded-tl-xl",
                  focus.has(j) && !focus.has(j + 1) && "rounded-tr-xl",
                )}
              >
                {criterion}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {figure.rows.map((row, i) => (
            <tr key={row.name} className="border-t border-border">
              <th scope="row" className="py-1.5 pr-3 text-left">
                <span className="flex items-center gap-3 font-display text-[0.9375rem] leading-snug font-bold text-foreground">
                  <Scene name={art.items?.[i]} className="h-12 w-14 shrink-0" />
                  <span className="min-w-0">{bind(row.name)}</span>
                </span>
              </th>
              {row.cells.map((mark, j) => (
                <td
                  key={j}
                  className={cn(
                    "text-center",
                    focus.has(j) && "bg-primary/[0.08]",
                    focus.has(j) && i === last && !focus.has(j - 1) && "rounded-bl-xl",
                    focus.has(j) && i === last && !focus.has(j + 1) && "rounded-br-xl",
                  )}
                >
                  <Sign mark={mark} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="space-y-3 @2xl:hidden">
        {figure.rows.map((row, i) => (
          <li key={row.name} className="rounded-2xl bg-secondary/60 p-3">
            <p className="flex items-center gap-3 font-display text-[0.9375rem] leading-snug font-bold text-foreground">
              <Scene name={art.items?.[i]} className="h-12 w-14 shrink-0" />
              <span className="min-w-0">{bind(row.name)}</span>
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[0.8125rem] leading-tight">
              {row.cells.map((mark, j) => (
                <div key={j} className="flex items-center gap-2">
                  <dt className="order-2 min-w-0 text-foreground">{criteria[j]}</dt>
                  <dd className="leading-none">
                    <Sign mark={mark} small />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      {marks.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
          {marks.map(([mark, text]) => (
            <li key={mark} className="flex items-center gap-2">
              <Sign mark={mark} small />
              {text}
            </li>
          ))}
        </ul>
      )}
      {end && (
        <p className="mt-4 flex items-center gap-4 rounded-2xl bg-primary/10 py-3 pr-5 pl-4 text-[0.9375rem] leading-snug font-semibold text-pretty text-foreground">
          <Scene name={art.end} className="h-14 w-14 shrink-0" />
          {bind(end)}
        </p>
      )}
    </>
  );
}

// Attacks and how the agent stood them, before the fixes and after: the shield is whole, cracked or
// broken. Over each run is the number of attacks it has held, out of all.
const shieldOf: Readonly<Record<string, PictureName>> = {
  "+": "shield",
  "±": "dented",
  "−": "pierced",
};

function Shields({ figure, art }: Drawn<"matrix">) {
  const [corner, ...runs] = figure.head;
  const { marks } = readLegend(figure.legend);
  const meaning = new Map(marks);
  const last = runs.length - 1;
  return (
    <>
      <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
        <thead>
          <tr className="align-bottom">
            <th
              scope="col"
              className="pr-3 pb-3 text-left text-[0.8125rem] font-semibold text-muted-foreground"
            >
              {corner}
            </th>
            {runs.map((run, j) => (
              <th
                key={run}
                scope="col"
                className="w-[5.125rem] px-0.5 pb-2 @md:w-32 @2xl:w-40 @2xl:px-1.5"
              >
                <span
                  className={cn(
                    "flex h-full flex-col items-center gap-1 rounded-2xl px-0.5 py-2 text-center @2xl:px-2 @2xl:py-3",
                    j === last ? "gloss" : "bg-secondary text-foreground",
                  )}
                >
                  <span className="font-display text-2xl leading-none font-extrabold tabular-nums @2xl:text-3xl">
                    {figure.rows.filter((row) => row.cells[j] === "+").length}
                    <span className="text-sm opacity-75 @2xl:text-base">
                      {" "}
                      / {figure.rows.length}
                    </span>
                  </span>
                  <span className="text-[0.65rem] leading-tight font-semibold @md:text-xs">
                    {divide(run)}
                  </span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {figure.rows.map((row, i) => {
            // What the fixes have changed stands out.
            const fixed = row.cells[0] !== row.cells[last] && "bg-primary/[0.07]";
            return (
              <tr key={row.name}>
                <th
                  scope="row"
                  className={cn(
                    "rounded-l-xl py-1.5 pr-1 pl-1.5 text-left @2xl:pr-2 @2xl:pl-3",
                    fixed,
                  )}
                >
                  <span className="flex items-center gap-1.5 font-display text-[0.8125rem] leading-snug font-bold text-foreground @2xl:gap-4 @2xl:text-[0.9375rem]">
                    <Scene
                      name={art.items?.[i]}
                      className="h-10 w-10 shrink-0 @2xl:h-12 @2xl:w-16"
                    />
                    <span className="min-w-0 @2xl:hyphens-none">{divide(bind(row.name))}</span>
                  </span>
                </th>
                {row.cells.map((mark, j) => (
                  <td
                    key={j}
                    className={cn("relative py-1.5", fixed, j === last && "rounded-r-xl")}
                  >
                    {j > 0 && (
                      <ArrowRight
                        aria-hidden
                        className="absolute top-1/2 left-0 size-4 -translate-x-1/2 -translate-y-1/2 text-primary/60 @2xl:size-5"
                        strokeWidth={2.5}
                      />
                    )}
                    <Scene
                      name={shieldOf[mark]}
                      className="mx-auto h-10 w-10 @2xl:h-12 @2xl:w-12"
                    />
                    <span className="sr-only">{meaning.get(mark) ?? mark}</span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
        {marks.map(([mark, text]) => (
          <li key={mark} className="flex items-center gap-2">
            <Scene name={shieldOf[mark]} className="h-6 w-6 shrink-0" />
            {text}
          </li>
        ))}
      </ul>
    </>
  );
}

// Three conditions drawn as circles and the place where they meet. The numbers stand on the circles
// of the scene and in the list beside it.
function Venn({ figure, art }: Drawn<"venn">) {
  return (
    <div className="grid items-center gap-6 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:gap-8">
      <div aria-hidden className="relative mx-auto">
        <Scene name={art.items?.[0]} className="h-60 w-auto @3xl:h-72" />
        {vennSpots.map((spot, i) => (
          <span
            key={i}
            className="gloss absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-sm font-extrabold ring-4 ring-card"
            style={spot}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div>
        <ol className="space-y-2.5">
          {figure.items.map((item, i) => (
            <li key={item.title} className="flex gap-3 rounded-2xl bg-secondary/60 p-3.5">
              <span className="gloss flex size-7 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-display text-base leading-snug font-bold text-foreground">
                  {item.title}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-pretty text-muted-foreground">
                  {bind(item.text)}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="gloss mt-2.5 flex items-center gap-3 rounded-2xl p-3.5 font-display text-lg leading-none font-extrabold">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[oklch(0.5_0.18_256)]">
            <Star aria-hidden className="size-4 fill-current" />
          </span>
          {figure.center}
        </p>
      </div>
    </div>
  );
}

// An arrow between two neighbours of a row, on the edge of the second.
function Between({ first, at }: { first: boolean; at: string }) {
  if (first) return null;
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -left-5 z-10 hidden size-7 items-center justify-center rounded-full bg-card text-primary shadow-[var(--shadow-card)] @2xl:flex",
        at,
      )}
    >
      <ArrowRight className="size-4" strokeWidth={2.5} />
    </span>
  );
}

// A case told in parts: who, in what situation, what is lost, how much and how often.
function CaseParts({ figure, art }: Drawn<"formula">) {
  // Six parts or more do not fit one row: they take three columns, one row under the other.
  const rows = figure.parts.length > 5;
  return (
    <dl
      className={cn(
        "grid gap-3",
        rows
          ? "@2xl:grid-cols-3"
          : "@2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-rows-[auto_auto_1fr] @2xl:gap-y-0",
      )}
    >
      {figure.parts.map((part, i) => (
        <div
          key={part.label}
          className={cn(
            "relative flex items-center gap-4 rounded-2xl bg-secondary/60 p-3",
            !rows &&
              "@2xl:row-span-3 @2xl:grid @2xl:grid-rows-subgrid @2xl:items-start @2xl:gap-0 @2xl:p-4",
          )}
        >
          <Between
            first={i === 0 || (rows && i % 3 === 0)}
            at={rows ? "top-1/2 -translate-y-1/2" : "top-16"}
          />
          <Scene
            name={art.items?.[i]}
            className={cn(
              "h-16 w-20 shrink-0",
              !rows && "@2xl:mx-auto @2xl:mb-3 @2xl:h-24 @2xl:w-full",
            )}
          />
          <div className={cn("min-w-0", !rows && "@2xl:contents")}>
            <dt className="text-xs font-semibold tracking-wide text-primary uppercase">
              {bind(part.label)}
            </dt>
            <dd className="mt-1 text-sm leading-snug font-semibold text-pretty text-foreground">
              <Marked
                text={part.value}
                value={art.numbers?.[i]}
                className={
                  /\D/.test(art.numbers?.[i] ?? "")
                    ? "text-2xl @2xl:text-xl @3xl:text-2xl"
                    : "text-3xl"
                }
              />
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

// One row of a record that is kept line by line: its columns, and what is written in each.
function Row({ figure, art }: Drawn<"formula">) {
  return (
    <dl className="overflow-hidden rounded-2xl border border-primary/20 @2xl:grid @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-rows-[auto_auto_auto]">
      {figure.parts.map((part, i) => (
        <div
          key={part.label}
          className={cn(
            "grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-4 px-3 py-2.5 @2xl:row-span-3 @2xl:grid-cols-1 @2xl:grid-rows-subgrid @2xl:p-0 @2xl:text-center",
            i > 0 && "border-t border-primary/15 @2xl:border-t-0 @2xl:border-l",
          )}
        >
          <dt className="col-start-2 text-xs leading-snug font-semibold text-balance text-primary @2xl:col-start-1 @2xl:row-start-1 @2xl:flex @2xl:items-center @2xl:justify-center @2xl:self-stretch @2xl:bg-primary/10 @2xl:px-2 @2xl:py-2.5">
            {bind(part.label)}
          </dt>
          <Scene
            name={art.items?.[i]}
            className="col-start-1 row-span-2 row-start-1 h-12 w-full @2xl:row-span-1 @2xl:row-start-2 @2xl:mt-4 @2xl:h-20 @2xl:px-3"
          />
          <dd className="col-start-2 text-sm leading-snug font-semibold text-balance text-foreground @2xl:col-start-1 @2xl:row-start-3 @2xl:self-start @2xl:px-2 @2xl:pt-3 @2xl:pb-4">
            {bind(part.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Criteria with the marks each can get. A third digit in the value names a mark that stops the
// candidate, so its circle is struck out.
function Marks({ figure, art }: Drawn<"formula">) {
  return (
    <dl className="grid grid-cols-2 gap-2.5 @md:gap-3 @3xl:grid-cols-3">
      {figure.parts.map((part, i) => {
        const [low = 0, high = 0, stop] = (part.value.match(/\d/g) ?? []).map(Number);
        const scale = Array.from({ length: high - low + 1 }, (_, k) => low + k);
        return (
          <div
            key={part.label}
            className="flex flex-col gap-2 rounded-2xl bg-secondary/60 p-3 @md:flex-row @md:items-center @md:gap-3"
          >
            <Scene
              name={art.items?.[i]}
              className="h-16 w-full object-left @md:h-20 @md:w-[4.75rem] @md:shrink-0 @md:object-center"
            />
            <div className="min-w-0">
              <dt className="font-display text-[0.9375rem] leading-snug font-bold text-foreground">
                {part.label}
              </dt>
              <dd className="mt-2">
                <span aria-hidden className="flex gap-1.5">
                  {scale.map((mark) => (
                    <MarkDisc key={mark} value={mark} struck={mark === stop} />
                  ))}
                </span>
                <span
                  className={cn(
                    stop === undefined
                      ? "sr-only"
                      : "mt-1.5 block text-xs font-semibold text-muted-foreground",
                  )}
                >
                  {part.value}
                </span>
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}

// A mark from 0 to 2: the higher, the bluer.
function MarkDisc({ value, struck }: { value: number; struck?: boolean | undefined }) {
  return (
    <span
      className={cn(
        "relative flex size-7 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold tabular-nums",
        value >= 2
          ? "gloss"
          : value === 1
            ? "gloss-soft text-secondary-foreground"
            : "gloss-grey text-foreground",
      )}
    >
      {value}
      {struck && (
        <span className="absolute inset-x-[-2px] top-1/2 h-[3px] -translate-y-1/2 -rotate-45 rounded-full bg-foreground" />
      )}
    </span>
  );
}

// One sentence in three parts, read from left to right.
function Phrase({ figure, art }: Drawn<"formula">) {
  return (
    <dl className="grid gap-3 @2xl:grid-flow-col @2xl:auto-cols-fr">
      {figure.parts.map((part, i) => (
        <div
          key={part.label}
          className="relative flex items-center gap-4 rounded-2xl bg-secondary/60 p-4 @2xl:flex-col @2xl:items-stretch @2xl:gap-0 @2xl:p-5"
        >
          <Between first={i === 0} at="top-20" />
          <Scene
            name={art.items?.[i]}
            className="h-20 w-24 shrink-0 @2xl:mx-auto @2xl:mb-4 @2xl:h-32 @2xl:w-full"
          />
          <div className="min-w-0">
            <dt className="font-display text-2xl leading-none font-extrabold tracking-[-0.02em] text-primary">
              {part.label}
            </dt>
            <dd className="mt-2 text-base leading-snug font-semibold text-pretty text-foreground">
              {bind(part.value)}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

// Places or kinds side by side, each with its own scene and a note under it.
function Cards({ figure, art }: Drawn<"cards">) {
  // The note is a piece of the case, or what the card must not do.
  const NoteIcon = art.ban ? Ban : ArrowRight;
  return (
    <ol className="grid gap-3 @xl:grid-cols-2 @xl:gap-4">
      {figure.items.map((item, i) => (
        <li
          key={item.title}
          className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-3 rounded-2xl bg-secondary/60 p-4 @3xl:grid-cols-[minmax(0,1fr)_8rem] @3xl:p-5"
        >
          <div className="flex h-full min-w-0 flex-col">
            <p className="flex items-center gap-2.5 font-display text-lg leading-snug font-bold text-foreground">
              <span className="gloss flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold">
                {i + 1}
              </span>
              {item.title}
            </p>
            <p className="mt-2 text-sm leading-snug text-pretty text-muted-foreground">
              {bind(item.text)}
            </p>
            <p className="mt-auto flex items-start gap-1.5 pt-3 text-sm leading-snug font-semibold text-primary">
              <NoteIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
              {bind(item.note)}
            </p>
          </div>
          <Scene name={art.items?.[i]} className="h-24 w-full @3xl:h-28" />
        </li>
      ))}
    </ol>
  );
}

// The states of one screen, each on the phone of the person who sees it: its scene, the words there
// and what else the screen holds.
function Screens({ figure, art }: Drawn<"cards">) {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-6 @2xl:grid-cols-4 @2xl:gap-x-5">
      {figure.items.map((item, i) => (
        <li key={item.title} className="row-span-3 grid grid-rows-subgrid gap-y-0">
          <div className="mx-auto flex w-full max-w-48 flex-col rounded-[1.625rem] border-[5px] border-primary bg-card px-2.5 pt-2 pb-3 shadow-[var(--shadow-card)]">
            <span aria-hidden className="mx-auto h-1.5 w-9 rounded-full bg-primary/25" />
            <Scene name={art.items?.[i]} className="mt-3 h-20 w-full @2xl:h-24" />
            <p className="my-auto py-3 text-center text-[0.8125rem] leading-snug font-semibold text-balance text-foreground">
              {bind(unquoted(item.note))}
            </p>
            <ScreenPart state={art.screens?.[i]} />
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 font-display text-base leading-snug font-bold text-foreground">
            <span className="gloss flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold">
              {i + 1}
            </span>
            {item.title}
          </p>
          <p className="mt-1 text-center text-sm leading-snug text-balance text-muted-foreground">
            {bind(item.text)}
          </p>
        </li>
      ))}
    </ol>
  );
}

// A bar on its way, an empty field, a button to try again or the rows of a result.
function ScreenPart({ state }: { state: NonNullable<FigureArt["screens"]>[number] | undefined }) {
  return (
    <span aria-hidden className="flex h-9 flex-col items-center justify-center gap-1.5">
      {state === "loading" ? (
        <span className="gloss-track h-2.5 w-full rounded-full">
          <span className="gloss block h-full w-3/5 rounded-full" />
        </span>
      ) : state === "empty" ? (
        <span className="flex h-full w-full items-center rounded-lg border-2 border-dashed border-primary/40 px-2.5">
          <span className="h-4 w-0.5 bg-primary" />
        </span>
      ) : state === "error" ? (
        <span className="gloss h-7 w-3/5 rounded-full" />
      ) : (
        [0, 1, 2].map((row) => (
          <span key={row} className="flex w-full items-center gap-1.5">
            <span className="gloss size-2 shrink-0 rounded-full" />
            <span className="h-1.5 flex-1 rounded-full bg-primary/20" />
            <span className="h-1.5 w-1/3 rounded-full bg-primary/35" />
          </span>
        ))
      )}
    </span>
  );
}

// One aim and what guards it. The aim stands on a blue plate, and the number each has to reach or
// to keep is drawn large.
function Targets({ figure, art }: Drawn<"cards">) {
  return (
    <ol className="grid gap-3 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-rows-[auto_1fr] @2xl:gap-x-4 @2xl:gap-y-0">
      {figure.items.map((item, i) => {
        const main = i === 0;
        return (
          <li
            key={item.title}
            className={cn(
              "flex items-center rounded-2xl @2xl:row-span-2 @2xl:grid @2xl:grid-rows-subgrid",
              main ? "bg-primary/15" : "bg-secondary/60",
            )}
          >
            <Scene
              name={art.items?.[i]}
              className="mx-3 my-3 h-20 w-20 shrink-0 @2xl:mx-auto @2xl:my-4 @2xl:h-28 @2xl:w-full"
            />
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col self-stretch rounded-2xl p-4 @2xl:px-5 @2xl:pb-5",
                main && "gloss",
              )}
            >
              <p className="font-display text-base leading-snug font-bold">{item.title}</p>
              <p
                className={cn(
                  "mt-1 text-sm leading-snug",
                  main ? "text-white/90" : "text-muted-foreground",
                )}
              >
                {item.text}
              </p>
              <p
                className={cn(
                  "mt-auto pt-3 text-sm leading-snug font-semibold text-pretty",
                  !main && "text-foreground",
                )}
              >
                <Marked
                  text={item.note}
                  value={measureOf(item.note)}
                  className={cn("text-[1.75rem]", main && "text-white")}
                />
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// More kinds than two rows of two can hold: one row of equal columns whose titles, texts and notes
// stand on common lines, or a list on a narrow sheet.
function CardRow({ figure, art }: Drawn<"cards">) {
  // Six columns are narrow: their titles are set smaller and nearer to the edge.
  const narrow = figure.items.length > 5;
  return (
    <ol className="grid gap-3 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:grid-rows-[auto_auto_1fr_auto] @3xl:gap-y-0">
      {figure.items.map((item, i) => (
        <li
          key={item.title}
          className={cn(
            "flex items-center gap-4 rounded-2xl bg-secondary/60 p-3 @3xl:row-span-4 @3xl:grid @3xl:grid-rows-subgrid @3xl:items-start @3xl:gap-0",
            narrow && "@3xl:px-2",
          )}
        >
          <Scene
            name={art.items?.[i]}
            className="h-20 w-[5.5rem] shrink-0 @3xl:mb-3 @3xl:h-24 @3xl:w-full"
          />
          <div className="min-w-0 flex-1 @3xl:contents">
            <p
              className={cn(
                "font-display text-base leading-snug font-bold text-foreground",
                narrow && "@3xl:text-sm",
              )}
            >
              {divide(item.title)}
            </p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-pretty text-muted-foreground">
              {divide(bind(item.text))}
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug font-semibold text-pretty text-primary @3xl:mt-3 @3xl:self-stretch @3xl:border-t @3xl:border-primary/20 @3xl:pt-2">
              {bind(item.note)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Candidates as columns: the height is the score, the dashed line is the pass mark.
function Scores({ figure, art }: Drawn<"scores">) {
  const rem = (score: number) => `calc(var(--point) * ${score})`;
  const count = figure.items.length;
  // Four columns do not fit a phone: there they stand two by two, each pair over its own pass mark.
  const pairs = count > 3;
  return (
    <div className="[--point:0.95rem] @2xl:[--point:1.15rem]">
      {/* The pass mark is named above the columns, where no scene can cover it. */}
      <p className="mb-4 flex items-center gap-2 text-xs font-semibold text-pretty text-muted-foreground">
        <span aria-hidden className="w-6 shrink-0 border-t-2 border-dashed border-foreground/40" />
        {figure.markLabel}
      </p>
      <ol
        className={cn(
          "relative grid gap-x-3 @2xl:gap-x-6",
          pairs
            ? "grid-cols-2 grid-rows-[auto_auto_auto_auto] @md:grid-cols-[repeat(var(--columns),minmax(0,1fr))] @md:grid-rows-[auto_auto]"
            : "grid-cols-[repeat(var(--columns),minmax(0,1fr))] grid-rows-[auto_auto]",
        )}
        style={{ "--columns": count } as CSSProperties}
      >
        {figure.items.map((item, i) => (
          <li
            key={item.name}
            className={cn(
              "grid grid-cols-1 grid-rows-subgrid [grid-column:var(--column)] [grid-row:var(--row)]",
              pairs && "@md:[grid-column:var(--place)] @md:[grid-row:1/span_2]",
              pairs && i > 1 && "mt-6 @md:mt-0",
            )}
            style={
              {
                "--column": pairs ? (i % 2) + 1 : i + 1,
                "--row": `${pairs ? 2 * Math.floor(i / 2) + 1 : 1} / span 2`,
                "--place": i + 1,
              } as CSSProperties
            }
          >
            <div className="relative z-10 flex flex-col justify-end">
              <Scene name={art.items?.[i]} className="mx-auto -mb-1 h-20 w-full @2xl:h-28" />
              <div
                className={cn(
                  // A low column still holds its number, and stays under the pass mark.
                  "mx-auto flex min-h-[2.5rem] w-full max-w-48 justify-center rounded-t-2xl @2xl:min-h-[3.1rem]",
                  item.score < 3 ? "items-center" : "items-start pt-2 @2xl:pt-3",
                  item.pass ? "gloss" : i === 1 ? "gloss-soft" : "gloss-grey",
                )}
                style={{ height: rem(item.score) }}
              >
                <span className="font-display leading-none font-extrabold tabular-nums">
                  <span
                    className={cn(
                      "text-3xl tracking-[-0.02em] @2xl:text-4xl",
                      !item.pass && "text-foreground",
                    )}
                  >
                    {item.score}
                  </span>
                  <span className={cn("ml-1 text-sm", !item.pass && "text-foreground/70")}>
                    / {figure.max}
                  </span>
                </span>
              </div>
            </div>
            <div className="border-t-[3px] border-primary pt-3 text-center">
              <p className="font-display text-sm leading-snug font-bold text-balance text-foreground @2xl:text-base">
                {item.name}
              </p>
              <p
                className={cn(
                  "mx-auto mt-2 inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl px-1.5 py-1 text-[0.6875rem] leading-snug font-semibold text-balance @2xl:px-2.5 @2xl:text-xs",
                  item.pass ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                )}
              >
                {item.pass && <Check aria-hidden className="size-3.5 shrink-0" strokeWidth={3} />}
                {item.verdict}
              </p>
            </div>
          </li>
        ))}
        {/* The pass mark lies behind the columns, over the whole width of their row. */}
        {(pairs ? [1, 3] : [1]).map((row) => (
          <li
            key={row}
            aria-hidden
            className={cn("pointer-events-none relative self-end", row > 1 && "@md:hidden")}
            style={{ gridColumn: "1 / -1", gridRow: row, height: rem(figure.mark) }}
          >
            <span className="absolute inset-x-0 top-0 border-t-2 border-dashed border-foreground/40" />
          </li>
        ))}
      </ol>
    </div>
  );
}

// What to avoid and what to do instead, said line by line.
function Contrast({ figure, art }: Drawn<"contrast">) {
  const [badArt, goodArt] = art.items ?? [];
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 @xl:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] @xl:gap-2">
        <div className="flex flex-col items-center gap-2 text-center @xl:flex-row @xl:gap-4 @xl:text-left">
          <Scene name={badArt} className="h-20 w-auto @xl:h-24" />
          <p className="font-display text-base leading-snug font-bold text-balance text-muted-foreground @xl:text-lg">
            {figure.bad}
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center @xl:col-start-3 @xl:flex-row @xl:gap-4 @xl:text-left">
          <Scene name={goodArt} className="h-20 w-auto @xl:h-24" />
          <p className="font-display text-base leading-snug font-bold text-balance text-primary @xl:text-lg">
            {figure.good}
          </p>
        </div>
      </div>
      <ul className="mt-4 space-y-4 @xl:space-y-2.5">
        {figure.rows.map(([bad, good]) => (
          <li
            key={bad}
            className="grid items-stretch gap-1.5 @xl:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] @xl:gap-2"
          >
            <p className="flex items-center gap-2.5 rounded-2xl rounded-bl-md bg-muted px-4 py-3 text-sm leading-snug text-muted-foreground @max-xl:mr-8">
              <span className="sr-only">{figure.bad}: </span>
              <X aria-hidden className="size-4 shrink-0" strokeWidth={3} />
              <span className="min-w-0 text-pretty">{bind(bad)}</span>
            </p>
            <ArrowRight
              aria-hidden
              className="hidden size-5 self-center justify-self-center text-primary @xl:block"
              strokeWidth={2.5}
            />
            <p className="flex items-center gap-2.5 rounded-2xl rounded-br-md bg-primary/10 px-4 py-3 text-sm leading-snug font-semibold text-foreground @max-xl:ml-8">
              <span className="sr-only">{figure.good}: </span>
              <Check aria-hidden className="size-4 shrink-0 text-primary" strokeWidth={3} />
              <span className="min-w-0 text-pretty">{bind(good)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Minutes of one talk: every part is as long as it takes and starts where the last one ended.
function Timeline({ figure, art }: Drawn<"timeline">) {
  const total = figure.items.at(-1)?.to ?? 1;
  return (
    <div className="grid items-center gap-6 @2xl:grid-cols-[9.5rem_minmax(0,1fr)] @2xl:gap-7">
      <Scene name={art.items?.[0]} className="mx-auto h-36 w-auto @2xl:h-48" />
      <ol className="space-y-3.5 @2xl:space-y-2.5">
        {figure.items.map((item) => (
          <li
            key={item.from}
            className="grid items-center gap-x-5 gap-y-1.5 @2xl:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <p className="flex items-baseline gap-3 @2xl:justify-between">
              <span className="order-2 text-sm leading-snug font-semibold text-foreground @2xl:order-1">
                {bind(item.label)}
              </span>
              <span className="order-1 text-xs font-medium whitespace-nowrap text-muted-foreground tabular-nums @2xl:order-2">
                {item.from}–{item.to} {figure.unit}
              </span>
            </p>
            <div className="gloss-track relative h-9 rounded-full">
              <span
                className="gloss absolute inset-y-0 flex items-center justify-center rounded-full font-display text-base font-extrabold tabular-nums"
                style={{ left: pct(item.from, total), width: pct(item.to - item.from, total) }}
              >
                {item.to - item.from}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// From a complaint to its cause: what people say is above the water, the answers to «почему?» go
// deeper, and the last one is the cause. The scene's water line (34% of its height) lies on the
// line between the two parts of the sheet.
const depth = [
  "bg-card text-foreground",
  "bg-primary/10 text-foreground",
  "bg-primary/15 text-foreground",
  "bg-primary/25 text-foreground",
];

function Chain({ figure, art }: Drawn<"chain">) {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/15 [--berg:13rem] @2xl:[--berg:22.5rem]">
      <div className="flex min-h-20 items-center p-4 pb-[calc(var(--berg)*0.34+0.75rem)] @2xl:min-h-36 @2xl:pb-4 @2xl:pl-[20rem]">
        <p className="font-display text-lg leading-snug font-bold text-balance text-foreground">
          {bind(figure.start)}
        </p>
      </div>
      <div className="relative border-t-2 border-primary/40 bg-linear-to-b from-primary/[0.05] to-primary/20 p-4 pt-[9.5rem] @2xl:min-h-64 @2xl:py-5 @2xl:pl-[20rem]">
        <Scene
          name={art.items?.[0]}
          className="absolute top-0 left-1/2 h-[var(--berg)] w-auto -translate-x-1/2 -translate-y-[34%] @2xl:left-2 @2xl:translate-x-0"
        />
        <ol className="space-y-2">
          {figure.items.map((item, i) => {
            const last = i === figure.items.length - 1;
            return (
              <li
                key={item}
                className={cn(
                  "flex items-center gap-3 rounded-xl py-2.5 pr-4 pl-2.5 text-sm leading-snug font-semibold",
                  last ? "gloss" : depth[Math.min(i, depth.length - 1)],
                )}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold",
                    last
                      ? "bg-white text-[oklch(0.5_0.18_256)]"
                      : i === 0
                        ? "bg-primary/10 text-primary"
                        : "bg-card text-primary",
                  )}
                >
                  {i + 1}
                </span>
                {/* Where the last step and the end do not fit one line, the end stands under it. */}
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="min-w-0 grow text-pretty">{bind(item)}</span>
                  {last && (
                    <span className="max-w-full rounded-full bg-white px-3 py-1 text-xs font-bold text-[oklch(0.5_0.18_256)]">
                      {figure.end}
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// The way of one thing through an app: what comes in, the numbered blocks that work on it and where
// it ends. Every block says who does its work, and one with something special about it, the
// novelty, stands on a blue plate with a star.
function Pipe({ figure, art }: Drawn<"chain">) {
  const last = figure.items.length - 1;
  const gate = (text: string, scene: PictureName | undefined, out: boolean) => (
    <p
      className={cn(
        "relative grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 font-display text-base leading-snug font-bold text-foreground @2xl:flex",
        out && "@2xl:col-start-2 @2xl:row-start-1 @2xl:flex-row-reverse",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-[0.9375rem] h-1/2 w-0.5 bg-primary @2xl:hidden",
          out ? "top-0" : "bottom-0",
        )}
      />
      <span
        aria-hidden
        className="relative mx-auto size-4 rounded-full border-[3px] border-primary bg-card @2xl:hidden"
      />
      <span className="flex min-w-0 items-center gap-3 py-1 @2xl:contents">
        <Scene name={scene} className="h-14 w-16 shrink-0" />
        {bind(text)}
      </span>
    </p>
  );
  return (
    <div className="@2xl:grid @2xl:grid-cols-2 @2xl:gap-y-1">
      {gate(figure.start, art.items?.[0], false)}
      <ol className="@2xl:col-span-2 @2xl:grid @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-rows-[auto_auto_auto_1fr] @2xl:gap-x-2.5">
        {figure.items.map((item, i) => {
          const { title, who, mark } = blockOf(item);
          const Who = whoIcon[art.by?.[i] ?? "code"];
          return (
            <li
              key={item}
              className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 py-1.5 @2xl:row-span-4 @2xl:grid-cols-1 @2xl:grid-rows-subgrid @2xl:items-stretch @2xl:py-0"
            >
              {/* The way: down the left side on a phone, across the sheet on a wide screen. */}
              <span
                aria-hidden
                className="absolute inset-y-0 left-[0.9375rem] w-0.5 bg-primary @2xl:hidden"
              />
              <div className="relative flex h-8 items-center justify-center @2xl:mb-3">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 hidden h-[3px] bg-primary @2xl:block",
                    i === 0 && "rounded-l-full",
                    i === last ? "right-2" : "-right-2.5",
                  )}
                />
                {i === last && (
                  <span
                    aria-hidden
                    className="absolute right-0 hidden border-y-[7px] border-l-[11px] border-y-transparent border-l-primary @2xl:block"
                  />
                )}
                <span className="gloss relative flex size-8 items-center justify-center rounded-full font-display text-sm font-extrabold ring-4 ring-card">
                  {i + 1}
                </span>
              </div>
              <div
                className={cn(
                  "grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-x-3 rounded-2xl p-3 @2xl:row-span-3 @2xl:grid-cols-1 @2xl:grid-rows-subgrid @2xl:items-start @2xl:gap-0 @2xl:p-2.5 @2xl:pb-3",
                  mark ? "gloss" : "bg-secondary/60",
                )}
              >
                <Scene
                  name={art.items?.[i + 1]}
                  className="col-start-2 row-span-2 row-start-1 h-16 w-full @2xl:col-start-1 @2xl:row-span-1 @2xl:mb-3 @2xl:h-24"
                />
                <p
                  className={cn(
                    "font-display text-[0.9375rem] leading-snug font-bold @2xl:text-sm",
                    !mark && "text-foreground",
                  )}
                >
                  {divide(bind(title))}
                </p>
                <p
                  className={cn(
                    "mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.8125rem] leading-tight font-semibold @2xl:mt-2",
                    !mark && "text-primary",
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <Who aria-hidden className="size-4 shrink-0" />
                    {who}
                  </span>
                  {mark && (
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-[oklch(0.5_0.18_256)]">
                      <Star aria-hidden className="size-3 shrink-0 fill-current" />
                      {mark}
                    </span>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      {gate(figure.end, art.items?.[last + 2], true)}
    </div>
  );
}

// Three ways a study can end.
const outcomeTone = {
  go: "bg-primary text-primary-foreground border-primary",
  change: "bg-primary/10 text-foreground border-primary",
  stop: "bg-muted text-foreground border-muted-foreground/60",
} as const;

function Outcomes({ figure, art }: Drawn<"outcomes">) {
  return (
    <ul className="grid gap-4 @2xl:grid-cols-3">
      {figure.items.map((item, i) => (
        <li
          key={item.title}
          className="flex items-center gap-3 @2xl:flex-col @2xl:items-stretch @2xl:gap-0"
        >
          <Scene
            name={art.items?.[i]}
            className="h-24 w-24 shrink-0 @2xl:mx-auto @2xl:h-36 @2xl:w-full"
          />
          <div
            className={cn(
              "min-w-0 flex-1 rounded-2xl p-4 @2xl:rounded-t-none @2xl:border-t-[3px] @2xl:p-5",
              outcomeTone[item.tone],
            )}
          >
            <p className="font-display text-lg leading-snug font-extrabold">{item.title}</p>
            <p
              className={cn(
                "mt-1.5 text-sm leading-snug text-pretty",
                item.tone === "go" ? "opacity-95" : "text-muted-foreground",
              )}
            >
              {bind(item.text)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

// A cell that is only a digit becomes a disc: a step's number in the first column, a mark (0 to 2)
// elsewhere. A column of counts («Найдено») keeps its numbers as they are.
function cell(text: string, column: number, counts = false): ReactNode {
  if (!isDigit(text) || counts) return text;
  if (column > 0) return <MarkDisc value={Number(text)} />;
  return (
    <span className="gloss flex size-7 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold">
      {text}
    </span>
  );
}

const isDigit = (text: string | undefined) => /^\d$/.test(text ?? "");
const isCount = (rows: readonly (readonly string[])[], column: number) =>
  column > 0 &&
  rows.every((row) => /^\d+$/.test(row[column] ?? "")) &&
  rows.some((row) => Number(row[column]) > 2);
const countClass = "font-display text-base font-bold text-foreground tabular-nums";
// «42%» and «Около 20%»: a column of shares, to be seen first.
const isShare = (rows: readonly (readonly string[])[], column: number) =>
  column > 0 && rows.every((row) => /^\D{0,8}\d+%$/.test(row[column] ?? ""));
const shareClass = "font-display text-base font-bold whitespace-nowrap text-primary";

// The same table twice: rows on a wide sheet, a card per row where it would not fit.
function ArtTable({ table }: { table: NonNullable<TheoryBlock["table"]> }) {
  const wide = table.head.length > 2;
  const long = table.head.length > 4;
  const counts = new Set(table.head.flatMap((_, j) => (isCount(table.rows, j) ? [j] : [])));
  const shares = new Set(table.head.flatMap((_, j) => (isShare(table.rows, j) ? [j] : [])));
  return (
    <div className="@container overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <table
        className={cn(
          "w-full text-left text-sm",
          long ? "hidden @2xl:table" : wide && "hidden @xl:table",
        )}
      >
        <thead className="bg-secondary text-secondary-foreground">
          <tr>
            {table.head.map((text, j) => (
              <th
                key={j}
                scope="col"
                className={cn("py-2.5 align-middle font-semibold", long ? "px-3" : "px-4")}
              >
                {cell(text, j)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-t border-border">
              {row.map((text, j) => (
                <td
                  key={j}
                  className={cn(
                    "py-2.5 leading-snug text-pretty",
                    long ? "px-3" : "px-4",
                    row.some((value, k) => isDigit(value) && !counts.has(k))
                      ? "align-middle"
                      : "align-top",
                    text.length < 14 && "whitespace-nowrap",
                    j === 0 ? "font-semibold text-foreground" : "text-muted-foreground",
                    shares.has(j) && shareClass,
                    counts.has(j) && countClass,
                  )}
                >
                  {cell(text, j, counts.has(j))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {wide && (
        <ul className={cn("divide-y divide-border", long ? "@2xl:hidden" : "@xl:hidden")}>
          {table.rows.map((row, i) => (
            <TableCard key={i} head={table.head} row={row} counts={counts} shares={shares} />
          ))}
        </ul>
      )}
    </div>
  );
}

// A row of a table as a card: marks keep their own narrow column, whichever side they are on.
function TableCard({
  head,
  row,
  counts,
  shares,
}: {
  head: readonly string[];
  row: readonly string[];
  counts: ReadonlySet<number>;
  shares: ReadonlySet<number>;
}) {
  const numbered = isDigit(row[0]);
  const title = row[numbered ? 1 : 0];
  const from = numbered ? 2 : 1;
  const columns = head.slice(from).every(isDigit)
    ? "grid-cols-[auto_minmax(0,1fr)] items-center"
    : row.slice(from).every(isDigit)
      ? "grid-cols-[minmax(0,1fr)_auto] items-center"
      : "grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)]";
  return (
    <li className="p-4">
      <p className="flex items-center gap-2.5 font-display text-base leading-snug font-bold text-foreground">
        {numbered && cell(row[0] ?? "", 0)}
        {title}
      </p>
      <dl className={cn("mt-2 grid gap-x-3 gap-y-1.5 text-sm leading-snug", columns)}>
        {row.slice(from).map((text, j) => (
          <Fragment key={j}>
            <dt className="font-medium text-muted-foreground">{cell(head[from + j] ?? "", 1)}</dt>
            <dd
              className={cn(
                "text-foreground",
                shares.has(from + j) && shareClass,
                counts.has(from + j) && countClass,
              )}
            >
              {cell(text, 1, counts.has(from + j))}
            </dd>
          </Fragment>
        ))}
      </dl>
    </li>
  );
}

// One block of the theory: the heading, the infographic, then the text it sums up.
export function ArtBlock({
  block,
  heading = true,
  art,
  scene,
}: {
  block: TheoryBlock;
  // False when the page already shows this heading as its own title.
  heading?: boolean | undefined;
  art?: FigureArt | undefined;
  // A scene beside the heading of a block that has no infographic.
  scene?: PictureName | undefined;
}) {
  const { t } = useI18n();
  const matrix = art && matrixOf(block);
  return (
    <section className="space-y-5">
      {heading && (
        <div className="flex items-end justify-between gap-5">
          <h3 className="max-w-[34ch] font-display text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em] text-balance text-foreground sm:text-[1.625rem]">
            {bind(block.h)}
          </h3>
          <Scene name={scene} className="h-20 w-auto shrink-0 sm:h-28" />
        </div>
      )}
      {block.figure &&
        (art ? (
          <div className={cn(art.top && heading && "pt-4")}>
            <ArtFigure figure={matrix ?? block.figure} art={art} />
          </div>
        ) : (
          <LessonFigure figure={block.figure} />
        ))}
      {(block.p || block.list) && (
        <div className="max-w-3xl space-y-3 text-pretty">
          {block.p?.map((paragraph, j) => (
            <p
              key={j}
              className={cn(
                "leading-relaxed",
                j === 0 ? "text-lg text-foreground" : "text-base text-muted-foreground",
              )}
            >
              {paragraph}
            </p>
          ))}
          {block.list && (
            <ul className="space-y-2.5 pt-1">
              {block.list.map((item, j) => (
                <li key={j} className="flex gap-3 text-base leading-relaxed text-foreground">
                  <span
                    aria-hidden
                    className="gloss mt-1 flex size-5 shrink-0 items-center justify-center rounded-full"
                  >
                    <Check className="size-3" strokeWidth={4} />
                  </span>
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {block.table && !matrix && <ArtTable table={block.table} />}
      {block.rule && (
        <Note scene="rule" label={t.lesson.rule} className="bg-secondary/70">
          {block.rule}
        </Note>
      )}
      {block.example && (
        <Note scene="bulb" label={t.lesson.example} className="bg-card shadow-[var(--shadow-card)]">
          {block.example}
        </Note>
      )}
    </section>
  );
}

function Note({
  scene,
  label,
  className,
  children,
}: {
  scene: PictureName;
  label: string;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-2xl p-4 sm:items-center sm:gap-5 sm:px-5 sm:py-3.5",
        className,
      )}
    >
      <Scene name={scene} className="h-14 w-12 shrink-0 sm:h-16 sm:w-16" />
      <p className="max-w-3xl min-w-0 text-[15px] leading-relaxed text-pretty text-foreground">
        <span className="font-semibold text-primary">{label}</span>
        {children}
      </p>
    </div>
  );
}

// The heading of a step or of a part of the lesson: a band with its scene standing on the edge.
export function ArtHeading({
  id,
  num,
  title,
  lead,
  scene,
}: {
  id?: string | undefined;
  num?: number | undefined;
  title: string;
  lead?: string | undefined;
  scene: PictureName | undefined;
}) {
  // On a phone the title stands in a narrow column beside its picture, and a long word must not run
  // into it. Of two short words in a row only the second then stays with the next one, and a title
  // whose word is still too long for the column is set smaller.
  const longestOf = (text: string) => Math.max(...text.split(/[ -]/).map((word) => word.length));
  const bound = bind(title);
  const text = longestOf(bound) > 13 ? bound.replace(/\u00a0(?=\S+\u00a0)/g, " ") : bound;
  const longest = longestOf(text);
  return (
    <div className="relative flex min-h-28 items-center rounded-3xl bg-secondary/70 py-5 pr-28 pl-4 sm:min-h-32 sm:pr-56 sm:pl-7">
      <div className="flex items-center gap-3 sm:gap-5">
        {num !== undefined && (
          <span className="gloss flex size-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold sm:size-14 sm:text-2xl">
            {num}
          </span>
        )}
        <div className="min-w-0">
          <h2
            id={id}
            className={cn(
              "font-display leading-tight font-extrabold tracking-[-0.02em] text-balance text-foreground sm:text-[1.75rem] sm:leading-tight",
              longest > 15 ? "text-base" : longest > 13 ? "text-lg" : "text-xl",
            )}
          >
            {text}
          </h2>
          {lead && (
            <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-pretty text-muted-foreground">
              {lead}
            </p>
          )}
        </div>
      </div>
      <Scene
        name={scene}
        className="absolute right-2.5 bottom-3 h-24 w-24 object-right sm:right-7 sm:bottom-3 sm:h-36 sm:w-48"
      />
    </div>
  );
}

// The question after a step, on a tinted sheet with its scene on the upper edge.
export function ArtCheck({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative rounded-3xl bg-secondary/50 p-4 sm:p-6">
      <Kicker className="min-h-8 pr-24">{title}</Kicker>
      <Scene name="quizb" className="absolute -top-7 right-4 h-20 w-auto sm:right-7 sm:h-24" />
      <div className="mt-3">{children}</div>
    </div>
  );
}

// The common mistakes: the first sentence names one, the rest says what is wrong with it.
export function ArtMistakes({ items }: { items: readonly string[] }) {
  return (
    <ul className="divide-y divide-border rounded-2xl bg-card px-4 shadow-[var(--shadow-card)] sm:px-5">
      {items.map((item) => {
        const end = item.search(/(?<=[.!?…])\s+(?=[\p{Lu}«“])/u);
        return (
          <li key={item} className="flex gap-3.5 py-3.5 text-pretty">
            <span
              aria-hidden
              className="mt-px flex size-6 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive"
            >
              <X className="size-3.5" strokeWidth={3.5} />
            </span>
            <p className="min-w-0 leading-snug text-muted-foreground">
              <span className="font-semibold text-foreground">
                {end < 0 ? item : item.slice(0, end)}
              </span>
              {end >= 0 && item.slice(end)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

// The goal and the result of the lesson.
export function ArtGoal({
  scene,
  title,
  text,
  accent,
}: {
  scene: PictureName;
  title: string;
  text: string;
  accent?: boolean | undefined;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-3xl p-4 sm:p-5",
        accent ? "bg-secondary/70" : "bg-card shadow-[var(--shadow-card)]",
      )}
    >
      <Scene name={scene} className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" />
      <div className="min-w-0">
        <Kicker>{title}</Kicker>
        <p className="mt-2 text-[0.9375rem] leading-snug font-medium text-pretty text-foreground">
          {text}
        </p>
      </div>
    </div>
  );
}

// The top of the lesson: a white sheet with the title, the hours and the lesson's own scene.
export function ArtHero({
  scene,
  badges,
  title,
  stats,
  children,
}: {
  scene: PictureName;
  badges: ReactNode;
  title: string;
  // The number is drawn large beside the rest of its text; the label says what it counts.
  stats: { value: string; text: string; label?: string }[];
  children: ReactNode;
}) {
  return (
    <header className="@container rounded-3xl bg-card shadow-[var(--shadow-sheet)]">
      <div className="grid items-center gap-x-6 gap-y-4 p-5 @2xl:grid-cols-[minmax(0,1fr)_17rem] @2xl:p-8 @3xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {badges}
          <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(1.75rem,7cqw,2.75rem)] leading-[1.06] font-extrabold @2xl:text-[min(2.75rem,(100cqw-22.5rem)/9.6)] @3xl:text-[min(2.75rem,(100cqw-25.5rem)/9.6)] tracking-[-0.025em] text-balance text-foreground">
            {bind(title)}
          </h1>
          <ul className="mt-5 flex divide-x divide-border">
            {stats.map((stat) => (
              <li
                key={stat.text}
                className="flex flex-col gap-1 px-3.5 first:pl-0 last:pr-0 @md:flex-row @md:items-center @md:gap-2 @2xl:flex-col @2xl:items-start @2xl:gap-1 @[50rem]:flex-row @[50rem]:items-center @[50rem]:gap-2"
              >
                <span className="font-display text-[2.125rem] leading-none font-extrabold tracking-[-0.03em] text-primary tabular-nums">
                  {stat.value}
                </span>
                <span className="max-w-28 text-[0.8125rem] leading-tight font-semibold text-foreground">
                  {stat.text.replace(stat.value, "").trim()}
                  {stat.label && (
                    <span className="block font-medium text-muted-foreground">{stat.label}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          {children}
        </div>
        <Scene
          name={scene}
          eager
          className="mx-auto h-56 w-auto @2xl:-mt-12 @2xl:h-72 @3xl:h-[19.5rem]"
        />
      </div>
    </header>
  );
}
