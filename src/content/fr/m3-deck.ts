import type { DeckSlide } from "../types";

const PLAN = "Leçon 13";
const ANALYSIS = "Leçon 14";

export const m3Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Début",
    eyebrow: "M3 · Résumé du module",
    title: "Le prototype aide-t-il de vraies personnes ?",
    lead: "Les tests ont montré que le système fonctionne. L’expérimentation répond à la question principale du cours : est-il utile aux gens ? Deux leçons, 15 points et le même cas : 12 professeurs et l’hypothèse « de 43 à 26 minutes ».",
    route: [
      {
        label: PLAN,
        title: "Plan d’expérimentation",
        text: "Comment organiser une expérience digne de confiance ?",
      },
      {
        label: ANALYSIS,
        title: "Analyse honnête",
        text: "Qu’ont réellement montré les données ?",
      },
      {
        label: "Résultat",
        title: "15 points",
        text: "Le rapport d’expérimentation et la vérification de la nouveauté",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Leçon 13 · Théorie",
    title: "Le protocole s’écrit avant les données, pas après",
    hook: {
      value: "1924",
      text: "début des expériences de l’usine Hawthorne : la productivité augmentait après presque chaque changement, car les ouvriers savaient qu’on les observait",
      source: "Western Electric, États-Unis, 1924–1932",
    },
    ideas: [
      {
        term: "Expérimentation ≠ tests",
        text: "Les tests vérifient que le système fonctionne. L’expérimentation vérifie qu’il aide les gens.",
      },
      {
        term: "Plan et contrebalancement",
        text: "Pour 10 à 20 personnes : avant/après, la moitié commençant avec le prototype. Ainsi, l’effet d’apprentissage ne favorise pas une seule façon de faire.",
      },
      {
        term: "Protocole et essai à blanc",
        text: "L’hypothèse, les participants, les tâches, les indicateurs et le consentement sont figés avec une date avant le premier participant, après une répétition avec une personne.",
      },
    ],
    next: "En pratique, vous rédigerez votre protocole d’expérimentation et le testerez par un essai à blanc.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l1",
    nav: PLAN,
    eyebrow: "Leçon 13 · Pratique et exemple",
    title: "Rédigez le protocole et testez-le sur une personne",
    result: "Un protocole d’expérimentation, un formulaire de consentement et les notes de l’essai à blanc",
    steps: [
      {
        title: "Reprendre l’hypothèse",
        text: "Mot pour mot depuis le Passeport du problème, puis choisir un plan.",
      },
      {
        title: "Préparer participants et tâches",
        text: "Critères de sélection, lots équivalents, quoi mesurer et avec quoi.",
      },
      {
        title: "Consentement et essai à blanc",
        text: "Un formulaire en 5 points, une répétition avec 1 personne, un gel daté.",
      },
    ],
    example: {
      text: "Dans le cas, l’essai à blanc a montré que le professeur ne savait pas s’il fallait écrire la cause de l’erreur, et qu’il a oublié d’arrêter le chronomètre. Un exemple a été ajouté à la consigne, et une deuxième personne note désormais le temps.",
      wrong: "« L’assistant vous a plu ? »",
      right: "« Où n’avez-vous pas fait confiance au tableau, et qu’avez-vous revérifié ? »",
    },
    next: "Leçon 14 : menez l’expérimentation et lisez les données honnêtement.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Leçon 14 · Théorie",
    title: "Le verdict vient d’une règle, pas d’un espoir",
    hook: {
      value: "2018",
      text: "le professeur Brian Wansink a quitté Cornell : son laboratoire essayait analyse après analyse jusqu’à obtenir un résultat « intéressant », et ses articles ont été rétractés les uns après les autres",
      source: "Université Cornell, États-Unis",
    },
    ideas: [
      {
        term: "La moyenne avec l’étendue",
        text: "43 → 28 minutes, étendue 24–38, 11 sur 12 plus rapides. Une moyenne seule cache les échecs.",
      },
      {
        term: "Le verdict selon le critère",
        text: "Objectif 26, seuil 34, résultat 28 : effet partiel. Les indicateurs garde-fous se vérifient au même titre que le principal.",
      },
      {
        term: "Une conclusion à la mesure des données",
        text: "« Une tendance a été observée (n = 12) », et non « prouvé ». Les limites sont nommées honnêtement.",
      },
    ],
    next: "En pratique, vous transformerez vos données en rapport d’expérimentation.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m3-l2",
    nav: ANALYSIS,
    eyebrow: "Leçon 14 · Pratique et exemple",
    title: "Transformez les données en rapport honnête",
    result: "Un tableau avec les calculs, un verdict, les thèmes des entretiens et un rapport de 2 à 4 pages",
    steps: [
      {
        title: "Tableau et calculs",
        text: "Tous les participants sous code, moyenne, étendue, variation en %.",
      },
      {
        title: "Verdict et entretiens",
        text: "Comparaison avec le critère d’échec, thèmes et cas d’échec.",
      },
      {
        title: "Nouveauté et rapport",
        text: "La déclaration partie par partie, une conclusion prudente, les limites.",
      },
    ],
    example: {
      text: "Dans le cas, P5 a travaillé plus lentement avec l’assistant et ne s’est pas fié au tableau. Il a été gardé dans les données : c’est justement son cas qui explique pourquoi les 26 minutes n’ont pas été atteintes.",
      wrong: "« Il est prouvé que l’assistant accélère le travail de 35 % »",
      right: "« On a observé une tendance à une baisse du temps de 35 % (n = 12) »",
    },
    next: "Reportez les chiffres clés dans la diapositive « Preuves » pour la soutenance.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Résultat",
    eyebrow: "Résultat du module",
    title: "L’utilité vérifiée auprès des gens : le cours totalise 100 points",
    lead: "Le rapport d’expérimentation rapporte les 15 derniers points. Il s’appuie sur le protocole de la leçon 13 et l’analyse de la leçon 14, et ses chiffres vont dans la diapositive « Preuves » et dans l’article du M4.",
    parts: [
      {
        title: "Problème et hypothèse",
        points: 10,
        text: "M1 : Passeport du problème, analogues, hypothèse",
      },
      {
        title: "Prototype et soutenance",
        points: 75,
        text: "M2 : journal, MVP, vérification, prototype, soutenance",
      },
      {
        title: "Expérimentation et nouveauté",
        points: 15,
        text: "M3 : protocole, analyse honnête, rapport",
      },
    ],
    next: "Au M4, vous transformerez les résultats en publication scientifique.",
    robot: "trophy",
  },
];
