// Checks a written answer of a language lesson against the rules of its task (EngTextCheck in
// src/content/eng-lessons.ts). It runs in the browser and in the tests: no Python, no network.
// Phrases match without regard to case, spacing and the kind of apostrophe; `none` matches whole
// words only, so forbidding "big" does not forbid "bigger".
import type { EngTextCheck } from "@/content/eng-lessons";

export type TextFailure =
  | { kind: "all"; items: readonly string[] }
  | { kind: "any"; items: readonly string[] }
  | { kind: "none"; items: readonly string[] }
  | { kind: "starts"; items: readonly string[] }
  | { kind: "words"; count: number; min: number; max: number };

const normalize = (text: string) =>
  text.toLowerCase().replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const contains = (answer: string, phrase: string) => answer.includes(normalize(phrase));

// A word boundary only where the phrase starts or ends with a letter or digit: "!" is found
// anywhere, "big" is not found in "bigger".
const containsWord = (answer: string, phrase: string) => {
  const text = normalize(phrase);
  const before = /^[a-z0-9]/.test(text) ? "(^|[^a-z0-9])" : "";
  const after = /[a-z0-9]$/.test(text) ? "($|[^a-z0-9])" : "";
  return new RegExp(`${before}${escapeRegExp(text)}${after}`).test(answer);
};

/** Words of an English text: Markdown marks and list bullets are not words. */
export const countWords = (text: string) => text.match(/[A-Za-z0-9][\w'’.-]*/g)?.length ?? 0;

/** The rules the answer breaks, in the order of the rules; an empty list means it passes. */
export function checkText(answer: string, rules: readonly EngTextCheck[]): TextFailure[] {
  const text = normalize(answer);
  const failures: TextFailure[] = [];
  for (const rule of rules) {
    if ("all" in rule) {
      const missing = rule.all.filter((phrase) => !contains(text, phrase));
      if (missing.length > 0) failures.push({ kind: "all", items: missing });
    } else if ("any" in rule) {
      if (!rule.any.some((phrase) => contains(text, phrase))) {
        failures.push({ kind: "any", items: rule.any });
      }
    } else if ("none" in rule) {
      const found = rule.none.filter((phrase) => containsWord(text, phrase));
      if (found.length > 0) failures.push({ kind: "none", items: found });
    } else if ("starts" in rule) {
      const first = text.match(/[a-z0-9][\w'-]*/)?.[0] ?? "";
      if (!rule.starts.some((word) => normalize(word) === first)) {
        failures.push({ kind: "starts", items: rule.starts });
      }
    } else {
      const count = countWords(answer);
      const [min, max] = rule.words;
      if (count < min || count > max) failures.push({ kind: "words", count, min, max });
    }
  }
  return failures;
}
