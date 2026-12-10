import type { Syllabus } from "../types";

// Version française de src/content/syllabus.ts : le document de programme dans la formulation de
// l’autrice ou de l’auteur. Les semaines, les heures et les points restent ceux du texte russe
// (src/test/syllabus.test.ts les vérifie).
export const frSyllabus: Syllabus = {
  eyebrow: "Syllabus",
  title: "Développement d’agents IA",
  subtitle: "D’un problème professionnel à un prototype innovant",
  note: "Le syllabus décrit le tronc du cours : les modules 1 à 4, soit 72 heures académiques. Le parcours recherche, le parcours start-up et le module de lancement (modules 5 à 7) sont décrits avec leurs critères sur les pages des modules ; avec eux, le programme atteint 98 heures. Les leçons d’approfondissement de chaque module ne sont pas comptées dans les heures : elles figurent sur la page du programme du cours et dans la section « Pour aller plus loin » de chaque module.",
  highlights: [
    { value: "16", label: "semaines" },
    { value: "72", label: "heures académiques" },
    { value: "24 + 48 h", label: "en présentiel et en travail autonome" },
    { value: "60 / 100", label: "points pour valider" },
  ],
  general: {
    title: "1. Informations générales",
    head: ["Paramètre", "Description"],
    rows: [
      [
        "Intitulé du programme",
        "Développement d’agents IA : d’un problème professionnel à un prototype innovant",
      ],
      [
        "Format",
        "Un cours de projet orienté vers la pratique : cours appliqués, ateliers, consultations, soutenance",
      ],
      [
        "Volume (recommandé)",
        "16 semaines, 72 heures académiques : 24 h en présentiel (séances pratiques), 48 h de travail de projet et de travail autonome",
      ],
      [
        "Public",
        "Étudiants de toutes les filières (éducation, économie et finance, droit, agriculture, ingénierie et autres)",
      ],
      [
        "Prérequis",
        "Une culture numérique de base. Aucune expérience de la programmation n’est nécessaire : c’est l’agent IA qui écrit le code, et l’étudiant est responsable de la formulation de la tâche, de la vérification du résultat et de la compréhension de la solution",
      ],
      [
        "Outil principal",
        "Codex (un agent IA pour le développement logiciel). L’outil est secondaire : le résultat du programme, c’est le prototype propre à chaque étudiant",
      ],
      [
        "Principe du programme",
        "Un étudiant — un problème professionnel — un agent IA — un prototype qui fonctionne",
      ],
      [
        "Résultat final",
        "Un prototype qui fonctionne, avec une nouveauté justifiée, un rapport de tests, une démonstration publique et une entrée de portfolio",
      ],
    ],
  },
  goal: {
    title: "2. But et objectifs",
    goalLabel: "But",
    goal: "apprendre aux étudiants à créer des solutions innovantes dans leur domaine professionnel à l’aide d’un agent IA. Le programme ne se limite pas à une formation à Codex : l’outil est un moyen de développement, et le résultat principal est le prototype propre à l’étudiant, qui résout un vrai problème professionnel et présente une nouveauté.",
    tasksLabel: "Objectifs",
    tasks: [
      "faire comprendre ce que les agents IA savent faire et ne savent pas faire ;",
      "apprendre à repérer et à formuler des problèmes professionnels que l’IA peut aider à résoudre ;",
      "maîtriser tout le cycle de développement avec un agent : formuler la tâche, donner le contexte, déléguer, vérifier, corriger ;",
      "apprendre à créer des applications, des algorithmes et des outils qui fonctionnent ;",
      "installer une culture de la vérification : contrôle du code, des faits, de la logique, de la sécurité et de la qualité ;",
      "apprendre à justifier la nouveauté, à comparer son travail avec les analogues et à tester une hypothèse sur des cas ;",
      "apprendre à publier un prototype et à le présenter de façon convaincante.",
    ],
  },
  concept: {
    title: "3. Concept du programme",
    stages: [
      {
        name: "Problème professionnel",
        text: "L’étudiant repère dans son domaine un problème précis que l’IA peut aider à résoudre",
      },
      {
        name: "Maîtrise de l’agent IA",
        text: "Il apprend à formuler des tâches pour Codex, à travailler avec le contexte du projet, à déléguer le développement, à vérifier le code et à corriger les erreurs",
      },
      {
        name: "Une solution avec de la nouveauté",
        text: "Il crée non pas un site ou un chatbot standard, mais un prototype avec un scénario, une logique ou une manière nouvelle de résoudre la tâche",
      },
      {
        name: "Vérification et expérimentation",
        text: "Il teste le prototype sur des cas réels ou pédagogiques, le compare avec l’approche existante et confirme son utilité",
      },
    ],
  },
  competencies: {
    title: "4. Compétences et acquis d’apprentissage",
    head: ["Compétence", "À l’issue du cours, l’étudiant sait"],
    rows: [
      [
        "Problem Discovery",
        "repérer des problèmes professionnels, interroger les personnes qui les rencontrent et analyser les solutions existantes",
      ],
      [
        "AI and AI Agent Literacy",
        "expliquer ce qu’un agent IA fait bien et où il se trompe ; évaluer les risques (hallucinations, vulnérabilités, fuites de données)",
      ],
      [
        "Agentic Development",
        "formuler des tâches pour Codex, définir le contexte du projet, découper le travail en étapes et les déléguer à l’agent",
      ],
      [
        "Prototype Engineering",
        "créer des applications, des algorithmes et des outils qui fonctionnent, à l’aide de l’agent",
      ],
      [
        "Verification & Testing",
        "vérifier le code, les faits, la logique, la sécurité et la qualité du résultat ; écrire des tests et consigner les défauts",
      ],
      [
        "Innovation & Validation",
        "justifier la nouveauté, comparer avec les analogues, formuler et tester une hypothèse",
      ],
      [
        "Deployment & Presentation",
        "publier le prototype et montrer son fonctionnement au public cible",
      ],
    ],
  },
  plan: {
    title: "5. Calendrier du cours",
    note: "Chaque semaine se termine par un livrable obligatoire, consigné dans le dépôt du projet et dans le journal de travail avec l’agent.",
    head: ["Sem.", "Thème et contenu", "Compétence", "Livrable"],
    blocks: [
      {
        title: "Bloc 1. Problème professionnel",
        weeks: [
          {
            week: 1,
            topic:
              "Introduction. Trouver un problème : entretiens avec des professionnels, analyse des processus de travail, critères de « bon candidat pour l’IA »",
            competency: "Problem Discovery",
            artifact:
              "Des idées de problèmes (3 à 5) et un passeport du problème : qui en souffre, quelle est la perte, comment la mesurer",
          },
          {
            week: 2,
            topic:
              "Analyse des solutions existantes. Une carte des analogues, la recherche d’une « zone blanche ». Formulation d’une hypothèse",
            competency: "Problem Discovery",
            artifact:
              "Une revue de 5 analogues ou plus ; une déclaration de nouveauté et un journal de recherche ; une hypothèse de solution ; le choix du problème",
          },
        ],
      },
      {
        title: "Bloc 2. Maîtrise de l’agent IA",
        weeks: [
          {
            week: 3,
            topic:
              "L’IA et les agents IA : possibilités, limites et risques. Le poste de travail (Codex, GitHub, Vercel) et un premier prototype pour votre propre problème",
            competency: "AI and AI Agent Literacy",
            artifact: "Un prototype publié et un passeport du projet avec une carte des risques",
          },
          {
            week: 4,
            topic:
              "Prise en main de Codex : l’environnement, les droits d’accès, le travail sûr avec les fichiers et les données",
            competency: "Agentic Development",
            artifact: "Un environnement de travail configuré ; le premier lancement de l’agent",
          },
          {
            week: 5,
            topic:
              "Formuler des tâches : la structure d’une consigne, les critères d’acceptation, le contexte du projet (AGENTS.md, une description de l’architecture)",
            competency: "Agentic Development",
            artifact:
              "Un fichier de contexte du projet ; 3 tâches pour l’agent avec des critères d’acceptation",
          },
          {
            week: 6,
            topic:
              "Déléguer des étapes : planification, découpage du travail en tâches, itérations, retour en arrière. Un journal du dialogue avec l’agent",
            competency: "Agentic Development",
            artifact: "Un plan de développement ; un journal des prompts et des décisions",
          },
        ],
      },
      {
        title: "Bloc 3. Une solution avec de la nouveauté",
        weeks: [
          {
            week: 7,
            topic:
              "Concevoir le mécanisme de la solution : où se trouve la nouveauté, dans un algorithme, une combinaison de méthodes, un scénario, une adaptation",
            competency: "Innovation & Validation",
            artifact:
              "Le concept de la solution : un mécanisme qui réalise la déclaration de nouveauté",
          },
          {
            week: 8,
            topic:
              "Architecture du prototype. Les données : sources, qualité, confidentialité. Choisir la pile technique avec l’agent",
            competency: "Prototype Engineering",
            artifact: "Un schéma d’architecture ; un jeu de données ou une base de connaissances",
          },
          {
            week: 9,
            topic: "Développement du MVP : la logique centrale de la solution",
            competency: "Prototype Engineering",
            artifact: "Un MVP dont le scénario principal fonctionne",
          },
          {
            week: 10,
            topic:
              "Vérifier le code de l’agent : lecture, revue, tests, débogage. L’étudiant explique chaque module",
            competency: "Verification & Testing",
            artifact: "Une suite de tests ; un rapport de revue de code",
          },
          {
            week: 11,
            topic:
              "Développement du prototype : interface, gestion des erreurs, explicabilité du résultat. Soutenance intermédiaire du MVP",
            competency: "Prototype Engineering",
            artifact: "Le prototype v1 ; la soutenance intermédiaire",
          },
        ],
      },
      {
        title: "Bloc 4. Vérification et expérimentation",
        weeks: [
          {
            week: 12,
            topic:
              "Vérifier les faits, la logique et la sécurité : tests des erreurs, des cas limites, des hallucinations, des vulnérabilités",
            competency: "Verification & Testing",
            artifact: "Un rapport de vérification et une liste des défauts corrigés",
          },
          {
            week: 13,
            topic:
              "Conception de l’expérimentation : cas réels ou pédagogiques, indicateurs, approche de référence pour la comparaison",
            competency: "Innovation & Validation",
            artifact: "Un protocole d’expérimentation",
          },
          {
            week: 14,
            topic:
              "Conduite de l’expérimentation et analyse des résultats. Comparaison avec l’approche existante",
            competency: "Innovation & Validation",
            artifact: "Résultats de la comparaison ; l’hypothèse confirmée ou réfutée",
          },
        ],
      },
      {
        title: "Conclusion",
        weeks: [
          {
            week: 15,
            topic:
              "Publication du prototype, documentation, préparation de la démonstration et du pitch",
            competency: "Deployment & Presentation",
            artifact:
              "Un prototype publié ; un guide de l’utilisateur ; un scénario de démonstration",
          },
          {
            week: 16,
            topic: "Soutenance finale et démonstration. Retour réflexif, portfolio",
            competency: "Deployment & Presentation",
            artifact: "La soutenance ; le dossier final des documents",
          },
        ],
      },
    ],
  },
  examples: {
    title: "6. Exemples de prototypes par domaine",
    note: "Il est important que des étudiants de domaines différents ne réalisent pas les mêmes projets en changeant seulement le nom. La nouveauté est inscrite dans le mécanisme même de la solution.",
    head: ["Domaine", "Prototype", "Nouveauté"],
    rows: [
      [
        "Éducation",
        "Un agent IA qui ne se contente pas de générer des exercices, mais trouve les erreurs dans le raisonnement d’un élève, identifie la cause de l’incompréhension et choisit l’étape d’apprentissage suivante",
        "L’adaptation au type d’erreur et à la dynamique de la réflexion",
      ],
      [
        "Économie et finance",
        "Un agent qui analyse le modèle financier d’une petite entreprise, trouve les causes des trous de trésorerie et teste plusieurs scénarios de développement",
        "Expliquer les causes et comparer des décisions alternatives, pas seulement prévoir",
      ],
      [
        "Droit",
        "Un agent qui confronte une situation aux textes réglementaires fournis, trouve des contradictions et indique quels faits manquent pour une analyse juridique",
        "Une chaîne de raisonnement vérifiable, avec des références aux sources",
      ],
      [
        "Agriculture",
        "Un agent qui, à partir des données météo, des caractéristiques du sol et des conditions de l’exploitation, compare des options d’irrigation et explique le compromis entre consommation d’eau et rendement",
        "Des scénarios personnalisés avec un choix justifié",
      ],
      [
        "Ingénierie et domaines techniques",
        "Un agent qui analyse les relevés des capteurs d’un équipement pédagogique, trouve des anomalies et propose une séquence de vérifications de diagnostic",
        "Passer de la détection d’une anomalie à un diagnostic explicable",
      ],
    ],
  },
  project: {
    title: "7. Exigences pour le projet final",
    lead: "Le prototype final doit répondre à cinq exigences :",
    requirements: [
      {
        name: "Portée professionnelle",
        text: "il résout une tâche précise du domaine.",
      },
      {
        name: "Nouveauté",
        text: "il propose un mécanisme ou une approche qui se distingue des solutions connues.",
      },
      {
        name: "Fonctionnement",
        text: "il existe un prototype qui fonctionne, pas seulement une idée ou une présentation.",
      },
      {
        name: "Vérifiabilité",
        text: "des tests ont été menés et les résultats sont présentés.",
      },
      {
        name: "Apport personnel",
        text: "l’étudiant comprend l’architecture de la solution, sait en expliquer la logique et peut vérifier lui-même le travail de l’IA.",
      },
    ],
    nuanceLabel: "Une nuance importante.",
    nuance:
      "Tous les prototypes d’étudiants ne seront pas des inventions scientifiques. La nouveauté peut être appliquée : un nouvel algorithme de travail, une combinaison de méthodes, une adaptation à une tâche professionnelle locale ou un scénario utilisateur original. Elle doit être confirmée par une comparaison avec les solutions existantes.",
    deliverablesTitle: "Contenu du dossier final",
    deliverables: [
      "Passeport du problème et revue des analogues",
      "Un prototype publié qui fonctionne et un dépôt de code",
      "Fichier de contexte du projet et journal de travail avec l’agent IA",
      "Rapport de vérification et de tests",
      "Protocole d’expérimentation et résultats de la comparaison avec l’approche existante",
      "Présentation et démonstration (8 à 10 minutes) avec réponses aux questions",
    ],
  },
  grading: {
    title: "8. Évaluation",
    head: ["Élément", "Points", "Quand"],
    rows: [
      {
        item: "Passeport du problème, revue des analogues, hypothèse",
        points: 10,
        when: "Semaine 2",
      },
      {
        item: "Contexte du projet et journal de travail avec l’agent",
        points: 10,
        when: "Semaines 5–6, mis à jour jusqu’à la fin du cours",
      },
      { item: "MVP et soutenance intermédiaire", points: 15, when: "Semaine 11" },
      { item: "Rapport de vérification et de tests", points: 15, when: "Semaine 12" },
      {
        item: "Expérimentation et confirmation de la nouveauté",
        points: 15,
        when: "Semaine 14",
      },
      {
        item: "Prototype final (fonctionnement, qualité)",
        points: 25,
        when: "Semaine 16",
      },
      {
        item: "Soutenance et compréhension de l’architecture (questions orales)",
        points: 10,
        when: "Semaine 16",
      },
    ],
    totalLabel: "Total",
    criteriaTitle: "Critères du projet final",
    criteria: {
      head: ["Critère", "Niveau élevé", "Niveau insuffisant"],
      rows: [
        [
          "Portée professionnelle",
          "Le problème est précis, confirmé par les personnes qui le rencontrent, et il y a un effet mesurable",
          "Le problème est abstrait ou artificiel",
        ],
        [
          "Nouveauté",
          "La différence avec les analogues est formulée et confirmée par une comparaison",
          "Un chatbot ou un site standard sans mécanisme propre",
        ],
        [
          "Fonctionnement",
          "Le scénario principal fonctionne de façon fiable et peut être reproduit",
          "Seulement une maquette ou une présentation",
        ],
        [
          "Vérifiabilité",
          "Il y a des tests, des indicateurs, des résultats sur des cas et une comparaison avec une référence",
          "Aucun test n’a été mené, ou il n’a pas été documenté",
        ],
        [
          "Apport personnel",
          "L’étudiant explique l’architecture, trouve et corrige les erreurs de l’agent",
          "Ne sait pas expliquer le code et la logique",
        ],
      ],
    },
    passRule:
      "Pour valider, il faut au moins 60 points et le niveau minimal sur chacun des cinq critères du projet final. Une soutenance sans prototype qui fonctionne n’est pas acceptée.",
  },
  policy: {
    title: "9. Politique d’usage de l’IA et sécurité",
    items: [
      "L’usage de l’agent IA est autorisé et obligatoire, mais chaque étape est consignée dans le journal ; un résultat que l’étudiant ne sait pas expliquer n’est pas accepté.",
      "L’étudiant est responsable de la vérification des faits, du code et des conclusions de l’agent.",
      "Les données personnelles, confidentielles et commercialement sensibles ne sont pas chargées dans le projet ; l’expérimentation utilise des données anonymisées ou pédagogiques.",
      "Pour les projets dans des domaines à haut risque (droit, médecine, finance, sécurité industrielle), le prototype est présenté comme un outil pédagogique et ne remplace pas une décision professionnelle.",
      "Les sources, les données et les solutions empruntées à des analogues sont indiquées explicitement.",
    ],
  },
  resources: {
    title: "10. Ressources et infrastructure",
    items: [
      "Un accès à Codex et à un environnement de développement (local ou dans le cloud)",
      "Un dépôt pour chaque projet (un système de gestion de versions)",
      "Une plateforme de publication du prototype (hébergement d’applications statiques et serveur)",
      "Des modèles : passeport du problème, fichier de contexte du projet, journal des prompts, rapport de vérification, protocole d’expérimentation",
      "Des mentors professionnels dans chaque domaine pour les consultations et pour évaluer la portée des problèmes",
    ],
  },
  organization: {
    title: "11. Recommandations pour l’organisation",
    paragraphs: [
      "Le programme repose sur le principe « un étudiant — un problème professionnel — un agent IA — un prototype qui fonctionne ». Ainsi, Codex reste un moyen de développement, et le résultat de la formation est une compétence professionnelle et un projet innovant que l’étudiant peut ajouter à son portfolio.",
      "Le volume horaire, le nombre de semaines et les points peuvent être adaptés au format de votre établissement (cours intensif, semestre, module).",
    ],
  },
};
