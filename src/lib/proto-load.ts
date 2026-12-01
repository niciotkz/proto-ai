// Loads the practice of the Proto AI lessons (src/content/proto-tasks.ts and its translations) in
// one language. The lesson page renders in the browser only, so nothing here is imported on the
// server and the Worker carries none of this text.
import type { ProtoTasks } from "@/content/proto-tasks";
import type { ContentLocale } from "@/lib/locale";

const modules: Readonly<Partial<Record<ContentLocale, () => Promise<ProtoTasks>>>> = import.meta.env
  .SSR
  ? {}
  : {
      ru: () => import("@/content/proto-tasks").then((module) => module.protoTasks),
      kk: () => import("@/content/kk/proto-tasks").then((module) => module.protoTasks),
      en: () => import("@/content/en/proto-tasks").then((module) => module.protoTasks),
      uz: () => import("@/content/uz/proto-tasks").then((module) => module.protoTasks),
      ky: () => import("@/content/ky/proto-tasks").then((module) => module.protoTasks),
    };

export function loadProtoTasks(locale: ContentLocale): Promise<ProtoTasks> {
  const load = modules[locale];
  return load ? load() : Promise.resolve({});
}
