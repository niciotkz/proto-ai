import type { LandingStrings } from "../landing";

export const landing: LandingStrings = {
  eyebrow: "Proto AI · apprendre par projet avec l’IA",
  heroStruck: "de la théorie à la pratique",
  heroTitle: ["D’un problème professionnel à un ", "prototype", " innovant"],
  notebook: {
    examples: "Exemples de solutions commentées",
    work: "Travail en classe",
    agent: "Agent IA du professeur",
    reading: "Lecture du raisonnement…",
    done: "Analyse prête",
    error: "Erreur",
    cause: "Cause",
    next: "Étape suivante",
    draft: "Un brouillon pour le professeur : c’est une personne qui décide.",
    caption:
      "C’est le cas fil rouge du cours, montré ici à titre d’illustration. Dans les leçons, vous construisez un tel agent pas à pas, puis le vôtre, pour votre métier.",
    cases: [
      {
        grade: "7e année",
        topic: "équation",
        task: "Résoudre l’équation :",
        error: "Étape 2 : −7 a été passé à droite sans changer de signe. Il faut 9 + 7.",
        cause:
          "L’élève a déplacé 5x en changeant le signe, mais pas le nombre. Pour lui, déplacer un terme est une astuce, et non une même opération faite des deux côtés de l’équation.",
        next: "Résoudre 2x − 5 = 7 en écrivant l’opération des deux côtés : +5 à gauche et à droite. Puis résoudre la même équation en déplaçant les termes.",
      },
      {
        grade: "8e année",
        topic: "racines",
        task: "Résoudre l’équation :",
        error: "Étape 1 : seule la racine positive a été prise. x − 1 = −3 a été perdu, et avec lui x = −2.",
        cause:
          "L’élève confond √9 = 3 avec la question « quels nombres au carré donnent 9 ». Il attend donc une seule réponse là où il y en a deux.",
        next: "Remplacer x par −2 dans l’équation de départ et vérifier qu’elle est juste. Puis résoudre (x + 2)² = 25 et vérifier les deux racines.",
      },
      {
        grade: "9e année",
        topic: "suite arithmétique",
        task: "Trouver le cinquième terme :",
        error: "Étape 2 : 5 pas ont été comptés au lieu de 4. Il faut 2 + 4 · 3 = 14.",
        cause:
          "Le rang du terme a été pris pour le nombre de pas. Du premier terme au cinquième, il n’y a que 4 pas : le premier est déjà en place.",
        next: "Écrire les cinq premiers termes à la suite et compter les pas entre eux. Puis trouver le dixième terme sans les écrire et le vérifier avec la formule.",
      },
    ],
  },
  proof: {
    given: "Données :",
    givenText: "Un problème réel de votre métier",
    find: "Trouver :",
    findText: "Votre propre prototype qui le résout et présente une nouveauté",
    solution: "Solution :",
    answer: "Réponse :",
    answerText: "Le prototype est la base d’un produit",
    hours: (n) => `${n} h`,
  },
  ctaHand: "À vous de jouer",
  skip: "Aller au contenu",
  motion: { pause: "Mettre la démo en pause", play: "Reprendre la démo" },
  primary: "Commencer à apprendre",
  primaryAuthed: "Vers mon espace",
  secondary: "Voir le programme",
  demo: "Essayer la démo",
  stats: {
    modules: "modules",
    lessons: "leçons",
    hours: "heures académiques",
    terms: "termes dans le glossaire",
  },
  methodEyebrow: "La méthode inverse",
  methodTitle: "Non pas de la théorie à la pratique, mais d’un problème réel à un prototype",
  methodText: "Chaque module se termine par un livrable qui devient une partie de votre produit.",
  heroLead:
    "Proto AI apprend aux étudiants à trouver un problème réel dans leur métier et à le résoudre avec l’aide de l’IA : en un seul cours, ils vont jusqu’à un prototype testé auprès de personnes. Dans le cours suivant, Proto AI Engineering, ils apprennent l’ingénierie de l’IA et mènent ce prototype jusqu’à la production.",
  heroNext: "puis jusqu’à la production dans Proto AI Engineering",
  methodTag: "Étape I · le cours Proto AI",
  programs: {
    nav: "Cours",
    eyebrow: "Deux cours",
    title: "D’abord un prototype, puis la production",
    lead: "Tout le monde commence de la même façon : un problème réel de son métier et un prototype qui le résout. Dans le second cours, ce même prototype devient un produit : l’étudiant apprend l’ingénierie de l’IA et l’applique à son prototype.",
    items: [
      {
        tag: "Étape I · tout domaine",
        name: "Le cours Proto AI",
        duration: "5 modules · 36 heures",
        title: "D’un problème professionnel à un prototype innovant",
        text: "L’étudiant trouve un problème dans son métier, construit un prototype avec un agent IA sans savoir coder, le teste auprès de personnes et le prépare pour une soutenance, un article ou une start-up.",
        points: [
          "L’agent écrit le code ; l’étudiant fixe les tâches et vérifie le résultat",
          "Expérimentation avec de vraies personnes et vérification de la nouveauté",
          "À l’arrivée : une soutenance, un article ou une start-up",
        ],
        result: "Un prototype à la nouveauté prouvée",
        cta: "Programme du cours",
      },
      {
        tag: "Étape II · après le cours Proto AI",
        name: "Proto AI Engineering",
        duration: "30 semaines · 10 crédits",
        title: "Ingénierie de l’IA : du prototype à la production",
        text: "L’étudiant devient ingénieur en IA en partant de zéro : Python, mathématiques, données, apprentissage automatique, réseaux de neurones et LLM, applications de LLM, évaluation de la qualité et production. Chaque leçon se termine par une étape pour son prototype, jusqu’à ce qu’il devienne un produit.",
        points: [
          "Chaque leçon est une étape pour votre prototype",
          "Le code Python s’exécute directement dans le navigateur",
          "L’examen est la soutenance d’une Production Readiness Review",
        ],
        result: "Un produit prêt pour la production",
        cta: "Cours d’ingénierie de l’IA",
      },
    ],
  },
  path: {
    nav: "Parcours",
    eyebrow: "Proto AI → Proto AI Engineering",
    title: "Un seul produit : du prototype à la production",
    lead: "Dans le cours Proto AI, l’étudiant trouve un problème dans son métier et construit un prototype testé auprès de personnes. Dans Proto AI Engineering, il apprend l’ingénierie de l’IA en partant de zéro — de Python et des mathématiques jusqu’aux LLM et à la production — et chaque leçon ajoute une nouvelle couche au prototype. À la fin du cours, c’est un produit prêt pour la production.",
    principles: [
      "Un seul produit au lieu d’exercices épars",
      "Chaque leçon se termine par une étape pour votre produit",
      "L’examen est la soutenance d’une Production Readiness Review",
    ],
    stages: [
      {
        mark: "Étape I",
        span: "Proto AI · 36 heures",
        title: "D’un problème professionnel à un prototype innovant",
        text: "L’étudiant trouve un problème dans son métier, construit un prototype avec un agent IA et le teste auprès de personnes.",
        result: "Un prototype testé auprès de personnes",
        link: "Le cours Proto AI",
      },
      {
        mark: "Étape II",
        span: "Proto AI Engineering · 30 semaines",
        title: "Ingénierie de l’IA : du prototype à la production",
        text: "Deux semestres et neuf modules : Python, mathématiques, données, apprentissage automatique, réseaux de neurones et LLM, applications de LLM, évaluation de la qualité et production. Chaque leçon se termine par une étape pour votre produit, et les points de ces étapes forment la liste de contrôle de la Production Readiness Review. Chaque semestre comporte deux contrôles intermédiaires et un examen.",
        result: "Un produit prêt pour la production et une soutenance de la PRR",
        link: "Le cours Proto AI Engineering",
      },
    ],
    layers: "Couches",
    artifact: "Dans le produit",
    steps: [
      {
        mark: "Proto AI",
        level: "Prototype",
        layers: [
          "Problème et nouveauté",
          "Agent IA et prototype",
          "Expérimentation",
          "Article",
          "Start-up",
        ],
        artifact: "Un passeport du problème et un prototype testé auprès de personnes",
      },
      {
        mark: "M1–2",
        level: "Code",
        layers: ["Python à partir de zéro", "Tests et classes", "Projet et Git"],
        artifact: "Le prototype devient un projet : un paquet, des tests, des dépendances et Git",
      },
      {
        mark: "M3–4",
        level: "Données",
        layers: ["Mathématiques pour l’IA", "SQL et bases de données", "Analyse de données"],
        artifact: "Les données du produit dans une base, l’indicateur de l’expérimentation et les statistiques",
      },
      {
        mark: "M5–6",
        level: "Modèles",
        layers: ["Apprentissage automatique", "Réseaux de neurones", "LLM"],
        artifact: "Un modèle vérifié honnêtement et le prix des appels au LLM",
      },
      {
        mark: "M7–8",
        level: "Qualité",
        layers: ["API et prompts", "RAG et agents", "Évaluations et juges"],
        artifact: "Un client de modèle fiable, un RAG et un agent, un jeu de référence et un juge",
      },
      {
        mark: "M9",
        level: "Production",
        layers: ["Service et déploiement", "Données et sécurité", "Lancement"],
        artifact: "Un service avec un SLO et un monitoring, une carte des données, une revue de préparation",
      },
    ],
    note: "Pas de prototype à vous ? Dans Proto AI Engineering, vous pouvez prendre le cas fil rouge du cours, l’agent IA du professeur de mathématiques. Le code Python des leçons s’exécute directement dans le navigateur.",
  },
  featuresEyebrow: "Plateforme",
  featuresTitle: "Tout ce dont le cours a besoin, au même endroit",
  features: {
    tracks: [
      "Quatre parcours",
      "Recherche, start-up, enseignants et cours complet : chacun a son itinéraire et son certificat.",
    ],
    assignments: [
      "Devoirs évalués",
      "Remise des travaux, liste de contrôle de la leçon, points selon le barème du cours et historique des révisions.",
    ],
    qr: [
      "Présence par QR code",
      "Le code à l’écran change toutes les 20 secondes : on ne peut pointer que depuis la salle.",
    ],
    progress: [
      "Progression et motivation",
      "Expérience, niveaux, séries de jours, réussites et classement du groupe.",
    ],
    simulator: [
      "Simulateur de LLM",
      "Un chat et le modèle « sous le capot » : tokens, fenêtre, probabilités et température.",
    ],
    faculty: [
      "Espace enseignant",
      "L’emploi du temps, le carnet de notes, l’analyse du groupe et les étudiants en difficulté.",
    ],
  },
  qrEyebrow: "Présence",
  qrTitle: "Pointage en 3 secondes, sans feuille d’appel",
  qrSteps: [
    [
      "L’enseignant ouvre la séance",
      "Un QR code apparaît sur le projecteur et se renouvelle toutes les 20 secondes.",
    ],
    [
      "L’étudiant vise avec l’appareil photo de son téléphone",
      "Le lien s’ouvre tout seul, et un seul geste enregistre la présence.",
    ],
    [
      "La feuille de présence se remplit seule",
      "Les retards, les absences et les tentatives de pointer depuis le téléphone d’un autre se voient tout de suite.",
    ],
  ],
  qrDemoChecked: "Présent",
  tracksEyebrow: "Parcours",
  tracksTitle: "Choisissez votre itinéraire",
  rolesEyebrow: "Pour qui",
  rolesTitle: "Une plateforme, trois rôles",
  roles: {
    student: [
      "Étudiants",
      "Un chemin clair de leçon en leçon, des devoirs, des retours, le classement et un certificat.",
    ],
    faculty: [
      "Enseignants",
      "Suivre le cours comme apprenant et animer ses propres groupes : séances, évaluation, analyses.",
    ],
    admin: [
      "Administrateurs",
      "Utilisateurs, rôles, codes d’inscription, statistiques et journal d’activité.",
    ],
  },
  ctaTitle: "Commencez par un problème qui fait mal dans votre métier",
  ctaText:
    "La première leçon dure deux heures académiques. Le résultat : un Passeport du problème sur lequel construire.",
  footer: "Le cours « Projet avec un agent IA » · 5 modules · 36 heures · 7 langues",
};
