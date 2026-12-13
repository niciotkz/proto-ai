// Pictures for slides 3 to 6 of /presentation. They carry no words, so all languages share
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
