import type { Module } from "../types";
import { m1Deck } from "./m1-deck";
import { lesson1 } from "./m1-l1";
import { lesson2 } from "./m1-l2";
import { lesson3 } from "./m1-l3";

// Le module 1 en français : leçons, page du module et présentation.
export const m1: Module = {
  id: "m1",
  deck: m1Deck,
  code: "M1",
  title: "Découverte du problème et innovation",
  subtitle: "Problème → analogues → nouveauté → hypothèse",
  hours: 6,
  result:
    "Passeport du problème, matrice des analogues, déclaration de nouveauté, hypothèse avec indicateurs",
  intro: [
    "Le module répond à une seule question : votre projet vaut-il la peine d’être construit ? En trois leçons, vous rassemblez des preuves — des conversations avec de vraies personnes jusqu’à une hypothèse chiffrée. Le résultat est un Passeport du problème de 1 à 2 pages : 10 points, à rendre en semaine 2. Tout le reste s’appuie dessus : dans M2, vous construisez un agent pour ce problème, et dans M3, vous testez cette hypothèse auprès de vraies personnes.",
    "Un même cas fil rouge traverse toutes les leçons : un agent IA pour un professeur de mathématiques qui ne se contente pas de générer des exercices, mais trouve les erreurs dans le raisonnement d’un élève, nomme la cause de l’incompréhension et choisit la prochaine étape d’apprentissage. Les chiffres et les notes du cas sont illustratifs. Il montre à quoi ressemble un résultat abouti, pendant que vous travaillez sur votre propre projet.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
