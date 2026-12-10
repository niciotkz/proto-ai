import type { Module } from "../types";
import { m4Deck } from "./m4-deck";
import { lesson1 } from "./m4-l1";

// Module 4 en français : leçons, page du module et présentation.
export const m4: Module = {
  id: "m4",
  code: "M4",
  title: "Recherche et publication",
  subtitle: "Parcours recherche : un article sur les résultats",
  hours: 2,
  result:
    "La structure du manuscrit, un protocole de recherche bibliographique, un plan de soumission",
  deck: m4Deck,
  intro: [
    "Un prototype qui fonctionne, ce n’est pas encore de la science. Dans cette leçon, vous concevez un article : quelle contribution il apporte, à quelle question il répond, par quelles méthodes le résultat a été obtenu et où le publier. Vous n’aurez pas à écrire à partir de rien : le Passeport du problème, le protocole et le rapport d’expérimentation sont déjà des brouillons de ses sections.",
    "Le cas reste le même : l’agent qui analyse les solutions. Ses chiffres sont donnés à titre d’illustration, et les sources des exemples sont fictives et désignées par des lettres : vous trouverez et ouvrirez vous-même la vraie littérature.",
  ],
  lessons: [lesson1],
};
