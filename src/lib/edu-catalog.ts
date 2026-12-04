// Loads the discipline catalog (/disciplines): its structure and helpers (edu-catalog-model.ts) and
// the text in the reader's language, one chunk per language. The page renders in the browser only
// (ssr: false), so the server bundle, a Cloudflare Worker with a 3 MiB limit, leaves all of it out.
import type { EduCatalogText } from "@/content/edu-catalog";
import type { ContentLocale } from "@/lib/locale";

export type EduModel = typeof import("./edu-catalog-model");
export type EduCatalog = { model: EduModel; text: EduCatalogText };

type Modules = {
  model: () => Promise<EduModel>;
  text: Readonly<Record<ContentLocale, () => Promise<EduCatalogText>>>;
};

const modules: Modules | undefined = import.meta.env.SSR
  ? undefined
  : {
      model: () => import("./edu-catalog-model"),
      text: {
        ru: () => import("@/content/edu-catalog").then((module) => module.eduCatalogText),
        kk: () => import("@/content/kk/edu-catalog").then((module) => module.eduCatalogText),
        en: () => import("@/content/en/edu-catalog").then((module) => module.eduCatalogText),
        uz: () => import("@/content/uz/edu-catalog").then((module) => module.eduCatalogText),
        ky: () => import("@/content/ky/edu-catalog").then((module) => module.eduCatalogText),
      },
    };

const loaded = new Map<ContentLocale, Promise<EduCatalogText>>();

/** The catalog in one language; a download that failed (offline) is tried again next time. */
export async function loadEduCatalog(locale: ContentLocale): Promise<EduCatalog> {
  if (!modules) throw new Error("The discipline catalog loads in the browser only");
  let text = loaded.get(locale);
  if (!text) {
    text = modules.text[locale]();
    text.catch(() => loaded.delete(locale));
    loaded.set(locale, text);
  }
  const [model, value] = await Promise.all([modules.model(), text]);
  return { model, text: value };
}
