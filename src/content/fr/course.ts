// Les éléments communs du cours en français : parcours, règles de sécurité et barème.
import type { GradingRow, Track } from "../types";

export const frTracks: readonly Track[] = [
  {
    id: "full",
    title: "Cours complet",
    short: "Les 5 modules",
    audience:
      "Pour ceux qui veulent aller jusqu’au bout : d’un problème à un article et à une start-up",
    description:
      "Les 18 leçons : le problème, un prototype avec un agent IA, l’expérimentation, un article de recherche et la commercialisation.",
    moduleIds: ["m1", "m2", "m3", "m4", "m5"],
    focus: {},
  },
  {
    id: "science",
    title: "Parcours recherche",
    short: "Prototype → expérimentation → article",
    audience:
      "Pour les étudiants de master et de doctorat, et pour tous ceux qui préparent une publication",
    description:
      "Modules 1 à 4 : un prototype avec un agent IA, une expérimentation honnête et le manuscrit d’un article de recherche fondé sur ses résultats.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {},
  },
  {
    id: "startup",
    title: "Parcours start-up",
    short: "Prototype → marché → pitch",
    audience: "Pour ceux qui veulent transformer un prototype en produit",
    description:
      "Modules 1 à 3 et 5 : un prototype, l’expérimentation, un modèle économique, l’économie unitaire, un pitch et un plan de lancement.",
    moduleIds: ["m1", "m2", "m3", "m5"],
    focus: {},
  },
  {
    id: "faculty",
    title: "Parcours enseignants",
    short: "Pour les enseignants",
    audience: "Pour les enseignants et le personnel de l’université",
    description:
      "Modules 1 à 4 à travers les tâches de l’enseignement : un problème issu du processus pédagogique, un prototype pour votre propre cours, une expérimentation avec des étudiants et une publication.",
    moduleIds: ["m1", "m2", "m3", "m4"],
    focus: {
      m1: "Cherchez un problème dans votre propre enseignement : correction des travaux, retours aux étudiants, préparation des supports.",
      m2: "Construisez le prototype pour votre propre cours ou département. Les données des étudiants ne peuvent être qu’anonymisées.",
      m3: "Menez l’expérimentation avec vos propres étudiants ou collègues, avec leur consentement, et comparez avec la situation antérieure.",
      m4: "Publiez le résultat sous forme d’étude pédagogique : procédure, échantillon, éthique.",
    },
  },
];

export const frSafetyRules = [
  "Uniquement des données anonymisées ou synthétiques — dans l’application comme dans le chat avec l’agent.",
  "Les clés, mots de passe et chaînes de connexion ne vivent que dans les variables d’environnement.",
  "L’agent n’a accès qu’au dépôt dont il a besoin (moindre privilège).",
  "Un résultat de l’IA reste « non vérifié » tant que vous ne l’avez pas contrôlé.",
  "Les actions irréversibles, uniquement avec la confirmation d’un humain.",
  "Tenez un journal de votre travail avec l’agent et déclarez honnêtement votre usage de l’IA.",
];

export const frGrading: readonly GradingRow[] = [
  ["Passeport du problème, analogues, hypothèse", 10, "Leçon 3"],
  ["Contexte du projet et journal de travail avec l’agent", 10, "Leçon 8"],
  ["MVP et soutenance intermédiaire", 15, "Leçon 9"],
  ["Rapport de vérification et de tests", 15, "Leçon 10"],
  ["Prototype final", 25, "Leçon 11"],
  ["Soutenance et compréhension de l’architecture", 10, "Leçon 12"],
  ["Expérimentation et preuve de nouveauté", 15, "Leçon 14"],
];
