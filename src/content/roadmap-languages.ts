import type { Locale } from "@/lib/locale";
import type { RoadmapContent } from "@/lib/roadmap-plan";

import { roadmap as en } from "./en/roadmap";
import { roadmap as fr } from "./fr/roadmap";
import { roadmap as it } from "./it/roadmap";
import { roadmap as kk } from "./kk/roadmap";
import { roadmap as ky } from "./ky/roadmap";
import { roadmap as ru } from "./roadmap";
import { roadmap as uz } from "./uz/roadmap";

// The /roadmap plan in every site language; `src/test/roadmap-plan.test.ts` keeps them in step.
export const roadmapContent: Record<Locale, RoadmapContent> = { ru, kk, en, uz, ky, fr, it };
