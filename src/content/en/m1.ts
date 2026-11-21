import { m1Deck } from "../m1-deck";
import type { Module } from "../types";
import { lesson1 } from "./m1-l1";
import { lesson2 } from "./m1-l2";
import { lesson3 } from "./m1-l3";

// Module 1 in English. Only its lessons are read in English (a switch on the lesson page);
// the module page and its presentation stay in the site language, so the deck is shared.
export const m1: Module = {
  id: "m1",
  deck: m1Deck,
  code: "M1",
  title: "Problem Discovery & Innovation",
  subtitle: "Problem → analogues → novelty → hypothesis",
  hours: 6,
  result: "Problem Passport: a proven problem, analogues, novelty and a hypothesis with numbers",
  intro: [
    "The module answers one question: is your project worth building? Three lessons, three steps: find a real problem, learn how people solve it now, and show with numbers how you differ. The result is a 1–2 page Problem Passport: 10 points, week 2. M2 (the agent) and M3 (testing on people) build on it.",
    "All the lessons use one example: an AI agent for a maths teacher that finds the error in a student’s reasoning, names its cause and picks the next step. Its numbers are illustrative: it shows a finished result, while you work on your own project.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
