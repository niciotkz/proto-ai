import type { Module } from "../types";
import { m2Deck } from "./m2-deck";
import { lesson1 } from "./m2-l1";
import { lesson2 } from "./m2-l2";
import { lesson3 } from "./m2-l3";
import { lesson4 } from "./m2-l4";
import { lesson5 } from "./m2-l5";
import { lesson6 } from "./m2-l6";
import { lesson7 } from "./m2-l7";
import { lesson8 } from "./m2-l8";
import { lesson9 } from "./m2-l9";

// Module 2 en français : leçons, page du module et présentation.
export const m2: Module = {
  id: "m2",
  deck: m2Deck,
  code: "M2",
  title: "Culture de l’IA et des agents IA, déploiement et présentation",
  subtitle: "9 phases : des LLM à un prototype testé, publié et soutenu",
  hours: 18,
  result:
    "PASSPORT.md, AGENTS.md et le journal, un MVP fonctionnel, un rapport de vérification, un prototype publié et le dossier final",
  intro: [
    "Ici, le problème du M1 devient un prototype fonctionnel. Pas besoin de savoir programmer : un agent de codage écrit le code, tandis que vous fixez les tâches, vérifiez le résultat et en répondez. D’où l’ordre : comment fonctionne l’IA, quels sont ses risques, comment travailler avec un agent, puis comment construire, tester et présenter un prototype. Le module rapporte 75 des 100 points du cours : le journal de travail avec l’agent, le MVP, le rapport de vérification, le prototype final et la soutenance.",
    "Le cas fil rouge reste le même : un agent IA analyse les solutions des élèves, et maintenant nous le construisons. Les chiffres et les prix du cas sont donnés à titre d’illustration. À chaque phase, vous faites de même pour votre propre projet.",
  ],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9],
};
