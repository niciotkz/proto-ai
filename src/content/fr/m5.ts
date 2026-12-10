import type { Module } from "../types";
import { m5Deck } from "./m5-deck";
import { lesson1 } from "./m5-l1";
import { lesson2 } from "./m5-l2";
import { lesson3 } from "./m5-l3";

// Module 5 en français : leçons, page du module et présentation.
export const m5: Module = {
  id: "m5",
  code: "M5",
  title: "Création d’entreprise, lancement et accélération",
  subtitle:
    "Parcours start-up : marché, modèle, économie, pitch, commercialisation, lancement et plan sur 90 jours",
  hours: 6,
  result:
    "Lean Canvas, économie unitaire, pitch deck, évaluation selon les critères de commercialisation, passeport de lancement et plan sur 90 jours",
  deck: m5Deck,
  intro: [
    "C’est le parcours start-up : comment transformer un prototype vérifié en une activité pour laquelle les gens paient. Vous déterminerez qui est l’acheteur, combien on peut gagner, s’il existe une vraie demande, à qui appartiennent les droits et comment mettre tout cela en règle selon les règles du Kazakhstan.",
    "Le cas reste le même : l’agent qui analyse les solutions. Ses chiffres et ses prix sont donnés à titre d’illustration, alors que les vôtres doivent reposer sur des entretiens et sur les statistiques officielles. Tous les projets n’ont pas à devenir une entreprise, et une conclusion honnête « il n’y a pas de marché » a elle aussi de la valeur.",
  ],
  lessons: [lesson1, lesson2, lesson3],
};
