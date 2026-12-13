import type { ReactNode } from "react";

// Drawings for slides 3, 4 and 5 of /presentation. They carry no words, so all languages share
// them. Colours come from the .art-* classes in src/styles.css.

// Slide 3: the six topics of stage I.
const scenes: ReactNode[] = [
  // An interview: one asks, the other tells.
  <>
    <circle className="art-on" cx="35" cy="51" r="8" />
    <path className="art-on" d="M19 81c0-12 6-18 16-18s16 6 16 18z" />
    <circle className="art-mid" cx="112" cy="54" r="8" />
    <path className="art-mid" d="M96 85c0-12 6-18 16-18s16 6 16 18z" />
    <path className="art-on" d="M42 8h22a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H50l-9 8v-8.1a6 6 0 0 1-5-5.9V14a6 6 0 0 1 6-6z" />
    <path className="art-line art-white" d="M48.5 16.5a4.5 4.5 0 1 1 6.8 3.9c-1.6 1-2.3 1.7-2.3 3M53 27v.2" />
    <path className="art-paper" d="M82 12h26a6 6 0 0 1 6 6v12a6 6 0 0 1-5 5.9V43l-8-7H82a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" />
    <path className="art-line art-pale" d="M84 21h22M84 28h14" />
  </>,
  // An idea, and bars that rise above the dashed baseline.
  <>
    <path className="art-line art-pale" d="M42 4v4M17 15l3.5 3.5M67 15l-3.5 3.5M10 35h5M69 35h5" />
    <path className="art-paper" d="M42 14a18 18 0 0 1 10 33c-2 1.6-3 3.4-3 6H35c0-2.6-1-4.4-3-6a18 18 0 0 1 10-33z" />
    <path className="art-line art-pale" d="M36 34l6 5 6-5M42 39v13" />
    <path className="art-line" d="M36 60h12M39 67h6" />
    <rect className="art-paper" x="82" y="12" width="46" height="56" rx="5" />
    <rect className="art-mid" x="89" y="46" width="8" height="14" rx="1.5" />
    <rect className="art-on" x="101" y="34" width="8" height="26" rx="1.5" />
    <rect className="art-on" x="113" y="22" width="8" height="38" rx="1.5" />
    <path className="art-line art-dashed" d="M86 46h38" />
  </>,
  // An agent at work on the code.
  <>
    <rect className="art-paper" x="12" y="11" width="76" height="58" rx="6" />
    <path className="art-line" d="M12 24h76" />
    <path className="art-line art-pale" d="M20 17.6v.1M27 17.6v.1M34 17.6v.1" />
    <path className="art-line" d="M22 34h16M30 52h12M22 61h9" />
    <path className="art-line art-pale" d="M45 34h24M30 43h26M49 52h14" />
    <path className="art-line" d="M107 34v-9" />
    <circle className="art-on" cx="107" cy="21" r="3.8" />
    <rect className="art-mid" x="80" y="44" width="6" height="13" rx="3" />
    <rect className="art-mid" x="128" y="44" width="6" height="13" rx="3" />
    <rect className="art-on art-cut" x="84" y="33" width="46" height="35" rx="11" />
    <circle className="art-fill-white" cx="98" cy="48" r="4.2" />
    <circle className="art-fill-white" cx="116" cy="48" r="4.2" />
    <path className="art-line art-white" d="M101 59h12" />
  </>,
  // A prototype that has passed its checks.
  <>
    <path className="art-paper" d="M40 84V14a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v70z" />
    <path className="art-line art-pale" d="M57 13h10" />
    <rect className="art-faint" x="47" y="20" width="30" height="18" rx="3" />
    <path className="art-line" d="M51 33l7-6 5 4 9-7" />
    <path className="art-line art-pale" d="M48 46h28M48 53h16" />
    <rect className="art-on" x="47" y="61" width="30" height="10" rx="5" />
    <path className="art-on art-cut" d="M98 24l19 6.5V45c0 11.6-8 19.6-19 23-11-3.4-19-11.4-19-23V30.5z" />
    <path className="art-line art-white art-bold" d="M89.5 46l6.2 6.2L107 40" />
  </>,
  // Servers, and the release going up to the cloud.
  <>
    <rect className="art-paper" x="14" y="12" width="58" height="16" rx="4" />
    <rect className="art-paper" x="14" y="32" width="58" height="16" rx="4" />
    <rect className="art-paper" x="14" y="52" width="58" height="16" rx="4" />
    <circle className="art-on" cx="23" cy="20" r="2.8" />
    <circle className="art-on" cx="23" cy="40" r="2.8" />
    <circle className="art-on" cx="23" cy="60" r="2.8" />
    <path className="art-line art-pale" d="M33 20h20M33 40h26M33 60h16" />
    <path className="art-line art-dashed" d="M76 40h9" />
    <path className="art-on" d="M95 57a13 13 0 0 1-.6-26A18 18 0 0 1 128 34.5 11.3 11.3 0 0 1 125.5 57z" />
    <path className="art-line art-white art-bold" d="M110 51V36.5M102.8 43.5l7.2-7.2 7.2 7.2" />
  </>,
  // The pitch, and the cup for it.
  <>
    <path className="art-line art-on-line art-bold" d="M16 11h76M54 53v7M42 71l12-11 12 11" />
    <path className="art-fill-white" d="M22 12h64v36a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" />
    <path className="art-line art-bold" d="M31 43l12-9 10 5 21-18M64.5 20.5H74.5V30.5" />
    <path className="art-on" d="M101 28h24v13a12 12 0 0 1-24 0z" />
    <path className="art-line art-on-line" d="M101 31.5h-6c0 8 2.5 12 8 12M125 31.5h6c0 8-2.5 12-8 12M113 53v9" />
    <path className="art-line art-on-line art-bold" d="M104 67h18" />
    <path className="art-line" d="M108 39l3.5 3.5 6.5-7" />
  </>,
];

export function StageArt({ index }: { index: number }) {
  return <svg className="presentation-art" viewBox="0 0 140 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{scenes[index]}</svg>;
}

// Slide 4: the prototype from stage I, and the layers that each year of stage II adds under it.
const GROUND = 59;
const PITCH = 8.5;

// One layer, seen from above at an angle; y is the middle of its top face.
function Layer({ y, fresh }: { y: number; fresh: boolean }) {
  return <>
    <path className={fresh ? "art-side" : "art-mid-side"} d={`M43 ${y}l34 9.5 34-9.5v5.5l-34 9.5-34-9.5z`} />
    <path className={fresh ? "art-on" : "art-mid"} d={`M43 ${y}l34-9.5 34 9.5-34 9.5z`} />
  </>;
}

// Its foot stands at (77, y).
function Prototype({ y }: { y: number }) {
  return <g transform={`translate(66 ${y - 34})`}>
    <rect className="art-paper" width="22" height="35" rx="4" />
    <path className="art-line art-pale" d="M9 4.5h4" />
    <path className="art-line" d="M5 15.5l4-4 3 2.5 5-5" />
    <path className="art-line art-pale" d="M5.5 21h11" />
    <rect className="art-blue" x="4.5" y="25.5" width="13" height="5" rx="2.5" />
  </g>;
}

const years: ReactNode[] = [
  // The foundations: code and data.
  <>
    <rect className="art-paper" x="104" y="13" width="66" height="52" rx="5" />
    <path className="art-line" d="M104 25h66" />
    <path className="art-line art-pale" d="M111.5 19v.1M118 19v.1M124.5 19v.1" />
    <path className="art-line art-bold" d="M124 36l-9.5 9 9.5 9M150 36l9.5 9-9.5 9M141 33.5l-8 23" />
    <path className="art-on" d="M184 23v36c0 4 8 7 18 7s18-3 18-7V23z" />
    <ellipse className="art-mid" cx="202" cy="23" rx="18" ry="7" />
    <path className="art-line art-white" d="M184 36c0 4 8 7 18 7s18-3 18-7M184 48.5c0 4 8 7 18 7s18-3 18-7" />
  </>,
  // The models: a neural network that answers.
  <>
    <path className="art-line art-pale art-thin" d="M110 20l28-8M110 20l28 9M110 20l28 26M110 38l28-26M110 38l28-9M110 38l28 8M110 38l28 25M110 56l28-27M110 56l28-10M110 56l28 7M138 12l28 16M138 12l28 36M138 29l28-1M138 29l28 19M138 46l28-18M138 46l28 2M138 63l28-35M138 63l28-15" />
    {[20, 38, 56].map(y => <circle key={y} className="art-mid" cx="110" cy={y} r="5" />)}
    {[12, 29, 46, 63].map(y => <circle key={y} className="art-on" cx="138" cy={y} r="5" />)}
    {[28, 48].map(y => <circle key={y} className="art-on" cx="166" cy={y} r="6" />)}
    <path className="art-on" d="M190 9h30a7 7 0 0 1 7 7v17a7 7 0 0 1-7 7h-21l-9 8v-8a7 7 0 0 1-7-7V16a7 7 0 0 1 7-7z" />
    <path className="art-fill-white" d="M205 14.5c1.5 6.5 3.5 8.5 10 10-6.5 1.5-8.5 3.5-10 10-1.5-6.5-3.5-8.5-10-10 6.5-1.5 8.5-3.5 10-10z" />
    <rect className="art-paper" x="201" y="50" width="27" height="15" rx="5" />
    <path className="art-line art-pale" d="M208 57.5h13" />
  </>,
  // Production: the product is watched, protected and launched.
  <>
    <rect className="art-fill-white" x="103" y="11" width="66" height="44" rx="5" />
    <path className="art-line" d="M111 35h10l6-12 9 21 7-13 4 4h14" />
    <path className="art-line art-on-line art-bold" d="M136 57v8M122 66.5h28" />
    <path className="art-mid art-cut" d="M167 37l12 4v9.5c0 7.5-5 12.5-12 15-7-2.5-12-7.5-12-15V41z" />
    <path className="art-line art-white" d="M161.5 51l4 4 7-8" />
    <path className="art-mid" d="M198 38l-9 10v11l10-6zM220 38l9 10v11l-10-6z" />
    <path className="art-on" d="M209 5c8 7.5 12 17 12 28.5V53h-24V33.5C197 22 201 12.5 209 5z" />
    <circle className="art-blue" cx="209" cy="29" r="5.5" />
    <path className="art-line art-on-line art-bold" d="M209 59v10M201.5 59v5M216.5 59v5" />
  </>,
];

// Step 0 is the prototype on its empty site, steps 1 to 3 are the years.
export function LayerArt({ step }: { step: number }) {
  if (step === 0) return <svg className="presentation-art" viewBox="15 0 124 75" aria-hidden="true">
    <path className="art-line art-dashed" d="M43 48l34-9.5 34 9.5-34 9.5z" />
    <Prototype y={49} />
  </svg>;
  return <svg className="presentation-art" viewBox="0 0 244 75" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    {Array.from({ length: step }, (_, i) => <Layer key={i} y={GROUND - i * PITCH} fresh={i === step - 1} />)}
    <Prototype y={GROUND - (step - 1) * PITCH} />
    <g transform="translate(14)">{years[step - 1]}</g>
  </svg>;
}

// Slide 5: the road climbs four steps, and the same prototype goes up with it. One unit is
// 0.1cqw; these are the left edge and the top of each card in .presentation-climb.
const STEPS = [{ x: 0, y: 240 }, { x: 220, y: 202 }, { x: 430, y: 164 }, { x: 700, y: 126 }];
const road = `M0 241.5${STEPS.slice(1).map(({ x, y }) => `H${x + 1.5}V${y + 9.5}a8 8 0 0 1 8-8`).join("")}H904`;

// The prototype with its foot at (x, y).
function Standing({ x, y = 0, size = 1 }: { x: number; y?: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size}) translate(-77 -1)`}><Prototype y={0} /></g>;
}

// What a year of stage II adds: code, models, reliability.
const skills = [
  <path className="art-line art-white" d="M-3.5-4.5L-8 0l4.5 4.5M3.5-4.5L8 0 3.5 4.5" />,
  <path className="art-fill-white" d="M0-9c1.4 5.8 3.2 7.6 9 9-5.8 1.4-7.6 3.2-9 9-1.4-5.8-3.2-7.6-9-9 5.8-1.4 7.6-3.2 9-9z" />,
  <path className="art-line art-white" d="M-5 .5l3.5 3.5L5-4" />,
];

// Each scene stands on its own step: x runs from the left edge of the card, y is 0 on the road.
const climb: ReactNode[] = [
  // Stage I: the ring around the photo, and the prototype made there.
  <>
    <circle className="art-line art-road" cx="90" cy="-72" r="70" />
    <Standing x={178} size={1.35} />
  </>,
  // The selection: the best project on a podium.
  <>
    <g opacity=".5"><Standing x={70} y={-30} /><Standing x={154} y={-20} /></g>
    <path className="art-mid" d="M50-30h40V0H50zM134-20h40V0h-40z" />
    <path className="art-on" d="M90-44a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4V0H90z" />
    <path className="art-fill-white" transform="translate(112 -22)" d="M0-10L2.5-3.4 9.5-3.1 4 1.3 5.9 8.1 0 4.2-5.9 8.1-4 1.3-9.5-3.1-2.5-3.4z" />
    <Standing x={112} y={-48} size={1.35} />
  </>,
  // Stage II: one more layer and one more skill each year.
  <>
    {skills.map((skill, year) => <g key={year} transform={`translate(${48 + year * 82}) scale(1.15) translate(-77 -15)`}>
      {Array.from({ length: year + 1 }, (_, i) => <Layer key={i} y={-i * PITCH} fresh={i === year} />)}
      <Prototype y={-year * PITCH} />
      <g transform={`translate(99 ${-year * PITCH - 33})`}>
        <circle className="art-on art-cut" r="12" />
        {skill}
      </g>
    </g>)}
  </>,
  // Production: the product is protected, has its users and takes off.
  <>
    <Standing x={30} size={1.7} />
    <path className="art-on art-cut" d="M54-35l12 4v9.5c0 7.5-5 12.5-12 15-7-2.5-12-7.5-12-15V-31z" />
    <path className="art-line art-white" d="M48.5-21l4 4 7-8" />
    {[72, 93, 114].map((x, i) => <path key={x} className={i === 1 ? "art-on" : "art-mid"} transform={`translate(${x} -26) scale(2)`} d="M5 .3a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2zM.5 13c0-4.4 1.5-6.6 4.5-6.6s4.5 2.2 4.5 6.6z" />)}
    <path className="art-faint" d="M138 0a12 12 0 0 1 14-12 16 16 0 0 1 28-5 14 14 0 0 1 19 8A8 8 0 0 1 203 0z" />
    <g transform="translate(171 -7) scale(1.5) translate(-209 -69)">
      <path className="art-mid" d="M198 38l-9 10v11l10-6zM220 38l9 10v11l-10-6z" />
      <path className="art-on" d="M209 5c8 7.5 12 17 12 28.5V53h-24V33.5C197 22 201 12.5 209 5z" />
      <circle className="art-fill-white" cx="209" cy="29" r="5.5" />
      <path className="art-line" d="M209 59v9M201.5 59v5M216.5 59v5" />
    </g>
  </>,
];

export function PathArt() {
  return <svg className="presentation-climb-art" viewBox="0 0 904 440" aria-hidden="true">
    <path className="art-line art-pale art-dashed" d="M186 186C200 130 250 96 304 108M352 100C382 62 430 64 461 100M674 72C682 48 700 42 718 58" />
    <path className="art-line art-pale" d="M298.6 102l5.4 6-7.4 3M453.2 98l7.8 2-.8-8M710 57l8 1-1.9-7.8" />
    {STEPS.map(({ x, y }, i) => <g key={x} transform={`translate(${x} ${y})`}>{climb[i]}</g>)}
    <path className="art-line art-road" d={road} />
  </svg>;
}
