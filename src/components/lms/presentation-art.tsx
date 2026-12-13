// Pictures for slides 3, 4 and 5 of /presentation. They carry no words, so all languages share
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
