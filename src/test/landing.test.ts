import { describe, expect, it } from "vitest";

import { works } from "@/components/lms/landing-notebook";
import { certificateKk } from "@/content/kk/certificate";
import { twoCoursesDeck, worldFigures } from "@/content/two-courses-deck";
import { locales } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { lmsStrings } from "@/lms/strings";

const digits = (text: string) => text.match(/\d+/g) ?? [];

describe("Landing page copy", () => {
  it.each(locales)("%s: the highlighted headline is the course title, word for word", (locale) => {
    expect(lmsStrings[locale].landing.heroTitle.join("")).toBe(ui[locale].home.title);
  });

  it.each(locales)("%s: every student's work has its analysis", (locale) => {
    expect(lmsStrings[locale].landing.notebook.cases).toHaveLength(works.length);
  });

  it("marks one existing line as the mistake in every work", () => {
    for (const work of works) {
      expect(work.slip).toBeGreaterThanOrEqual(0);
      expect(work.slip).toBeLessThan(work.lines.length);
    }
  });

  it("gives the same mathematics in both languages", () => {
    const { ru, kk } = lmsStrings;
    ru.landing.notebook.cases.forEach((item, i) => {
      const other = kk.landing.notebook.cases[i];
      expect(digits(other?.error ?? "").sort()).toEqual(digits(item.error).sort());
      expect(digits(other?.cause ?? "").sort()).toEqual(digits(item.cause).sort());
      expect(digits(other?.next ?? "").sort()).toEqual(digits(item.next).sort());
    });
  });

  it.each(locales)("%s: the presentation gives stage II three one-year steps", (locale) => {
    const years = twoCoursesDeck[locale].stage2.years;
    expect(years).toHaveLength(3);
    years.forEach((year, i) => expect(digits(year.year)).toContain(String(i + 1)));
  });

  it.each(locales)("%s: every stage II year lists its own university disciplines", (locale) => {
    const years = twoCoursesDeck[locale].stage2.years;
    years.forEach((year) => {
      expect(year.disciplines.title).not.toBe("");
      expect(year.disciplines.items).toHaveLength(4);
    });
    const all = years.flatMap(year => year.disciplines.items);
    expect(new Set(all).size).toBe(all.length);
    if (locale !== "ru") {
      expect(all).not.toEqual(twoCoursesDeck.ru.stage2.years.flatMap(year => year.disciplines.items));
    }
  });

  it("names the twelve university subjects the author listed", () => {
    const all = twoCoursesDeck.ru.stage2.years.flatMap(year => year.disciplines.items);
    expect(all).toHaveLength(12);
    expect(new Set(all)).toEqual(new Set([
      "Алгебра",
      "Английский язык",
      "Философия",
      "Маркетинг",
      "Психология",
      "Педагогика",
      "Право и этика ИИ",
      "Экономика и финансы продукта",
      "Менеджмент",
      "Физика",
      "Предпринимательство",
      "Теория вероятностей",
    ]));
  });

  it("issues the certificate under the Digital AI Zhastar name", () => {
    expect(certificateKk.meta).toContain("Digital AI Zhastar");
    expect(certificateKk.meta).not.toContain("Proto AI");
  });

  it("states on the certificate that stage I of the AI micro-credentials course is complete", () => {
    expect(certificateKk.completed).toBe("Жасанды интеллект микробіліктілік курсының I кезеңін сәтті аяқтағанын растайды:");
  });

  it("records the 11 groups, the 36-hour training and the 95% to 100% result in step 1", () => {
    expect(twoCoursesDeck.ru.why.result).toEqual({
      title: "1-й семестр",
      stats: [
        { value: "11", name: "групп", text: "факультета физики и математики" },
        { value: "36", name: "часов", text: "обучения на 4-м курсе" },
        { name: "Прототипы", text: "есть у студентов к диплому" },
      ],
      before: { label: "До курса", value: "95%", text: "студентов не знали, что такое ИИ-агентная разработка" },
      after: { label: "Сейчас", value: "100%", text: "могут делать AI-решения на основе агентной разработки" },
    });
  });

  it("moves the prototype pilot to step 2 with the semester 2 rollout", () => {
    expect(twoCoursesDeck.ru.why.rollout).toEqual({
      title: "Со 2-го семестра",
      steps: ["Курс в расписании", "Курс в Платонусе", "Апробация прототипов на практике"],
    });
  });

  it("puts faculty, first-year and postgraduate students and staff next in line in step 3", () => {
    expect(twoCoursesDeck.ru.why.queue).toEqual({
      title: "На очереди",
      groups: ["ППС", "1-й курс бакалавриата", "Докторанты", "Магистранты", "Сотрудники вуза"],
    });
  });

  it.each(locales)("%s: the cover names the audience and gives the method in three points", (locale) => {
    const ru = twoCoursesDeck.ru.cover;
    const { lead, points } = twoCoursesDeck[locale].cover;
    expect(points).toHaveLength(3);
    if (locale === "ru") return;
    expect(lead).not.toBe(ru.lead);
    points.forEach((point, i) => {
      expect(point.title).not.toBe(ru.points[i]?.title);
      expect(point.text).not.toBe(ru.points[i]?.text);
    });
  });

  it.each(locales)("%s: the numbers on slide 6 are the ones its bars are drawn to", (locale) => {
    const { regions } = twoCoursesDeck[locale].world;
    expect(regions).toHaveLength(worldFigures.length);
    regions.forEach((region, i) => {
      const values = region.bars.map(bar => parseFloat(bar.value.replace(",", ".")));
      // The last pair is in thousands, with the first number written in millions.
      if (i === 2) values[0] = (values[0] ?? 0) * 1000;
      expect(values).toEqual(worldFigures[i]?.values);
    });
  });

  it.each(locales)("%s: slide 6 keeps its chips and the four levels of an answer", (locale) => {
    const { regions, levels } = twoCoursesDeck[locale].world;
    expect(regions.map(region => region.chips.length)).toEqual([3, 3, 2]);
    expect(levels.items).toHaveLength(4);
    levels.items.forEach((level) => {
      expect(level.name).not.toBe("");
      expect(level.text).not.toBe("");
    });
    if (locale !== "ru") expect(twoCoursesDeck[locale].world.title).not.toBe(twoCoursesDeck.ru.world.title);
  });

  it("separates the completed work from the next steps on slide 2", () => {
    expect(twoCoursesDeck.ru.why.done).toBe("Что уже сделано");
    expect(twoCoursesDeck.ru.why.next).toBe("Что дальше");
  });

  it("states the four-year ideal from year 1 on slide 2", () => {
    expect(twoCoursesDeck.ru.why.lead).toContain("1-го курса");
    expect(twoCoursesDeck.ru.why.lead).toContain("четыре года");
  });

  it.each(locales)("%s: slide 2 keeps the rollout numbers in translation", (locale) => {
    const why = twoCoursesDeck[locale].why;
    expect(why.result.stats.map(stat => stat.value)).toEqual(["11", "36", undefined]);
    expect(digits(why.result.stats[1]?.text ?? "")).toEqual(["4"]);
    expect(digits(why.result.before.value)).toEqual(["95"]);
    expect(digits(why.result.after.value)).toEqual(["100"]);
    expect(digits(why.rollout.title)).toEqual(["2"]);
    expect(why.rollout.steps).toHaveLength(3);
    expect(why.queue.groups).toHaveLength(5);
    expect(digits(why.queue.groups[1] ?? "")).toEqual(["1"]);
    expect(why.years.map(step => digits(step.year))).toEqual([["1"], ["2"], ["3"], ["4"]]);
    expect(digits(why.lead)).toContain("1");
    if (locale !== "ru") {
      const words = (d: typeof why) => [
        d.done, d.next, d.lead, d.result.before.text, d.result.after.text,
        ...d.result.stats.map(stat => stat.text), ...d.rollout.steps, ...d.queue.groups,
      ];
      const russian = new Set(words(twoCoursesDeck.ru.why));
      expect(words(why).filter(text => russian.has(text))).toEqual([]);
    }
  });

  // Slide 3 draws a scene for each of the six topics and breaks the title at its colon.
  it.each(locales)("%s: slide 3 has its six stops, four steps and a title in two parts", (locale) => {
    const { stage1, skills } = twoCoursesDeck[locale];
    expect(stage1.title.split(/\s?:\s/)).toHaveLength(2);
    expect(stage1.facts.map(digits)).toEqual([["5"], ["36"], []]);
    expect(skills.groups.map(group => group.items.length)).toEqual([3, 3, 3, 3, 3, 3]);
    expect(stage1.points).toHaveLength(4);
  });

  it.each(locales)("%s: slide 4 has its figure, three named rows and a title in two parts", (locale) => {
    const { stage2 } = twoCoursesDeck[locale];
    expect(stage2.title.split(/\s?:\s/)).toHaveLength(2);
    expect(stage2.facts.map(digits)).toEqual([["30"]]);
    expect(new Set([...stage2.rows, stage2.years[0]?.disciplines.title]).size).toBe(3);
  });

  it.each(locales)("%s: stage II builds the team in the startup line", (locale) => {
    const groups = twoCoursesDeck[locale].topics2.groups;
    expect(groups.map(group => group.items.length)).toEqual([3, 3, 3, 3, 3, 4]);
    const team = groups[5]?.items[1];
    if (locale === "ru") expect(team).toBe("Командообразование и роли");
    else expect(team).not.toBe(twoCoursesDeck.ru.topics2.groups[5]?.items[1]);
  });

  it.each(locales)("%s: slide 5 sums up with the numbers of the slides before it", (locale) => {
    const { path, why, stage1, stage2, topics2 } = twoCoursesDeck[locale];
    expect(path.facts.map(digits)).toEqual([["2"], [String(why.years.length)]]);
    expect(path.steps.map(step => step.out.length)).toEqual([2, 1, 3, 3]);
    expect(path.steps[0]?.head).toBe(stage1.facts[1]);
    expect(digits(path.steps[2]?.head ?? "")).toEqual([String(stage2.years.length)]);
    const modules = topics2.groups.slice(0, 3).map(group => group.title).join(", ");
    expect(path.steps[2]?.text?.toLowerCase()).toBe(modules.toLowerCase());
    expect(path.steps[3]?.label).toBe(stage2.to);
  });

  it("names science, startup and Astana Hub as where the product lands", () => {
    expect(twoCoursesDeck.ru.path.steps[3]?.out).toEqual(["Наука", "Стартап", "Астана Хаб"]);
  });

  it.each(locales)("%s: the production step carries its own landing note", (locale) => {
    const note = twoCoursesDeck[locale].path.steps[3]?.out.join(" · ") ?? "";
    expect(note.split("·")).toHaveLength(3);
    expect(note).toMatch(/Astana Hub|Астана Хаб/);
    if (locale !== "ru") expect(note).not.toBe(twoCoursesDeck.ru.path.steps[3]?.out.join(" · "));
  });
});
