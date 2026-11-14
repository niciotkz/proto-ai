import type { Locale } from "@/lib/locale";

import { campus } from "./campus";
import { common } from "./common";
import { landing } from "./landing";
import { learn } from "./learn";
import { teach } from "./teach";

const strings = {
  ru: { ...common.ru, ...learn.ru, teach: teach.ru, landing: landing.ru, campus: campus.ru },
  kk: { ...common.kk, ...learn.kk, teach: teach.kk, landing: landing.kk, campus: campus.kk },
};

export type LmsStrings = (typeof strings)["ru"];

export const lmsStrings: Record<Locale, LmsStrings> = strings;
