/** Browser-only planning rules: no model calls, account or server persistence. Every word of the
 *  plan comes from the reader's language: `RoadmapContent` in src/content/roadmap.ts and the same
 *  file in kk/, en/, uz/ and ky/ (`roadmapContent` in src/content/roadmap-languages.ts). */
export type ProjectSector = "education" | "business" | "health" | "general";
export type RoadmapCategory = "engineering" | "product" | "research" | "responsibility";
export interface PrototypeInput {
  name: string;
  description: string;
  audience: string;
  sector: ProjectSector;
  disciplines: string;
}
export interface RoadmapTask {
  id: string;
  discipline: string;
  category: RoadmapCategory;
  topic: string;
  application: string;
  artifact: string;
  checks: string[];
  dependsOn: string[];
}
export interface RoadmapSemester {
  id: number;
  year: number;
  title: string;
  outcome: string;
  tasks: RoadmapTask[];
}
export interface ProjectPlan {
  prototype: PrototypeInput;
  semesters: RoadmapSemester[];
}
/** One discipline of the universal plan. `domain` marks the specialty's own subject, which takes
 *  its name from the chosen sector. */
export interface RoadmapBlueprint {
  category: RoadmapCategory;
  discipline: string;
  topic: string;
  application: string;
  artifact: string;
  checks: string[];
  domain?: true;
}
export interface RoadmapContent {
  /** The running case from the landing page, shown until the reader describes their own. */
  example: PrototypeInput;
  /** Six semesters, two a year, four disciplines each in the same order of categories. */
  semesters: { title: string; outcome: string; disciplines: RoadmapBlueprint[] }[];
  sectors: Record<ProjectSector, { object: string; example: string; subject: string }>;
  invalid: string;
  forProduct: (name: string, text: string) => string;
  objects: (objects: string) => string;
  checkExample: (example: string) => string;
  audience: (audience: string) => string;
  briefCheck: (description: string) => string;
  /** A discipline the reader adds from their own university plan. */
  extra: {
    topic: string;
    application: (discipline: string, name: string, audience: string) => string;
    artifact: (discipline: string, name: string) => string;
    checks: string[];
  };
  markdown: {
    title: (name: string) => string;
    audience: (audience: string) => string;
    note: string;
    semester: (year: number, id: number, title: string) => string;
    learn: (topic: string) => string;
    artifact: (artifact: string) => string;
    marked: string;
  };
}
export const MAX_EXTRA_DISCIPLINES = 18;
export function buildRoadmap(raw: PrototypeInput, text: RoadmapContent): ProjectPlan {
  const prototype = {
    ...raw,
    name: raw.name.trim(),
    description: raw.description.trim(),
    audience: raw.audience.trim(),
  };
  if (!prototype.name || prototype.description.length < 30 || !prototype.audience)
    throw new Error(text.invalid);
  const sector = text.sectors[prototype.sector];
  const extras = [
    ...new Set(
      prototype.disciplines
        .split(/[,;\n]/)
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ].slice(0, MAX_EXTRA_DISCIPLINES);
  const count = text.semesters.length;
  const semesters = text.semesters.map((info, index): RoadmapSemester => {
    const tasks: RoadmapTask[] = info.disciplines.map((row, taskIndex) => ({
      id: `s${index + 1}-t${taskIndex + 1}`,
      category: row.category,
      discipline: row.domain ? sector.subject : row.discipline,
      topic: row.topic,
      application: [
        text.forProduct(prototype.name, row.application),
        taskIndex === 0 ? text.objects(sector.object) : "",
        row.domain ? text.checkExample(sector.example) : "",
        text.audience(prototype.audience),
      ]
        .filter(Boolean)
        .join(" "),
      artifact: row.artifact,
      checks: [...row.checks],
      dependsOn: index === 0 ? [] : [`s${index}-t${taskIndex + 1}`],
    }));
    extras
      .filter((_, i) => i % count === index)
      .forEach((discipline, i) =>
        tasks.push({
          id: `s${index + 1}-extra${i + 1}`,
          discipline,
          category: "research",
          topic: text.extra.topic,
          application: text.extra.application(discipline, prototype.name, prototype.audience),
          artifact: text.extra.artifact(discipline, prototype.name),
          checks: [...text.extra.checks],
          dependsOn: [],
        }),
      );
    return {
      id: index + 1,
      year: Math.floor(index / 2) + 1,
      title: info.title,
      outcome: info.outcome,
      tasks,
    };
  });
  // The source brief is an explicit acceptance criterion, not just a display label.
  const first = semesters[0]?.tasks[0];
  if (first) first.checks.push(text.briefCheck(prototype.description));
  return { prototype, semesters };
}
/** The whole plan as Markdown; tasks in `completed` are listed again at the end. */
export function exportRoadmap(
  plan: ProjectPlan,
  text: RoadmapContent,
  completed: ReadonlySet<string> = new Set(),
): string {
  const md = text.markdown;
  const tasks = plan.semesters.flatMap((s) => s.tasks);
  const done = tasks.filter((t) => completed.has(t.id));
  return [
    `# ${md.title(plan.prototype.name)}`,
    "",
    plan.prototype.description,
    `\n${md.audience(plan.prototype.audience)}`,
    `\n${md.note}`,
    ...plan.semesters.flatMap((s) => [
      `\n## ${md.semester(s.year, s.id, s.title)}`,
      s.outcome,
      ...s.tasks.flatMap((t) => [
        `\n### ${t.discipline}`,
        md.learn(t.topic),
        t.application,
        md.artifact(t.artifact),
        ...t.checks.map((c) => `- [ ] ${c}`),
      ]),
    ]),
    ...(done.length > 0
      ? [`\n## ${md.marked}`, ...done.map((t) => `- [x] ${t.discipline}: ${t.artifact}`)]
      : []),
  ].join("\n");
}
