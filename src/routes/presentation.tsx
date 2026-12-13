import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  Rocket,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Megaphone,
  FlaskConical,
  Trophy,
  Check,
  Users,
  CalendarDays,
  GraduationCap,
  Download,
  Backpack,
  BriefcaseBusiness,
  Microscope,
  MonitorCheck,
  Presentation as Board,
  Search,
  Flag,
  Route as RouteIcon,
  Award,
  Building2,
  ChartLine,
  FileText,
  Smartphone,
  Ticket,
  MessageCircleQuestion,
  User,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Certificate } from "@/components/lms/certificate";
import { LayerArt, LevelsArt, PathArt, RegionArt, StageArt } from "@/components/lms/presentation-art";
import { certificateKk } from "@/content/kk/certificate";
import studentArtLid from "@/assets/presentation-students-robot-lid.asset.json";
import openAiLogo from "@/assets/logo-openai.svg.asset.json";
import anthropicLogo from "@/assets/logo-anthropic.svg.asset.json";
import pythonLogo from "@/assets/logo-python.svg.asset.json";
import githubLogo from "@/assets/logo-github.svg.asset.json";
import fastApiLogo from "@/assets/logo-fastapi.svg.asset.json";
import postgresLogo from "@/assets/logo-postgresql.svg.asset.json";
import dockerLogo from "@/assets/logo-docker.svg.asset.json";
import cloudflareLogo from "@/assets/logo-cloudflare.svg.asset.json";
import huggingFaceLogo from "@/assets/logo-huggingface.svg";
import ollamaLogo from "@/assets/logo-ollama.svg";
import pytorchLogo from "@/assets/logo-pytorch.svg";
import scikitLearnLogo from "@/assets/logo-scikitlearn.svg";
import sentryLogo from "@/assets/logo-sentry.svg";
import vercelLogo from "@/assets/logo-vercel.svg";
import { twoCoursesDeck, worldFigures, worldSources, type RolloutShare, type TwoCoursesDeck } from "@/content/two-courses-deck";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/presentation")({
  staticData: { chrome: "bare" },
  validateSearch: (search: Record<string, unknown>) => {
    const n = Number(search["slide"]);
    return { slide: Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1 };
  },
  head: ({ match }) => {
    const d = twoCoursesDeck[match.context.locale];
    const pageTitle = `Proto AI — ${d.cover.title}`;
    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: d.cover.lead },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: d.cover.lead },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: Presentation,
});

// All slide dimensions use the existing 16:9 container coordinate system.
const kicker = "presentation-kicker";
const lead = "presentation-lead";

function Frame({ children, k }: { children: ReactNode; k: string }) {
  return <div className="presentation-frame"><div className="presentation-slide-brand" aria-hidden="true">PROTO<span>AI</span></div><p className={kicker}>{k}</p>{children}</div>;
}

// A word joiner after the hyphen keeps "1-го", "4-курс" and "ИИ-агент" on one line.
const whole = (text: string) => text.replace(/(\d-|\p{Lu}{2}-)(?=\p{L})/gu, "$1\u2060");

// The narrow columns of slides 3 and 4: a one-letter word never ends a line, and the name after a
// middle dot stays whole.
const tidy = (text: string) => whole(text)
  .replace(/(^|\s)(\p{L})\s/gu, "$1$2\u00a0")
  .replace(/· .+/u, name => `· ${name.slice(2).replaceAll(" ", "\u00a0")}`);

// Twenty figures stand for all the students, so one figure is 5%.
const FIGURES = 20;
const figures = (percent: string) => Math.round((parseInt(percent, 10) * FIGURES) / 100);

function Share({ share, lit, now = false }: { share: RolloutShare; lit: number; now?: boolean }) {
  return <div className={cn("presentation-share", now && "is-now")}>
    <p className="presentation-share-head"><strong>{share.value}</strong> {share.label}</p>
    <div className="presentation-people" aria-hidden="true">
      {Array.from({ length: FIGURES }, (_, i) => <svg key={i} viewBox="0 0 10 13" className={i < lit ? "is-lit" : undefined}>
        <circle cx="5" cy="2.9" r="2.6" />
        <path d="M0.5 13c0-4.4 1.5-6.6 4.5-6.6s4.5 2.2 4.5 6.6z" />
      </svg>)}
    </div>
    <p>{share.text}</p>
  </div>;
}

// "Name of the stage: from a problem to a prototype" takes two lines.
function StageTitle({ title: text }: { title: string }) {
  const [name, road] = text.split(/\s?:\s/);
  return <h2 className="presentation-title presentation-title-rollout">{name}<span className="sr-only">: </span><span className="presentation-stage-route">{road}</span></h2>;
}

// "36 hours": the number is set apart, so that it can be large.
function counted(text: string) {
  const [, value, name] = text.match(/^(\d+)\s(.+)$/) ?? ["", "", text];
  return { value, name };
}

function Facts({ facts }: { facts: string[] }) {
  return <ul className="presentation-stage-facts">
    {facts.map(fact => {
      const { value, name } = counted(fact);
      return <li key={fact}>{value ? <strong>{value}</strong> : <GraduationCap aria-hidden="true" />} {name}</li>;
    })}
  </ul>;
}

// Slide 5, by step of the path. The selection has its checks in place of tools.
const COURSES = ["Proto AI", "", "Proto AI Engineering", ""];
const TOOLS: { name: string; logos: string[] }[][] = [
  [{ name: "AI Agent", logos: [openAiLogo.url, anthropicLogo.url] }],
  [],
  [
    { name: "Python", logos: [pythonLogo.url] },
    { name: "FastAPI", logos: [fastApiLogo.url] },
    { name: "PostgreSQL", logos: [postgresLogo.url] },
    { name: "Docker", logos: [dockerLogo.url] },
    { name: "scikit-learn", logos: [scikitLearnLogo] },
    { name: "PyTorch", logos: [pytorchLogo] },
    { name: "Hugging Face", logos: [huggingFaceLogo] },
    { name: "Ollama", logos: [ollamaLogo] },
  ],
  [
    { name: "Cloudflare", logos: [cloudflareLogo.url] },
    { name: "GitHub", logos: [githubLogo.url] },
    { name: "Vercel", logos: [vercelLogo] },
    { name: "Sentry", logos: [sentryLogo] },
  ],
];
const OUTCOMES = [[Smartphone, Award], [Ticket], [FileText, ChartLine, Board], [FlaskConical, Rocket, Building2]];

// Slide 6, by region: how its chips read. Employers pass over the first two; one person and AI add up
// to production; the product is still the next step.
const CHIPS: { icon?: LucideIcon; sign?: ReactNode; look?: "is-out" | "is-main" | "is-next" }[][] = [
  [{ look: "is-out" }, { look: "is-out" }, { icon: MessageCircleQuestion, look: "is-main" }],
  [{ icon: User }, { icon: Bot, sign: "+" }, { icon: Rocket, sign: "=", look: "is-main" }],
  [{ icon: Award }, { icon: Smartphone, sign: <ArrowRight aria-hidden="true" />, look: "is-next" }],
];

function Region({ region, index }: { region: TwoCoursesDeck["world"]["regions"][number]; index: number }) {
  const { whole: full = 1, values = [] } = worldFigures[index] ?? {};
  return <li>
    <RegionArt index={index} />
    <div>
      <h3>{region.name}</h3>
      <p>{region.text}</p>
      <ul className="presentation-region-chips">
        {region.chips.map((chip, i) => {
          const { icon: Icon, sign, look } = CHIPS[index]?.[i] ?? {};
          return <li key={chip}>
            {sign && <b>{sign}</b>}
            <span className={look}>{Icon && <Icon aria-hidden="true" />}{look === "is-out" ? <s>{chip}</s> : chip}</span>
          </li>;
        })}
      </ul>
    </div>
    <div>
      <h4>{region.chart}</h4>
      <ul className="presentation-region-bars">
        {region.bars.map((bar, i) => <li key={bar.label} className={index < 2 && i === 0 ? "is-past" : undefined}>
          <p><strong>{bar.value}</strong> {bar.label}</p>
          <span aria-hidden="true" style={{ width: `${Math.round(((values[i] ?? 0) / full) * 100)}%` }} />
        </li>)}
      </ul>
    </div>
  </li>;
}

function slides(d: TwoCoursesDeck): ReactNode[] {
  return [
    <Frame key="cover" k={d.cover.kicker}>
      <img className="presentation-cover-image" src={studentArtLid.url} width={1672} height={941} fetchPriority="high" alt="" />
      <div className="presentation-cover">
        <div className="presentation-cover-copy">
          <p className="presentation-cover-brand">Proto AI</p>
          <h1 className="presentation-title presentation-title-cover">{d.cover.title}</h1>
          <p className="presentation-cover-subtitle">{d.cover.subtitle}</p>
          <p className={lead}>{d.cover.lead}</p>
        </div>
      </div>
      <ol className="presentation-cover-stages">
        {[d.cover.stage1, d.cover.stage2].map((stage, i) => <li key={stage}>
          <StageArt index={i + 3} />
          <p><span aria-hidden="true">0{i + 1}</span>{stage}</p>
          {i === 0 && <ArrowRight aria-hidden="true" />}
        </li>)}
      </ol>
      <ol className="presentation-cover-points">
        {d.cover.points.map((point, i) => <li key={point.title}>
          <h2><StageArt index={[0, 2, 3][i] ?? 0} />{point.title}</h2>
          <p>{point.text}</p>
        </li>)}
      </ol>
    </Frame>,

    <Frame key="why" k={d.why.kicker}>
      <h2 className="presentation-title presentation-title-rollout">{d.why.title}</h2>
      <div className="presentation-rollout">
        <section>
          <p className="presentation-rollout-label">{d.why.done}</p>
          <div className="presentation-rollout-card is-done">
            <h3 className="presentation-rollout-title"><span><Check /></span>{d.why.result.title}</h3>
            <ul className="presentation-stats">
              {d.why.result.stats.map(stat => <li key={stat.name}>
                <p><strong>{stat.value ?? <Check aria-hidden="true" />}</strong> {stat.name}</p>
                <p>{whole(stat.text)}</p>
              </li>)}
            </ul>
            <div className="presentation-shift">
              <Share share={d.why.result.before} lit={FIGURES - figures(d.why.result.before.value)} />
              <span className="presentation-shift-arrow" aria-hidden="true"><ArrowRight /></span>
              <Share share={d.why.result.after} lit={figures(d.why.result.after.value)} now />
            </div>
          </div>
        </section>
        <section>
          <p className="presentation-rollout-label">{d.why.next}</p>
          <div className="presentation-rollout-pair">
            <div className="presentation-rollout-card">
              <h3 className="presentation-rollout-title"><span>2</span>{d.why.rollout.title}</h3>
              <ol className="presentation-rollout-list presentation-rollout-steps">
                {d.why.rollout.steps.map((step, i) => {
                  const Icon = [CalendarDays, MonitorCheck, FlaskConical][i] ?? Check;
                  return <li key={step}><span><Icon aria-hidden="true" /></span>{step}</li>;
                })}
              </ol>
            </div>
            <div className="presentation-rollout-card">
              <h3 className="presentation-rollout-title"><span>3</span>{d.why.queue.title}</h3>
              <ul className="presentation-rollout-list">
                {d.why.queue.groups.map((group, i) => {
                  const Icon = [Board, Backpack, Microscope, GraduationCap, BriefcaseBusiness][i] ?? Users;
                  return <li key={group}><span><Icon aria-hidden="true" /></span>{whole(group)}</li>;
                })}
              </ul>
            </div>
          </div>
        </section>
      </div>
      <div className="presentation-years">
        <p>{whole(d.why.lead)}</p>
        <ol>
          {d.why.years.map((step, i, all) => <li key={step.year}>
            <p><strong>{step.year}</strong>{step.stage}</p>
            {i === 0 && <Bot aria-hidden="true" />}
            {i === all.length - 1 && <Rocket aria-hidden="true" />}
          </li>)}
        </ol>
      </div>
    </Frame>,

    <Frame key="s1" k={d.skills.kicker}>
      <StageTitle title={d.stage1.title} />
      <div className="presentation-route-head">
        <p className="presentation-rollout-label">{d.skills.title}</p>
        <Facts facts={d.stage1.facts} />
      </div>
      <ol className="presentation-route">
        {d.skills.groups.map((group, i) => <li key={group.title}>
          <StageArt index={i} />
          <span className="presentation-route-number">{i + 1}</span>
          <h3>{tidy(group.title)}</h3>
          <ul>{group.items.map(item => <li key={item}>{tidy(item)}</li>)}</ul>
        </li>)}
      </ol>
      <ol className="presentation-outcomes">
        {d.stage1.points.map((point, i) => {
          const Icon = [Search, Bot, Users, Trophy][i] ?? Check;
          return <li key={point}><span><Icon aria-hidden="true" /></span>{tidy(point)}</li>;
        })}
      </ol>
    </Frame>,

    <Frame key="s2" k={d.stage2.kicker}>
      <div className="presentation-layers-head">
        <StageTitle title={d.stage2.title} />
        <Facts facts={d.stage2.facts} />
      </div>
      <div className="presentation-route-head">
        <p className="presentation-rollout-label">{d.stage2.label}</p>
        <p>{d.stage2.lead}</p>
      </div>
      <div className="presentation-layers">
        <div>
          <LayerArt step={0} />
          <p className="presentation-layers-stop">{d.stage2.from}</p>
          {[...d.stage2.rows, d.stage2.years[0]?.disciplines.title].map((row, i) => {
            const Icon = [Layers, RouteIcon, GraduationCap][i] ?? Layers;
            return <p key={row} className="presentation-layers-row" aria-hidden="true"><span><Icon /></span>{row}</p>;
          })}
        </div>
        {d.stage2.years.map((year, i) => <section key={year.year}>
          <LayerArt step={i + 1} />
          <h3 className="presentation-layers-stop">{year.year}</h3>
          {i === d.stage2.years.length - 1 && <p className="presentation-layers-end"><Flag aria-hidden="true" />{d.stage2.to}</p>}
          {[d.topics2.groups[i], d.topics2.groups[[4, 3, 5][i] ?? 5]].map((group, j) => {
            if (!group) return null;
            const Icon = [Code2, BrainCircuit, ShieldCheck, FlaskConical, Megaphone, Rocket][i + j * 3] ?? Layers;
            return <div key={group.title} className="presentation-layers-topic">
              <h4><span><Icon aria-hidden="true" /></span><span className="sr-only">{d.stage2.rows[j]}: </span>{group.title}</h4>
              <ul>{group.items.map(item => <li key={item}>{tidy(item)}</li>)}</ul>
            </div>;
          })}
          <div className="presentation-layers-topic">
            <h4 className="sr-only">{year.disciplines.title}</h4>
            <ul>{year.disciplines.items.map(item => <li key={item}>{tidy(item)}</li>)}</ul>
          </div>
        </section>)}
      </div>
    </Frame>,

    <Frame key="path" k={d.path.kicker}>
      <h2 className="presentation-title presentation-title-rollout">{d.path.title}</h2>
      <Facts facts={d.path.facts} />
      <div className="presentation-climb">
        <PathArt />
        <ol>
          {d.path.steps.map((step, i, all) => {
            const last = i === all.length - 1;
            const { value, name } = counted(step.head);
            return <li key={step.label}>
              <h3>{last && <Flag aria-hidden="true" />}{step.label}{COURSES[i] && <span>{COURSES[i]}</span>}</h3>
              <p className="presentation-climb-head">{value && <strong>{value}</strong>} {name}</p>
              {step.text && <p className="presentation-climb-text">{tidy(step.text)}</p>}
              {i === 1
                ? <ol className="presentation-climb-checks">{d.selection.steps.map(check => <li key={check}>{check}</li>)}</ol>
                : <ul className="presentation-climb-tools">
                  {TOOLS[i]?.map(tool => <li key={tool.name}>{tool.logos.map(logo => <img key={logo} src={logo} alt="" />)}<span>{tool.name}</span></li>)}
                </ul>}
              <div className="presentation-climb-out">
                <h4>{last ? d.path.next : d.path.out}</h4>
                <ul>{step.out.map((item, j) => {
                  const Icon = OUTCOMES[i]?.[j] ?? Check;
                  return <li key={item}><span><Icon aria-hidden="true" /></span>{item}</li>;
                })}</ul>
              </div>
            </li>;
          })}
        </ol>
      </div>
    </Frame>,

    <Frame key="world" k={d.world.kicker}>
      <h2 className="presentation-title presentation-title-rollout">{d.world.title}</h2>
      <div className="presentation-world">
        <section>
          <ul className="presentation-regions">
            {d.world.regions.map((region, i) => <Region key={region.name} region={region} index={i} />)}
          </ul>
          <p className="presentation-sources">{d.world.sources}: {worldSources.map(({ name, url }) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</p>
        </section>
        <section>
          <h3 className="presentation-rollout-label">{d.world.levels.title}</h3>
          <LevelsArt />
          <ol className="presentation-levels">
            {d.world.levels.items.map((level, i) => {
              // Stage I ends with a prototype, stage II takes it the rest of the way.
              const stage = d.path.steps[[-1, 0, 2, 2][i] ?? -1]?.label;
              return <li key={level.name}>
                <span aria-hidden="true">{i + 1}</span>
                <div><h4>{level.name}</h4><p>{level.text}</p></div>
                {stage && <p>{stage}</p>}
              </li>;
            })}
          </ol>
        </section>
      </div>
    </Frame>,

    <Frame key="certificate" k={d.certificate.kicker}>
      <div className="mt-[1cqw] flex items-start gap-[2cqw]">
        <div className="w-[57cqw] shrink-0 overflow-hidden rounded-[0.6cqw] shadow-[var(--shadow-card)]"><Certificate /></div>
        <div className="flex min-w-0 flex-col gap-[1.2cqw] pt-[1cqw]">
          <h2 className="font-display text-[2.4cqw] font-bold leading-tight">{certificateKk.label}</h2>
          <p className="text-[1.3cqw] text-muted-foreground">{d.certificate.awarded}</p>
          <Button asChild className="press presentation-cta"><a href="/certificate" target="_blank" rel="noreferrer"><Download className="size-[1.6cqw]" />{certificateKk.download}</a></Button>
        </div>
      </div>
    </Frame>,
  ];
}

function Presentation() {
  const { locale } = useI18n();
  const d = twoCoursesDeck[locale];
  const list = slides(d);
  const total = list.length;
  const { slide } = Route.useSearch();
  const index = Math.min(Math.max(slide, 1), total) - 1;
  const navigate = useNavigate({ from: "/presentation" });
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => {
      const n = Math.min(Math.max(next, 0), total - 1);
      void navigate({ search: { slide: n + 1 }, replace: true });
    },
    [navigate, total],
  );

  useEffect(() => {
    const heading = stage.current?.querySelector("h1, h2")?.textContent;
    document.title = `${index + 1}/${total} — ${heading ?? "Proto AI"}`;
  }, [index, total, locale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(index + 1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(index - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, total]);

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.current?.requestFullscreen();
  };

  const btn = "press presentation-nav-button";

  return (
    <div className="presentation-viewer flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-[110rem] items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/" className="press inline-flex items-center gap-2 text-sm font-semibold text-deck-muted hover:text-deck-accent">
          <ArrowLeft size={16} /> {d.ui.back}
        </Link>
        <span className="presentation-toolbar-brand">Proto AI <span> / </span> Engineering</span>
        <Button variant="ghost" type="button" title={d.ui.fullscreen} aria-label={d.ui.fullscreen} onClick={fullscreen} className="press inline-flex items-center gap-2 text-sm font-semibold text-deck-muted hover:text-deck-accent">
          <Expand size={16} /> <span className="hidden sm:inline">{d.ui.fullscreen}</span>
        </Button>
      </header>

      <main className="flex flex-1 items-center justify-center px-3 sm:px-8">
        <div
          ref={stage}
          className="grid w-full max-w-[min(110rem,calc((100dvh-10rem)*16/9))] place-items-center [&:fullscreen]:max-w-none [&:fullscreen]:bg-deck-bg"
          onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => {
            const start = touch.current;
            const end = e.changedTouches[0]?.clientX;
            if (start == null || end == null) return;
            if (end - start < -40) go(index + 1);
            if (end - start > 40) go(index - 1);
          }}
        >
          <div className="presentation-canvas @container relative aspect-video w-full max-w-[calc(100dvh*16/9)] overflow-hidden">
            <div key={index} className="presentation-slide h-full">{list[index]}</div>
            <div className="presentation-slide-footer"><span>Proto AI / Proto AI Engineering</span><span className="presentation-page">
              {index + 1} {d.ui.of} {total}
            </span></div>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-center gap-4 py-5">
        <Button variant="ghost" size="icon" type="button" title={d.ui.prev} aria-label={d.ui.prev} className={btn} disabled={index === 0} onClick={() => go(index - 1)}>
          <ChevronLeft size={20} />
        </Button>
        <div className="presentation-dots">
          {list.map((_, i) => (
            <Button
              variant="ghost"
              size="icon"
              key={i}
              type="button"
              aria-label={`${i + 1}`}
              onClick={() => go(i)}
              aria-current={i === index ? "step" : undefined}
              className={cn("presentation-dot press", i === index && "presentation-dot-active")}
            />
          ))}
        </div>
        <Button variant="ghost" size="icon" type="button" title={d.ui.next} aria-label={d.ui.next} className={btn} disabled={index === total - 1} onClick={() => go(index + 1)}>
          <ChevronRight size={20} />
        </Button>
      </footer>
    </div>
  );
}
