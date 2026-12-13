// Pictures for slides 2 to 6 of /presentation. They carry no words, so all languages share
// them. Their heights and the place on the slide come from src/styles.css.
import layers0 from "@/assets/layers-3d-0.webp.asset.json";
import layers1 from "@/assets/layers-3d-1.webp.asset.json";
import layers2 from "@/assets/layers-3d-2.webp.asset.json";
import layers3 from "@/assets/layers-3d-3.webp.asset.json";
import path0 from "@/assets/path-3d-0.webp.asset.json";
import path1 from "@/assets/path-3d-1.webp.asset.json";
import path2 from "@/assets/path-3d-2.webp.asset.json";
import path3 from "@/assets/path-3d-3.webp.asset.json";
import researchArt from "@/assets/stage-unified-1.webp.asset.json";
import ideaArt from "@/assets/stage-unified-2.webp.asset.json";
import agentArt from "@/assets/stage-unified-3.webp.asset.json";
import prototypeArt from "@/assets/stage-unified-4.webp.asset.json";
import deploymentArt from "@/assets/stage-unified-5.webp.asset.json";
import pitchArt from "@/assets/stage-unified-6.webp.asset.json";
import interviewArt from "@/assets/stage-topic-1.webp.asset.json";
import learningArt from "@/assets/stage-topic-2.webp.asset.json";
import soloArt from "@/assets/stage-topic-3.webp.asset.json";
import levelsArt from "@/assets/why-3d.webp.asset.json";
import calendarArt from "@/assets/rollout-calendar.webp";
import classArt from "@/assets/rollout-class.webp";
import doctoralArt from "@/assets/rollout-doctoral.webp";
import facultyArt from "@/assets/rollout-faculty.webp";
import firstYearArt from "@/assets/rollout-first-year.webp";
import masterArt from "@/assets/rollout-master.webp";
import personBeforeArt from "@/assets/rollout-person-before.webp";
import personNowArt from "@/assets/rollout-person-now.webp";
import platonusArt from "@/assets/rollout-platonus.webp";
import robotArt from "@/assets/rollout-robot.webp";
import rocketArt from "@/assets/rollout-rocket.webp";
import staffArt from "@/assets/rollout-staff.webp";
import trialArt from "@/assets/rollout-trial.webp";

// Slide 2: the class of semester 1, then a scene for each of `rollout.steps`, a figure for each of
// `queue.groups` and the two ends of `years`, all in the order of the text.
const rolloutArt: Record<"class" | "steps" | "queue" | "years", (string | undefined)[]> = {
  class: [classArt],
  steps: [calendarArt, platonusArt, trialArt],
  queue: [facultyArt, firstYearArt, doctoralArt, masterArt, staffArt],
  years: [robotArt, undefined, undefined, rocketArt],
};

export function RolloutArt({ part, index = 0 }: { part: keyof typeof rolloutArt; index?: number }) {
  const art = rolloutArt[part][index];
  if (!art) return null;
  return <img className={`presentation-rollout-art is-${part}`} src={art} alt="" />;
}

// Slide 3: the six topics of stage I, in the order of `skills.groups`.
const stageArt = [researchArt, ideaArt, agentArt, prototypeArt, deploymentArt, pitchArt];

export function StageArt({ index }: { index: number }) {
  const art = stageArt[index];
  if (!art) return null;
  return <img className="presentation-art presentation-stage-art" src={art.url} width={512} height={512} alt="" />;
}

// Slide 4: the prototype alone, then on one more layer each year.
const layerArt = [layers0, layers1, layers2, layers3];

export function LayerArt({ step }: { step: number }) {
  const art = layerArt[step];
  if (!art) return null;
  return <img className="presentation-art" src={art.url} width={640} height={360} alt="" />;
}

// Slide 5: the same prototype on every step of the climb. `x`, `y` and `width` are tenths of cqw:
// they follow the columns and heights of the cards in .presentation-climb, `y` being the road.
const STEPS = [
  { art: path0, x: 0, y: 240, width: 210 },
  { art: path1, x: 220, y: 202, width: 200 },
  { art: path2, x: 430, y: 164, width: 260 },
  { art: path3, x: 700, y: 126, width: 204 },
];

const road = `M0 241.5${STEPS.slice(1).map(({ x, y }) => `H${x + 1.5}V${y + 9.5}a8 8 0 0 1 8-8`).join("")}H904`;

export function PathArt() {
  return (
    <>
      <svg className="presentation-climb-art" viewBox="0 0 904 440" aria-hidden="true">
        <path d={road} />
      </svg>
      {STEPS.map(({ art, x, y, width }) => (
        <img
          key={art.url}
          className="presentation-path-art"
          src={art.url}
          width={640}
          height={360}
          alt=""
          style={{ left: `${x / 10}cqw`, bottom: `${(440 - y) / 10}cqw`, width: `${width / 10}cqw` }}
        />
      ))}
    </>
  );
}

// Slide 6, by region: an interview, an agent at work, a growing idea.
const regionArt = [interviewArt, soloArt, learningArt];

export function RegionArt({ index }: { index: number }) {
  const art = regionArt[index];
  if (!art) return null;
  return <img className="presentation-region-art" src={art.url} width={512} height={512} alt="" />;
}

// Slide 6: four steps with a rocket on the last one. Each step carries the number of its level, set
// in percent of the picture.
const LEVELS = [
  { left: "23.5%", top: "85.5%" },
  { left: "40.5%", top: "79%" },
  { left: "56.5%", top: "73%" },
  { left: "72.5%", top: "66%" },
];

export function LevelsArt() {
  return (
    <div className="presentation-levels-art" aria-hidden="true">
      <img src={levelsArt.url} width={512} height={512} alt="" />
      {LEVELS.map((place, i) => (
        <span key={place.left} style={place}>
          {i + 1}
        </span>
      ))}
    </div>
  );
}

/** One of the twenty figures of a share on slide 2: blue when it is counted, grey when it is not. */
export function PersonArt({ lit }: { lit: boolean }) {
  return <img src={lit ? personNowArt : personBeforeArt} width={168} height={240} alt="" />;
}
