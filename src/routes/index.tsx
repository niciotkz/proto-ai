import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  FlaskConical,
  GraduationCap,
  Layers,
  Moon,
  Rocket,
  ShieldCheck,
  Sun,
  UserRound,
  Users,
} from "lucide-react";
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { Logo } from "@/components/lms/brand";
import { AttendanceScene } from "@/components/lms/landing-attendance";
import { NotebookDemo } from "@/components/lms/landing-notebook";
import { ProjectPath } from "@/components/lms/landing-path";
import { Programs } from "@/components/lms/landing-programs";
import { at, HandLine, IconSwap } from "@/components/lms/landing-parts";
import { PlatformGrid } from "@/components/lms/landing-platform";
import { useI18n } from "@/lib/i18n";
import { localeNames, locales } from "@/lib/locale";
import { getTheme, saveTheme, type Theme } from "@/lib/theme";
import { ui } from "@/lib/ui-strings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  staticData: { chrome: "bare" },
  head: ({ match }) => {
    const t = ui[match.context.locale].home;
    return {
      meta: [
        { title: `Proto AI — ${t.title.charAt(0).toLowerCase()}${t.title.slice(1)}` },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
      ],
      // Handwriting appears only on this page, so only this page loads it.
      links: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap",
        },
      ],
    };
  },
  component: Landing,
});

const frame = "mx-auto max-w-[82rem] px-4 sm:px-8";
const action =
  "press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl font-semibold";
const quiet = cn(action, "px-6");
// Cap height to baseline, so the label sits in the true centre of the button.
const label = "[text-box:trim-both_cap_alphabetic]";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="type-hand text-pen">{children}</p>;
}

function PrimaryLink({ inverted }: { inverted?: boolean }) {
  const { lms } = useI18n();
  const status = Route.useRouteContext({ select: (context) => context.lms });
  const l = lms.landing;
  const className = cn(
    action,
    "group pl-6 pr-[1.375rem]",
    inverted
      ? "bg-white text-closing hover:bg-white/90"
      : "surface bg-primary text-primary-foreground hover:bg-primary/90",
  );
  const arrow = (
    <ArrowRight
      size={18}
      strokeWidth={2}
      absoluteStrokeWidth
      className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
    />
  );
  return status.user ? (
    <Link to="/dashboard" className={className}>
      <span className={label}>{l.primaryAuthed}</span>
      {arrow}
    </Link>
  ) : (
    <Link
      to={status.backend === "server" ? "/register" : "/course"}
      search={{}}
      className={className}
    >
      <span className={label}>{l.primary}</span>
      {arrow}
    </Link>
  );
}

function ThemeSwitch() {
  const { lms } = useI18n();
  const [theme, setTheme] = useState<Theme>(() => getTheme());
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      aria-label={`${lms.nav.theme}: ${next === "dark" ? lms.nav.dark : lms.nav.light}`}
      title={next === "dark" ? lms.nav.dark : lms.nav.light}
      onClick={() => {
        saveTheme(next);
        // The icon's cross-fade waits until the colours have switched without transitions.
        requestAnimationFrame(() => requestAnimationFrame(() => setTheme(next)));
      }}
      className="press flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
    >
      <IconSwap
        on={theme === "dark"}
        whenOn={<Sun size={18} strokeWidth={1.5} absoluteStrokeWidth />}
        whenOff={<Moon size={18} strokeWidth={1.5} absoluteStrokeWidth />}
      />
    </button>
  );
}

function Header() {
  const { lms, locale, setLocale } = useI18n();
  const status = Route.useRouteContext({ select: (context) => context.lms });
  const l = lms.landing;
  const link = "py-2 transition-colors duration-150 ease-out hover:text-foreground";
  const account =
    "press inline-flex min-h-9 items-center rounded-lg bg-secondary px-3.5 text-sm font-semibold text-secondary-foreground hover:bg-accent";
  return (
    <header className="sticky top-0 z-40 bg-background shadow-[var(--shadow-card)]">
      <div className={cn(frame, "flex h-16 items-center gap-4")}>
        <Logo className="max-[22rem]:[&>span]:hidden" />
        <nav className="ml-6 hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
          <Link to="/course" className={link}>
            {lms.nav.course}
          </Link>
          <Link to="/tracks" className={link}>
            {lms.nav.tracks}
          </Link>
          <Link to="/syllabus" className={link}>
            {lms.nav.syllabus}
          </Link>
          <a href="#programs" className={link}>
            {l.programs.nav}
          </a>
          <a href="#features" className={link}>
            {l.featuresEyebrow}
          </a>
          <a href="#qr" className={link}>
            {l.qrEyebrow}
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {/* Radii nest: 8px segment + 2px padding. */}
          <div className="flex items-center rounded-[10px] bg-secondary p-0.5">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === locale}
                onClick={() => setLocale(item)}
                className={cn(
                  "press min-h-8 rounded-[8px] px-2.5 text-[0.8125rem] font-semibold",
                  item === locale
                    ? "surface bg-card text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {localeNames[item]}
              </button>
            ))}
          </div>
          <ThemeSwitch />
          {status.user ? (
            <Link to="/dashboard" className={account}>
              {lms.nav.dashboard}
            </Link>
          ) : (
            status.backend === "server" && (
              <Link to="/login" search={{}} className={account}>
                {lms.nav.signIn}
              </Link>
            )
          )}
        </div>
      </div>
    </header>
  );
}

const rise = (distance: number, seconds: number) =>
  ({ ...at(seconds), "--rise": `${distance}px` }) as CSSProperties;

function Hero() {
  const { lms } = useI18n();
  const status = Route.useRouteContext({ select: (context) => context.lms });
  const l = lms.landing;
  const [before, accent, after] = l.heroTitle;

  // The entrance belongs to the page's first load: a language switch must not replay it.
  const [entering, setEntering] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setEntering(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  const lead = before.trim().split(/\s+/);
  const tail = after.trim() ? after.trim().split(/\s+/) : [];
  const word = 0.08;
  const titleEnd = 0.1 + (lead.length + 1 + tail.length) * word;
  const words = (list: string[], offset: number) =>
    list.map((item, i) => (
      <Fragment key={item + i}>
        {offset + i > 0 && " "}
        <span className="land-item inline-block" style={at(0.1 + (offset + i) * word)}>
          {item}
        </span>
      </Fragment>
    ));

  return (
    <section data-enter={entering ? "" : undefined} className="land-hero">
      <div className={cn(frame, "pt-6 lg:pt-10")}>
        <p className="land-item text-sm font-semibold text-primary">{l.eyebrow}</p>

        <p
          aria-hidden
          className="land-item mt-5 font-hand text-[clamp(1.625rem,3.1vw,2.75rem)] font-medium leading-[1.15] text-pen lg:mt-6"
        >
          <span className="relative inline-block">
            {l.heroStruck}
            <HandLine
              drawn
              kind="strike"
              style={at(0.5)}
              className="absolute -left-[3%] top-[46%] h-[0.3em] w-[106%] text-correction"
            />
          </span>
        </p>

        <h1 className="type-display mt-1 text-foreground">
          {words(lead, 0)}{" "}
          <span
            className="land-item relative inline-block whitespace-nowrap text-primary"
            style={at(0.1 + lead.length * word)}
          >
            {accent}
            <HandLine
              drawn
              kind="underline"
              style={at(titleEnd + 0.1)}
              className="absolute -bottom-[0.08em] left-0 h-[0.16em] w-full opacity-50"
            />
          </span>
          {tail.length > 0 && " "}
          {words(tail, lead.length + 1)}
        </h1>

        <a
          href="#programs"
          className="land-item mt-3 inline-block font-hand text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.15] text-pen underline-offset-[6px] hover:underline"
          style={at(titleEnd)}
        >
          {l.heroNext} →
        </a>

        <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-14">
          <p
            className="land-item type-lead max-w-[62ch] text-muted-foreground"
            style={at(titleEnd + 0.1)}
          >
            {l.heroLead}
          </p>
          <div
            className="land-item flex shrink-0 flex-wrap items-center gap-3"
            style={rise(12, titleEnd + 0.2)}
          >
            <PrimaryLink />
            <Link
              to="/course"
              className={cn(quiet, "bg-secondary text-secondary-foreground hover:bg-accent")}
            >
              <span className={label}>{l.secondary}</span>
            </Link>
            {status.demo && !status.user && (
              <Link
                to="/login"
                search={{}}
                className="py-3.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {l.demo} →
              </Link>
            )}
          </div>
        </div>
      </div>

      <NotebookDemo opening={titleEnd + 0.4} />
    </section>
  );
}

function Stats() {
  const { lms, content } = useI18n();
  const s = lms.landing.stats;
  const rows = [
    [content.modules.length, s.modules],
    [content.allLessons.length, s.lessons],
    [content.totalHours, s.hours],
    [content.glossary.length, s.terms],
  ] as const;
  return (
    <section className={cn(frame, "pt-16 lg:pt-24")}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {rows.map(([value, name]) => (
          <div key={name} className="flex flex-col-reverse gap-1.5">
            <dt className="type-small text-muted-foreground">{name}</dt>
            <dd className="font-display text-[clamp(3rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProofSheet() {
  const { t, lms, content } = useI18n();
  const p = lms.landing.proof;
  const margin =
    "absolute right-full mr-[calc(var(--cell)+0.5rem)] whitespace-nowrap font-hand text-[1.5rem] font-bold leading-[1.3] text-pen";
  return (
    <div className="surface-sheet bg-squared relative overflow-hidden rounded-[14px] bg-paper [--margin:calc(var(--cell)*3)] [--paper-line:var(--paper-line-soft)] sm:[--margin:calc(var(--cell)*4)]">
      <span
        aria-hidden
        className="absolute inset-y-0 left-[var(--margin)] w-px bg-[var(--paper-margin)]"
      />
      <div className="relative py-[var(--cell)] pl-[calc(var(--margin)+var(--cell))] pr-4 sm:pr-8">
        <dl className="grid grid-cols-1 items-baseline gap-x-3 gap-y-2 sm:grid-cols-[auto_minmax(0,1fr)]">
          <dt className="type-hand text-pen">{p.given}</dt>
          <dd className="type-body mb-2 font-medium text-foreground sm:mb-0">{p.givenText}</dd>
          <dt className="type-hand text-pen">{p.find}</dt>
          <dd className="type-body font-medium text-foreground">{p.findText}</dd>
        </dl>

        <p className="type-hand mt-6 text-pen">{p.solution}</p>
        <ol className="mt-1 space-y-1">
          {content.modules.map((mod, i) => (
            <li key={mod.id} className="relative">
              <span aria-hidden className={cn(margin, "top-3.5 flex flex-col items-end")}>
                {p.hours(mod.hours)}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="proof-tick mt-1 size-5 text-approved"
                >
                  <path
                    d="M3 13 L9 19 L21 5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <Link
                to="/module/$moduleId"
                params={{ moduleId: mod.id }}
                className="-mx-3 block rounded-lg px-3 py-3 transition-colors duration-150 ease-out hover:bg-primary/[0.06]"
              >
                <h3 className="type-heading flex items-baseline gap-2.5 text-foreground">
                  <span className="font-hand text-[1.625rem] font-bold leading-none text-pen">
                    {i + 1})
                  </span>
                  <span className="min-w-0">
                    <span className="text-primary">{mod.code}</span> {mod.title}
                  </span>
                </h3>
                <p className="type-small mt-1 text-muted-foreground">{mod.subtitle}</p>
                <p className="type-small mt-2 text-foreground">
                  <span className="font-semibold">{t.home.resultLabel}</span> {mod.result}
                </p>
              </Link>
            </li>
          ))}
        </ol>

        <div className="relative mt-5 flex flex-wrap items-baseline gap-x-3 pb-3">
          <span aria-hidden className={cn(margin, "top-0")}>
            {p.hours(content.totalHours)}
          </span>
          <span className="type-hand text-pen">{p.answer}</span>
          <span className="relative inline-block font-display text-2xl font-extrabold leading-[1.3] tracking-[-0.01em] text-foreground">
            {p.answerText}
            <HandLine
              kind="underline"
              className="absolute -bottom-1 left-0 h-1.5 w-full text-pen"
            />
            <HandLine kind="strike" className="absolute -bottom-2.5 left-0 h-1.5 w-full text-pen" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Method({ sentences }: { sentences: string[] }) {
  const { lms } = useI18n();
  const l = lms.landing;
  return (
    <section
      id="method"
      className={cn(
        frame,
        "grid gap-10 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-28",
      )}
    >
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          {l.methodTag}
        </p>
        <Eyebrow>{l.methodEyebrow}</Eyebrow>
        <h2 className="type-title mt-2 text-foreground">{l.methodTitle}</h2>
        <p className="type-lead mt-5 max-w-[60ch] font-medium text-foreground">{l.methodText}</p>
        {sentences.map((sentence) => (
          <p key={sentence} className="type-body mt-4 max-w-[60ch] text-muted-foreground">
            {sentence}
          </p>
        ))}
      </div>
      <ProofSheet />
    </section>
  );
}

function Platform() {
  const { lms } = useI18n();
  const l = lms.landing;
  return (
    <section id="features" className="bg-secondary/40 py-20 lg:py-28">
      <div className={frame}>
        <Eyebrow>{l.featuresEyebrow}</Eyebrow>
        <h2 className="type-title mt-2 max-w-3xl text-foreground">{l.featuresTitle}</h2>
        <PlatformGrid />
      </div>
    </section>
  );
}

function Attendance() {
  const { lms } = useI18n();
  const l = lms.landing;
  return (
    <section id="qr" className="relative overflow-hidden bg-band py-20 text-white lg:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div
        className={cn(
          frame,
          "relative grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20",
        )}
      >
        <div>
          <p className="type-hand text-band-accent">{l.qrEyebrow}</p>
          <h2 className="type-title mt-2 text-white">{l.qrTitle}</h2>
          <ol className="mt-10 space-y-7">
            {l.qrSteps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="font-hand text-[2rem] font-bold leading-[1.1] text-band-accent">
                  {i + 1})
                </span>
                <span className="min-w-0">
                  <span className="type-heading block text-white">{title}</span>
                  <span className="type-body mt-1 block max-w-[60ch] text-white/80">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <AttendanceScene />
      </div>
    </section>
  );
}

const trackIcons = { full: Layers, science: FlaskConical, startup: Rocket, faculty: GraduationCap };

function Tracks() {
  const { lms, content } = useI18n();
  const l = lms.landing;
  return (
    <section id="tracks" className={cn(frame, "py-20 lg:py-28")}>
      <Eyebrow>{l.tracksEyebrow}</Eyebrow>
      <h2 className="type-title mt-2 text-foreground">{l.tracksTitle}</h2>
      <ul className="mt-12 space-y-3">
        {content.tracks.map((track) => {
          const Icon = trackIcons[track.id];
          const lastIndex = content.modules.reduce(
            (last, mod, i) => (track.moduleIds.includes(mod.id) ? i : last),
            0,
          );
          const share = lastIndex / (content.modules.length - 1);
          return (
            <li key={track.id}>
              <Link
                to="/tracks"
                className="surface group grid items-center gap-5 rounded-2xl bg-card p-5 transition-shadow duration-150 ease-out hover:shadow-[var(--shadow-card-hover)] sm:px-7 sm:py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)_auto] lg:gap-12"
              >
                <div className="min-w-0">
                  <h3 className="type-heading flex items-center gap-2.5 text-foreground">
                    <Icon
                      size={22}
                      strokeWidth={2.5}
                      absoluteStrokeWidth
                      className="shrink-0 text-primary"
                    />
                    {track.title}
                  </h3>
                  <p className="type-small mt-1.5 font-semibold text-primary">{track.short}</p>
                  <p className="type-small mt-1 max-w-[60ch] text-muted-foreground">
                    {track.audience}
                  </p>
                </div>
                <div className="relative flex max-w-[27rem] justify-between">
                  <span
                    aria-hidden
                    className="absolute left-[1.25rem] top-1/2 h-0.5 -translate-y-1/2 bg-primary"
                    style={{ width: `calc((100% - 2.5rem) * ${share.toFixed(3)})` }}
                  />
                  {content.modules.map((mod) => {
                    const included = track.moduleIds.includes(mod.id);
                    return (
                      <span
                        key={mod.id}
                        className={cn(
                          "relative flex size-10 items-center justify-center rounded-full text-[0.8125rem] font-bold",
                          included
                            ? "bg-primary text-primary-foreground"
                            : "border border-dashed border-muted-foreground/50 bg-card text-muted-foreground",
                        )}
                      >
                        {mod.code}
                      </span>
                    );
                  })}
                </div>
                <ArrowRight
                  size={20}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  className="hidden shrink-0 text-muted-foreground transition-colors duration-150 ease-out group-hover:text-primary lg:block"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const covers = [
  { role: "student", Icon: UserRound, cover: "bg-cover-1", tilt: "lg:-rotate-[1.2deg]" },
  { role: "faculty", Icon: Users, cover: "bg-cover-2", tilt: "lg:rotate-[0.7deg]" },
  { role: "admin", Icon: ShieldCheck, cover: "bg-cover-3", tilt: "lg:-rotate-[0.5deg]" },
] as const;

function Roles() {
  const { lms } = useI18n();
  const l = lms.landing;
  return (
    <section id="roles" className="bg-secondary/40 py-20 lg:py-28">
      <div className={frame}>
        <Eyebrow>{l.rolesEyebrow}</Eyebrow>
        <h2 className="type-title mt-2 text-foreground">{l.rolesTitle}</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {covers.map(({ role, Icon, cover, tilt }) => (
            <div
              key={role}
              className={cn(
                "surface-sheet relative rounded-[6px_16px_16px_6px] p-6 pl-10",
                cover,
                tilt,
              )}
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-3.5 rounded-l-[6px] bg-black/20"
              />
              <span
                aria-hidden
                className="absolute left-[5px] top-[22%] h-7 w-[3px] rounded-full bg-white/60"
              />
              <span
                aria-hidden
                className="absolute bottom-[22%] left-[5px] h-7 w-[3px] rounded-full bg-white/60"
              />
              <div className="surface h-full rounded-[10px] bg-paper p-5 text-foreground">
                <Icon size={24} strokeWidth={2} absoluteStrokeWidth className="text-primary" />
                <h3 className="mt-3 font-display text-2xl font-bold leading-[1.3] tracking-[-0.01em]">
                  {l.roles[role][0]}
                </h3>
                <p className="type-body mt-2">{l.roles[role][1]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The next page of the exercise book: what the reader will actually do first.
function FirstPage() {
  const { t, lms, content } = useI18n();
  const first = content.allLessons[0];
  if (!first) return null;
  return (
    <div className="surface-sheet bg-squared relative overflow-hidden rounded-[10px] bg-paper text-foreground [--margin:calc(var(--cell)*3)] [--paper-line:var(--paper-line-soft)] lg:rotate-[1.4deg]">
      <span
        aria-hidden
        className="absolute inset-y-0 left-[var(--margin)] w-px bg-[var(--paper-margin)]"
      />
      <span
        aria-hidden
        className="absolute left-0 top-[var(--cell)] w-[calc(var(--margin)-0.5rem)] text-end font-hand text-[1.5rem] font-bold leading-[1.3] text-pen"
      >
        {lms.landing.proof.hours(first.hours)}
      </span>
      <div className="relative py-[var(--cell)] pl-[calc(var(--margin)+var(--cell))] pr-5 sm:pr-7">
        <h3 className="type-hand text-balance text-pen">
          {t.lesson.numbered(first.num, first.title)}
        </h3>
        <p className="type-body mt-3 font-medium">{first.goal}</p>
        <p className="type-small mt-3 text-muted-foreground">
          <span className="font-semibold text-foreground">{t.home.resultLabel}</span>{" "}
          {first.outcome}
        </p>
      </div>
    </div>
  );
}

function Finale() {
  const { t, lms } = useI18n();
  const l = lms.landing;
  return (
    <footer className="relative overflow-hidden bg-closing text-white">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className={cn(frame, "relative pb-10 pt-20 lg:pt-28")}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <p className="font-hand text-[2.25rem] font-bold leading-[1.15] text-band-accent">
              {l.ctaHand}
            </p>
            <h2 className="type-title mt-2 text-white">{l.ctaTitle}</h2>
            <p className="type-lead mt-5 max-w-[60ch] text-white/85">{l.ctaText}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PrimaryLink inverted />
              <Link
                to="/lesson/$lessonId"
                params={{ lessonId: "m1-l1" }}
                className={cn(quiet, "bg-white/10 text-white hover:bg-white/15")}
              >
                <span className={label}>{t.home.startLesson}</span>
              </Link>
            </div>
          </div>
          <FirstPage />
        </div>
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 text-sm text-white/80 lg:mt-32">
          <Logo inverted className="[&_span_span]:text-band-accent" />
          <span>{l.footer}</span>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  const { t, lms } = useI18n();
  // The author's lead describes the humanities course, so all of it sits with the method.
  const sentences = t.home.lead.split(/(?<=\.)\s+/);
  return (
    <div className="land-root bg-background text-foreground antialiased">
      <a
        href="#content"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
      >
        {lms.landing.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Programs frame={frame} />
        <Stats />
        <Method sentences={sentences} />
        <ProjectPath frame={frame} />
        <Platform />
        <Attendance />
        <Tracks />
        <Roles />
      </main>
      <Finale />
    </div>
  );
}
