import type { Locale } from "@/lib/locale";

import { campus } from "./campus";
import { common } from "./common";
import { engineering } from "./engineering";
import { campus as enCampus } from "./en/campus";
import { common as enCommon } from "./en/common";
import { engineering as enEngineering } from "./en/engineering";
import { handin as enHandin } from "./en/handin";
import { kumis as enKumis } from "./en/kumis";
import { events as enEvents } from "./en/events";
import { landing as enLanding } from "./en/landing";
import { learn as enLearn } from "./en/learn";
import { roadmap as enRoadmap } from "./en/roadmap";
import { teach as enTeach } from "./en/teach";
import { campus as frCampus } from "./fr/campus";
import { common as frCommon } from "./fr/common";
import { engineering as frEngineering } from "./fr/engineering";
import { handin as frHandin } from "./fr/handin";
import { kumis as frKumis } from "./fr/kumis";
import { events as frEvents } from "./fr/events";
import { landing as frLanding } from "./fr/landing";
import { learn as frLearn } from "./fr/learn";
import { roadmap as frRoadmap } from "./fr/roadmap";
import { teach as frTeach } from "./fr/teach";
import { campus as itCampus } from "./it/campus";
import { common as itCommon } from "./it/common";
import { engineering as itEngineering } from "./it/engineering";
import { handin as itHandin } from "./it/handin";
import { kumis as itKumis } from "./it/kumis";
import { events as itEvents } from "./it/events";
import { landing as itLanding } from "./it/landing";
import { learn as itLearn } from "./it/learn";
import { roadmap as itRoadmap } from "./it/roadmap";
import { teach as itTeach } from "./it/teach";
import { events } from "./events";
import { handin } from "./handin";
import { kumis } from "./kumis";
import { campus as kyCampus } from "./ky/campus";
import { common as kyCommon } from "./ky/common";
import { engineering as kyEngineering } from "./ky/engineering";
import { handin as kyHandin } from "./ky/handin";
import { kumis as kyKumis } from "./ky/kumis";
import { events as kyEvents } from "./ky/events";
import { landing as kyLanding } from "./ky/landing";
import { learn as kyLearn } from "./ky/learn";
import { roadmap as kyRoadmap } from "./ky/roadmap";
import { teach as kyTeach } from "./ky/teach";
import { landing } from "./landing";
import { learn } from "./learn";
import { roadmap } from "./roadmap";
import { teach } from "./teach";
import { campus as uzCampus } from "./uz/campus";
import { common as uzCommon } from "./uz/common";
import { engineering as uzEngineering } from "./uz/engineering";
import { handin as uzHandin } from "./uz/handin";
import { kumis as uzKumis } from "./uz/kumis";
import { events as uzEvents } from "./uz/events";
import { landing as uzLanding } from "./uz/landing";
import { learn as uzLearn } from "./uz/learn";
import { roadmap as uzRoadmap } from "./uz/roadmap";
import { teach as uzTeach } from "./uz/teach";

// Russian and Kazakh live side by side in each area file; English, Uzbek, Kyrgyz, French and
// Italian have a folder each, typed after the Russian objects, so a missing line fails the type check.
const strings = {
  ru: {
    ...common.ru,
    ...learn.ru,
    teach: teach.ru,
    landing: landing.ru,
    campus: campus.ru,
    handin: handin.ru,
    kumis: kumis.ru,
    events: events.ru,
    engineering: engineering.ru,
    roadmap: roadmap.ru,
  },
  kk: {
    ...common.kk,
    ...learn.kk,
    teach: teach.kk,
    landing: landing.kk,
    campus: campus.kk,
    handin: handin.kk,
    kumis: kumis.kk,
    events: events.kk,
    engineering: engineering.kk,
    roadmap: roadmap.kk,
  },
  en: {
    ...enCommon,
    ...enLearn,
    teach: enTeach,
    landing: enLanding,
    campus: enCampus,
    handin: enHandin,
    kumis: enKumis,
    events: enEvents,
    engineering: enEngineering,
    roadmap: enRoadmap,
  },
  uz: {
    ...uzCommon,
    ...uzLearn,
    teach: uzTeach,
    landing: uzLanding,
    campus: uzCampus,
    handin: uzHandin,
    kumis: uzKumis,
    events: uzEvents,
    engineering: uzEngineering,
    roadmap: uzRoadmap,
  },
  ky: {
    ...kyCommon,
    ...kyLearn,
    teach: kyTeach,
    landing: kyLanding,
    campus: kyCampus,
    handin: kyHandin,
    kumis: kyKumis,
    events: kyEvents,
    engineering: kyEngineering,
    roadmap: kyRoadmap,
  },
  fr: {
    ...frCommon,
    ...frLearn,
    teach: frTeach,
    landing: frLanding,
    campus: frCampus,
    handin: frHandin,
    kumis: frKumis,
    events: frEvents,
    engineering: frEngineering,
    roadmap: frRoadmap,
  },
  it: {
    ...itCommon,
    ...itLearn,
    teach: itTeach,
    landing: itLanding,
    campus: itCampus,
    handin: itHandin,
    kumis: itKumis,
    events: itEvents,
    engineering: itEngineering,
    roadmap: itRoadmap,
  },
};

export type LmsStrings = (typeof strings)["ru"];

export const lmsStrings: Record<Locale, LmsStrings> = strings;
