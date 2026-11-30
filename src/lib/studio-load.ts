// What the pages of «Google AI Studio: от новичка до профи» need before they render: the lesson plans
// (one chunk for every language) and the text in the reader's language (one chunk per language). The
// routes render in the browser only (ssr: false) and import this module dynamically, and on the
// server it imports nothing, so neither the Worker nor the bundle every page loads carries the course.
import type { StudioText } from "@/content/ai-studio";
import type { StudioLessonPlan } from "@/content/ai-studio-plan";
import type { ContentLocale } from "@/lib/locale";

type Course = {
  plans: readonly StudioLessonPlan[];
  sources: readonly { title: string; url: string }[];
};

const loaders = import.meta.env.SSR
  ? null
  : {
      course: (): Promise<Course> =>
        import("@/content/ai-studio-plan").then((module) => ({
          plans: module.studioPlans,
          sources: module.studioSources,
        })),
      text: {
        ru: () => import("@/content/ai-studio-text").then((module) => module.studioText),
        kk: () => import("@/content/kk/ai-studio-text").then((module) => module.studioText),
        en: () => import("@/content/en/ai-studio-text").then((module) => module.studioText),
        uz: () => import("@/content/uz/ai-studio-text").then((module) => module.studioText),
        ky: () => import("@/content/ky/ai-studio-text").then((module) => module.studioText),
      } satisfies Record<ContentLocale, () => Promise<StudioText>>,
    };

const loaded = new Map<string, Promise<unknown>>();

// A download that failed (offline) is tried again the next time.
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let value = loaded.get(key) as Promise<T> | undefined;
  if (!value) {
    value = load();
    value.catch(() => loaded.delete(key));
    loaded.set(key, value);
  }
  return value;
}

export async function loadStudio(locale: ContentLocale) {
  if (!loaders) throw new Error("The AI Studio course loads in the browser only");
  const [course, text] = await Promise.all([
    once("course", loaders.course),
    once(`text/${locale}`, loaders.text[locale]),
  ]);
  return { ...course, text };
}

export type StudioData = Awaited<ReturnType<typeof loadStudio>>;
