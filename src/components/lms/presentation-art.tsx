import type { ReactNode } from "react";

// Drawings for the six topics of stage I on slide 3 of /presentation. They carry no words, so
// all languages share them. Colours come from the .art-* classes in src/styles.css.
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
    <path className="art-on art-cut" d="M98 24l19 6.5V45c0 11.6-8 19.6-19 23-11-3.4-19-11.4-19-23V30.500z" />
    <path className="art-line art-white art-bold" d="M89.500 46l6.200 6.200L107 40" />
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
    <path className="art-on" d="M95 57a13 13 0 0 1-.6-26A18 18 0 0 1 128 34.500 11.300 11.300 0 0 1 125.500 57z" />
    <path className="art-line art-white art-bold" d="M110 51V36.500M102.800 43.500l7.200-7.200 7.200 7.200" />
  </>,
  // The pitch, and the cup for it.
  <>
    <path className="art-line art-on-line art-bold" d="M16 11h76M54 53v7M42 71l12-11 12 11" />
    <path className="art-fill-white" d="M22 12h64v36a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" />
    <path className="art-line art-bold" d="M31 43l12-9 10 5 21-18M64.500 20.500H74.500V30.500" />
    <path className="art-on" d="M101 28h24v13a12 12 0 0 1-24 0z" />
    <path className="art-line art-on-line" d="M101 31.500h-6c0 8 2.500 12 8 12M125 31.500h6c0 8-2.500 12-8 12M113 53v9" />
    <path className="art-line art-on-line art-bold" d="M104 67h18" />
    <path className="art-line" d="M108 39l3.500 3.500 6.500-7" />
  </>,
];

export function StageArt({ index }: { index: number }) {
  return <svg className="presentation-art" viewBox="0 0 140 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{scenes[index]}</svg>;
}
