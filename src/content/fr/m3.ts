import type { Module } from "../types";
import { m3Deck } from "./m3-deck";
import { lesson1 } from "./m3-l1";
import { lesson2 } from "./m3-l2";

// Module 3 en français : leçons, page du module et présentation.
export const m3: Module = {
  id: "m3",
  code: "M3",
  title: "Validation (expérimentation)",
  subtitle: "L’utilité auprès de vraies personnes et la vérification de la nouveauté",
  hours: 4,
  result: "Un rapport d’expérimentation avec la vérification de la déclaration de nouveauté",
  deck: m3Deck,
  intro: [
    "Les tests de la leçon 10 ont montré que le système fonctionne. Voici maintenant la question principale du cours : aide-t-il de vraies personnes dans des conditions réelles ? Vous testez l’hypothèse du M1 auprès de 10 à 20 participants et rendez compte honnêtement du résultat, quel qu’il soit. Le résultat est un rapport d’expérimentation : 15 points, semaine 14.",
    "Le cas fil rouge reste le même : l’agent qui analyse les solutions et l’hypothèse « de 43 à 26 minutes ». Tous les chiffres du cas sont donnés à titre d’illustration. Il montre aussi bien les réussites que les échecs, car les vraies données contiendront les deux.",
  ],
  lessons: [lesson1, lesson2],
};
