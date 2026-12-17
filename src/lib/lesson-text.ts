// Small readings of the lesson's text, shared by the drawings of its page and of its slides.
import type { Figure, TheoryBlock } from "@/content/types";

// Keeps a number, and in Cyrillic a one- or two-letter word, on the same line as the word after it,
// a sign («≤ 13%») with its number, and a dash on the line of the word before it. A range («1–2») and
// a word with a number or up to three letters before its hyphen («3-минутный», «ИИ-чат») stay in one
// piece.
export const bind = (text: string) =>
  text
    .replace(/(?<=\d)([–-])(?=\d)/g, "$1\u2060")
    .replace(/(?<=\d)-(?=\p{L})/gu, "-\u2060")
    .replace(/(?<=^|[\s«“(])(\d+(?:[–-]\u2060\d+)?|\p{Script=Cyrillic}{1,2}) (?=\S)/gu, "$1\u00a0")
    .replace(/(?<=^|[\s«“(])(\p{L}{1,3})-(?=\p{L})/gu, "$1-\u2060")
    .replace(/(?<=[<>≤≥≈]) (?=\d)| (?=— )/g, "\u00a0");

// A long word in a narrow column may be divided between its syllables, before a consonant with a
// vowel after it and at least three letters from either end: «Документтери-ңизге». The marks are soft
// hyphens, so nothing is seen of them where the word fits.
export const divide = (text: string) =>
  text.replace(/\p{L}{12,}/gu, (word) =>
    word.replace(
      /(?<=\p{L}{3})(?<![scgpt](?=h)|g(?=[ln]))(?=[^аеёиоуыэюяәіөүұьъaeiouàâäéèêëìîïòôöùûüʻ][аеёиоуыэюяәіөүұaeiouàâäéèêëìîïòôöùûü]\p{L})/giu,
      "\u00ad",
    ),
  );

// «Практика — 70 минут»: a fact as what it says, its number and its label. «1-сабақтағы 3 сұхбат»
// counts the interviews: an ordinal is not the number of the fact.
export function factOf(fact: string) {
  const dash = fact.indexOf(" — ");
  const value = dash < 0 ? fact : fact.slice(dash + 3);
  return {
    value,
    number: value.match(/\d+(?![\d-])/)?.[0],
    label: dash < 0 ? undefined : fact.slice(0, dash),
  };
}

// «43 → ≤ 26 мин» → «43 → ≤ 26», «> 34 минут» → «> 34»: the first number of a text, with its sign
// and with the number it turns into.
export const measureOf = (text: string) =>
  /(?:[<>≤≥]\s)?\d+(?:\s?%)?(?:\s→\s(?:[<>≤≥]\s)?\d+(?:\s?%)?)?/.exec(text)?.[0];

// «Когда [ситуация], я хочу [действие]»: a part of the phrase for every gap. The words between two
// gaps lead to the second one; in a clause that opens with its gap («[база]дан [мақсат]қа дейін»,
// Kazakh and Uzbek) they belong to the first. A clause without a gap opens the next part.
export function gapsOf(template: string): string[] {
  const parts: string[] = [];
  let opening = "";
  for (const clause of template.split(", ")) {
    if (!clause.includes("[")) {
      opening += `${clause}, `;
      continue;
    }
    const cut = clause.startsWith("[")
      ? clause.replace(/(\][^[]*) (?=\[)/g, "$1\n")
      : clause.replace(/(\][^\s[]*) (?=[^[]*\[)/g, "$1\n");
    parts.push(...`${opening}${cut}`.split("\n"));
    opening = "";
  }
  return opening ? [template] : parts;
}

// «Неделя 11», «11-апта»: the tag of a step names a week of the course.
export const isWeek = (tag: string | undefined) =>
  /\d/.test(tag ?? "") && /недел|апта|week|hafta|semaine|settimana/i.test(tag ?? "");

// «15 мин»: the tag of a step says how long it takes, not where it happens.
export const isTime = (tag: string | undefined) => /^\d/.test(tag ?? "") && !isWeek(tag);

// The ribbons over a road. Neighbouring steps taken in the same place share one; minutes belong to
// a single step, so each of those keeps its own.
export function ribbons(items: readonly { tag?: string | undefined }[]) {
  const runs: { tag: string; from: number; count: number }[] = [];
  items.forEach(({ tag = "" }, from) => {
    const last = runs.at(-1);
    if (last && last.tag === tag && !isTime(tag)) last.count += 1;
    else runs.push({ tag, from, count: 1 });
  });
  return runs;
}

// A title that carries its own number («0 — подсказчик»): that number and the words after it, so
// the drawing shows the author's number in place of its own count.
export function ownNumber(title: string): { number: string | null; title: string } {
  const match = /^(\d+) [—–] (.+)$/u.exec(title);
  return match ? { number: match[1]!, title: match[2]! } : { number: null, title };
}

// «5 000 → 75 000» (5,000 → 75,000): what a count was and what it has become, each as it is written
// and as a number.
export function growthOf(value: string) {
  const sides = value.split(" → ").map((text) => ({
    text,
    count: /^\d{1,3}(?:[\s.,]\d{3})*$/.test(text) ? Number(text.replace(/\D/g, "")) : 0,
  }));
  const [from, to] = sides;
  return sides.length === 2 && from && to && from.count > 0 && to.count > from.count
    ? ([from, to] as const)
    : null;
}

// «Обезличивание — код, новизна» («Anonymisation : code, nouveauté»): a block of a scheme, who does
// its work and, for some blocks, what is special about it.
export function blockOf(item: string) {
  const [, title = item, who = "", mark] =
    /^(.+?)(?:\s—|\s?:)\s([^,]+)(?:,\s(.+))?$/u.exec(item) ?? [];
  return { title, who, mark };
}

// «Шаг, цитата, причина»: the fields of a record, each on its own line.
export const fieldsOf = (text: string) =>
  text.split(", ").map((field) => field.charAt(0).toLocaleUpperCase() + field.slice(1));

// «Разбираем решение…» in quotes: the words a screen shows, without the quotes around them.
export const unquoted = (text: string) => /^[«“„]\s?(.+?)\s?[»”]$/u.exec(text)?.[1] ?? text;

// «+ хорошо · ± частично. Вывод.» (or «+ хорошо, ± частично») → the marks with their words, and the
// conclusion after them. A legend written in another way stays one piece of text.
export function readLegend(legend: string): { marks: (readonly [string, string])[]; end: string } {
  const cut = legend.search(/(?<=\p{L})\.\s/u);
  const first = cut < 0 ? legend : legend.slice(0, cut);
  const parts = first.split(/ · |, (?=[+±−?]\s)/);
  const marks = parts.flatMap((part) => {
    const [, mark, text] = /^([+±−?])\s+(.+?)\.?$/.exec(part) ?? [];
    return mark && text ? [[mark, text] as const] : [];
  });
  return marks.length === parts.length
    ? { marks, end: cut < 0 ? "" : legend.slice(cut + 1).trim() }
    : { marks: [], end: legend };
}

// A block may hold the same marks twice, as a matrix and as a table. One drawing is enough: the
// matrix with the table's full names.
export function matrixOf({
  figure,
  table,
}: TheoryBlock): Extract<Figure, { kind: "matrix" }> | null {
  if (figure?.kind !== "matrix" || table?.rows.length !== figure.rows.length) return null;
  const same = figure.rows.every((row, i) => row.cells.join() === table.rows[i]?.slice(1).join());
  return same
    ? {
        ...figure,
        rows: figure.rows.map((row, i) => ({ ...row, name: table.rows[i]?.[0] ?? row.name })),
      }
    : null;
}
