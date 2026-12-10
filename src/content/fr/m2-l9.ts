import type { Lesson } from "../types";

export const lesson9: Lesson = {
  id: "m2-l9",
  num: 12,
  title: "Phase 9. Présentation et soutenance",
  hours: 2,
  goal: "Préparer une soutenance de 7 à 10 minutes et les réponses aux questions.",
  outcome:
    "Des diapositives, une démo répétée, des réponses à 10 questions probables (la soutenance vaut 35 points).",
  theory: [
    {
      h: "Pourquoi cette leçon : comment perdre un bon projet en 8 minutes",
      figure: {
        kind: "stats",
        title: "Le prix d’une seule phrase non vérifiée dans une démo",
        caption:
          "Source : la chute de l’action d’Alphabet après la vidéo promotionnelle de Bard (février 2023). Le reste est le format de soutenance du cours.",
        items: [
          {
            value: "≈ 100 Md$",
            label:
              "de valeur boursière perdus par Alphabet en une journée après l’erreur de Bard dans une démo promotionnelle",
            source: "Alphabet, 2023",
          },
          {
            value: "8–10 min",
            label: "pour la soutenance, démo en direct comprise",
            source: "Format du cours",
          },
          {
            value: "2 min",
            label: "un enregistrement de secours de la démo en cas de panne",
            source: "Cas fil rouge",
          },
        ],
      },
      p: [
        "Le prototype est publié et les rapports sont prêts. Il reste à le montrer à des personnes qui découvrent le projet et décideront en 8 à 10 minutes. La soutenance vaut 35 points du cours, et c’est aussi une répétition d’un entretien avec un employeur, une fondation qui accorde des subventions ou un accélérateur.",
        "Vous avez déjà presque tout : la soutenance se construit à partir des livrables réalisés pendant le cours. Cette leçon explique comment les agencer, les montrer et les défendre face aux questions.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "Des diapositives pleines de texte",
            "Le jury lit au lieu d’écouter",
            "La règle de la diapositive",
          ],
          [
            "Une démo « comme ça vient »",
            "Une panne sur scène dévore le temps",
            "Un seul scénario et un enregistrement de secours",
          ],
          [
            "L’agent a écrit le code, rien à expliquer",
            "Des doutes sur la paternité du travail",
            "Le journal et la reformulation avec vos propres mots",
          ],
          [
            "Une question sur les données vous prend de court",
            "Une réponse hésitante sur la sécurité",
            "Une diapositive sur l’architecture et la sécurité",
          ],
          [
            "Tout s’oublie après la soutenance",
            "Personne ne voit le travail",
            "Un portfolio d’une page",
          ],
        ],
      },
      rule: "Une soutenance n’évalue pas la quantité de travail, mais la clarté avec laquelle vous expliquez ce que vous avez fait et pourquoi on peut s’y fier.",
      example:
        "En février 2023, Google a montré son chatbot Bard dans une vidéo promotionnelle, et il s’est trompé sur un fait concernant le télescope James Webb. Des astronomes ont remarqué l’erreur, et en une journée Alphabet a perdu environ 100 milliards de dollars de valeur boursière. Une seule phrase non vérifiée dans une démo a coûté plus cher que toute la vidéo.",
    },
    {
      h: "Ce que sont une structure de soutenance, un scénario de démo et un portfolio",
      figure: {
        kind: "formula",
        title: "De quoi se compose une soutenance",
        parts: [
          { label: "Livrables du cours", value: "Déjà faits" },
          { label: "Diapositives", value: "8 à 10, titre = conclusion" },
          { label: "Démo", value: "Un seul scénario" },
          { label: "Réponses", value: "10 questions" },
          { label: "Portfolio", value: "Une page" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : comment convaincre en 8 minutes que le problème est réel, que la solution fonctionne et que vous comprenez comment elle est construite.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Structure de la soutenance",
            "7 parties, du problème aux projets",
            "Rien d’important ne se perd",
          ],
          [
            "Titre-conclusion",
            "Le titre de la diapositive énonce l’essentiel",
            "L’idée est claire sans explication",
          ],
          [
            "Scénario de démo",
            "Un seul parcours utilisateur répété à l’avance",
            "La démo ne tourne pas au débogage",
          ],
          [
            "Enregistrement de secours",
            "Une vidéo de la démo en cas de panne",
            "Une panne ne dévore pas la soutenance",
          ],
          [
            "Contribution personnelle",
            "Ce que vous avez décidé et vérifié",
            "La question principale sur le travail avec un agent",
          ],
          [
            "Prompt « examinateur »",
            "Le modèle pose des questions gênantes",
            "Une répétition avant le jury",
          ],
          [
            "Portfolio",
            "Une page avec des liens vers tout",
            "Un livrable pour un employeur",
          ],
        ],
      },
    },
    {
      h: "Par où commencer : les 5 étapes de cette leçon",
      figure: {
        kind: "route",
        title: "Le parcours de la leçon",
        items: [
          { title: "Structure et diapositives", result: "8 à 10 diapositives", tag: "25 min" },
          { title: "Questions probables", result: "10 questions et réponses", tag: "15 min" },
          { title: "Démo et répétition", result: "8 minutes chronométrées", tag: "15 min" },
          {
            title: "Questions gênantes",
            result: "3 questions d’un camarade de groupe",
            tag: "10 min",
          },
          { title: "Portfolio", result: "Une page", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous construisez votre exposé et le répétez avant de vous présenter devant le jury. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Assemblez les diapositives selon la structure ; chaque titre est une conclusion",
            "25 minutes",
            "8 à 10 diapositives",
          ],
          [
            "2",
            "Notez les questions probables, y compris sur les données et la sécurité",
            "15 minutes",
            "10 questions et réponses",
          ],
          [
            "3",
            "Répétez avec un chronomètre et une démo en direct",
            "15 minutes",
            "Un exposé de 8 minutes",
          ],
          [
            "4",
            "Répondez aux questions gênantes d’un camarade de groupe",
            "10 minutes",
            "Des réponses améliorées",
          ],
          ["5", "Constituez une page de portfolio", "10 minutes", "Un lien vers le portfolio"],
        ],
      },
      rule: "Après l’expérimentation du M3, vous compléterez la diapositive « Preuves » et ferez une répétition de plus.",
    },
    {
      h: "Étape 1. Construisez la soutenance selon la structure",
      figure: {
        kind: "timeline",
        title: "Une soutenance de 8 minutes",
        unit: "min",
        items: [
          { from: 0, to: 1, label: "Problème" },
          { from: 1, to: 2, label: "Solutions existantes" },
          { from: 2, to: 3, label: "Nouveauté" },
          { from: 3, to: 5, label: "Démonstration" },
          { from: 5, to: 6, label: "Comment ça marche" },
          { from: 6, to: 7, label: "Preuves" },
          { from: 7, to: 8, label: "Résultats et projets" },
        ],
      },
      p: [
        "Pourquoi : le jury a peu de temps et beaucoup de projets. Une structure familière l’aide à suivre votre raisonnement, et vous aide à ne rien oublier.",
        "Presque tout est prêt : la soutenance se construit à partir des livrables que vous avez réalisés pendant le cours.",
      ],
      table: {
        head: ["Partie", "Minutes", "Que dire", "Où le prendre"],
        rows: [
          ["Problème (chiffré)", "1", "Qui perd combien", "Passeport du problème"],
          [
            "Solutions existantes",
            "1",
            "Ce que les analogues ne font pas",
            "Matrice des analogues",
          ],
          [
            "Nouveauté",
            "1",
            "En quoi vous différez et comment cela a été vérifié",
            "Déclaration de nouveauté",
          ],
          [
            "Démonstration",
            "2",
            "Un seul scénario, de la connexion au résultat",
            "Prototype",
          ],
          [
            "Comment ça marche (architecture)",
            "1",
            "Le schéma, le mécanisme de nouveauté, où sont stockées les données",
            "Leçon 9",
          ],
          ["Preuves", "1", "Les tests et l’expérimentation", "Leçons 10 et 14"],
          [
            "Résultats et projets",
            "1",
            "Ce qui a été confirmé, les limites, la suite",
            "L’hypothèse du M1",
          ],
        ],
      },
      rule: "Les résultats de l’expérimentation n’apparaîtront qu’au M3, le module suivant. Pour l’instant, préparez la structure, la démo et les réponses aux questions, et complétez la diapositive « Preuves » avant la soutenance.",
    },
    {
      h: "Étape 1. Faites de chaque titre de diapositive une conclusion",
      figure: {
        kind: "contrast",
        title: "Un titre est une conclusion, pas un thème",
        bad: "Mauvais titre",
        good: "Bon titre",
        rows: [
          ["Résultats", "La correction d’un lot de copies est passée de 43 à 28 minutes"],
          [
            "Analogues",
            "Aucun des 6 analogues ne trouve la cause d’une erreur grâce à la carte des erreurs sans envoyer les noms à l’extérieur",
          ],
          ["Architecture", "L’anonymisation a lieu avant l’appel au modèle"],
        ],
      },
      p: [
        "Pourquoi : le jury lit un titre en une seconde. S’il contient une conclusion, la diapositive est claire avant même que vous ne commenciez à parler.",
        "Une diapositive, une idée. Les chiffres en gros caractères. Les sources indiquées. Pas de paragraphes de texte : la diapositive aide à vous écouter, elle ne vous remplace pas. Un titre est une conclusion, pas le nom d’un thème.",
      ],
      table: {
        head: ["Mauvais titre", "Bon titre"],
        rows: [
          ["Résultats", "La correction d’un lot de copies est passée de 43 à 28 minutes"],
          [
            "Analogues",
            "Aucun des 6 analogues ne trouve la cause d’une erreur grâce à la carte des erreurs sans envoyer les noms à l’extérieur",
          ],
          ["Architecture", "L’anonymisation a lieu avant l’appel au modèle"],
        ],
      },
    },
    {
      h: "Étape 2. Préparez-vous aux questions sur la paternité du travail",
      figure: {
        kind: "chain",
        title: "Si vous ne savez pas expliquer un bloc du schéma",
        start: "Le bloc n’est pas clair",
        end: "Je le comprends moi-même",
        items: [
          "Demander à l’agent d’expliquer le bloc",
          "Le reformuler avec vos propres mots, sans aide",
          "L’expliquer à un camarade de groupe en une minute",
        ],
      },
      p: [
        "Pourquoi : c’est la question principale pour un projet fait avec un agent. La réponse « l’agent a tout fait » annule le travail, tandis que le journal de délégation le prouve.",
        "La soutenance vérifie que vous comprenez votre projet. L’agent a peut-être écrit le code, mais c’est vous qui devrez l’expliquer.",
      ],
      table: {
        head: ["Question", "Ce qu’on attend", "D’où vient la réponse"],
        rows: [
          [
            "Qu’avez-vous fait exactement, et qu’a fait l’agent ?",
            "Des exemples concrets",
            "Journal de délégation",
          ],
          [
            "Pourquoi cette architecture ?",
            "Pourquoi pas plus simple",
            "Le schéma et le choix du pattern",
          ],
          [
            "Que se passe-t-il si le modèle se trompe ?",
            "Quelle vérification il y a et qui décide",
            "Carte des risques",
          ],
          [
            "Comment avez-vous vérifié le résultat ?",
            "Des chiffres et la taille de l’échantillon",
            "Rapport de vérification",
          ],
          [
            "Qu’est-ce qui n’a pas marché ?",
            "Une réponse honnête",
            "Classes d’erreurs, limites",
          ],
        ],
      },
      rule: "Si vous ne savez pas expliquer un bloc de votre schéma, demandez à l’agent de l’expliquer et reformulez-le avec vos propres mots, sans aide.",
    },
    {
      h: "Étape 2. Préparez une diapositive sur l’architecture et la sécurité",
      figure: {
        kind: "formula",
        title: "La diapositive « Comment ça marche »",
        parts: [
          { label: "Trois couches", value: "Interface, serveur, base de données" },
          { label: "Données", value: "Où elles sont stockées" },
          { label: "Protection", value: "Clés et données personnelles" },
          { label: "Panne", value: "Comment on revient en arrière" },
        ],
      },
      p: [
        "Pourquoi : le jury ne demandera pas seulement « que fait-il », mais aussi « où sont les données et que se passe-t-il en cas de panne ». Une diapositive préparée à l’avance permet de répondre sereinement à ces questions.",
        "Le jury ne demandera pas seulement « que fait-il », mais aussi « où sont les données et que se passe-t-il en cas de panne ». Préparez une diapositive : les trois couches de l’application, où sont stockées les données, comment les clés et les données personnelles sont protégées, et comment vous reviendrez en arrière après une panne.",
      ],
      table: {
        head: ["Question du jury", "Une réponse solide"],
        rows: [
          [
            "Où sont stockées les données des utilisateurs ?",
            "Dans PostgreSQL chez un fournisseur au Kazakhstan ; seules des données anonymisées partent vers le modèle",
          ],
          [
            "Comment les clés sont-elles protégées ?",
            "Uniquement sur le serveur, dans des variables d’environnement, avec un plafond de dépenses",
          ],
          [
            "Que se passe-t-il si le modèle est indisponible ?",
            "Un message clair, une nouvelle tentative, les autres fonctions continuent de marcher",
          ],
          [
            "Qui a vérifié la sécurité du code de l’agent ?",
            "Moi : un audit selon l’OWASP Top 10, des tests, le journal de délégation",
          ],
        ],
      },
    },
    {
      h: "Étape 3. Répétez la démo",
      figure: {
        kind: "outcomes",
        title: "Que faire pendant la démo",
        items: [
          { title: "Ça marche", text: "Un seul scénario sur des données de test", tone: "go" },
          {
            title: "C’est lent",
            text: "Dites ce qui se passe pendant le chargement",
            tone: "change",
          },
          {
            title: "Ça a cassé",
            text: "Passez tout de suite à l’enregistrement de secours",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : une démo en direct convainc plus que n’importe quelle diapositive, mais seulement si elle fonctionne. Répéter sur le même matériel élimine la plupart des surprises.",
      ],
      list: [
        "Un seul scénario fiable sur des données de test. Ne montrez pas tout à la suite.",
        "Ouvrez à l’avance les onglets nécessaires et connectez-vous aux comptes.",
        "Faites la démo sur l’ordinateur et le réseau sur lesquels vous présenterez.",
        "Gardez un enregistrement d’écran de secours. Si quelque chose casse, passez-y tout de suite au lieu de déboguer sur scène.",
      ],
      example:
        "Dans le cas, la démo est un seul parcours : le professeur colle une solution synthétique, appuie sur « Analyser » et voit un tableau avec une citation et une cause. Les onglets sont ouverts à l’avance, et un enregistrement d’écran de 2 minutes attend sur le bureau.",
    },
    {
      h: "Étape 4. Répondez aux questions gênantes",
      figure: {
        kind: "cards",
        title: "Quatre techniques face à une question difficile",
        items: [
          { title: "Pause", text: "Deux secondes pour réfléchir", note: "Ce n’est pas une faiblesse" },
          {
            title: "L’essentiel d’abord",
            text: "Répondre en une phrase",
            note: "Les détails si on les demande",
          },
          {
            title: "« Je ne sais pas, mais… »",
            text: "Honnêtement, et comment vous vérifierez",
            note: "Mieux que d’inventer",
          },
          {
            title: "Des données",
            text: "Montrer plutôt qu’argumenter",
            note: "Une diapositive ou un rapport",
          },
        ],
      },
      p: [
        "Pourquoi : vos réponses aux questions montrent si vous comprenez le projet. Une question gênante en répétition est un cadeau : à la soutenance, elle ne vous prendra pas de court.",
        "Demandez à un camarade de groupe, ou à un modèle avec le prompt « examinateur », de vous poser 3 questions auxquelles vous préféreriez ne pas répondre. Notez vos réponses et améliorez les plus faibles.",
      ],
      list: [
        "Pourquoi pas un simple chat avec un modèle ?",
        "Que se passe-t-il si le modèle se trompe de cause ?",
        "Pourquoi êtes-vous sûr que les données des élèves ne sortent pas du système ?",
      ],
      rule: "N’inventez pas de réponse. « Je ne sais pas, mais voici comment je vais vérifier » sonne plus fort qu’une erreur assurée.",
      example:
        "Dans le cas, la question « Pourquoi pas un simple chat ? » reçoit une réponse en une phrase : « Un chat ne connaît pas la carte des erreurs du professeur et reçoit les noms des élèves, alors que notre prototype anonymise la solution avant le modèle et ne cherche la cause que dans la carte. » Les détails sont sur la diapositive d’architecture.",
    },
    {
      h: "Étape 5. Constituez un portfolio",
      figure: {
        kind: "route",
        title: "Ce qu’il faut mettre dans le portfolio",
        items: [
          { title: "Le prototype à une adresse", result: "On peut l’essayer", tag: "Leçon 11" },
          { title: "Dépôt", result: "Code et historique", tag: "Leçon 7" },
          { title: "Rapport de vérification", result: "La preuve de la qualité", tag: "Leçon 10" },
          { title: "Journal de délégation", result: "Votre contribution", tag: "Leçon 8" },
          { title: "Démo vidéo", result: "2 minutes", tag: "Leçon 11" },
        ],
      },
      p: [
        "Pourquoi : dans six mois, quelqu’un vous demandera « que savez-vous faire ? ». Une page de liens répond mieux que n’importe quel récit.",
        "Dépôt, déploiement, rapports, vidéo : réunissez-les sur une seule page. C’est votre livrable pour un employeur ou un accélérateur.",
      ],
    },
  ],
  terms: [
    [
      "Structure de la soutenance",
      "Problème → solutions → nouveauté → démo → comment ça marche → preuves → résultats",
    ],
    ["Démo de secours", "Un enregistrement d’écran en cas de panne"],
    ["Règle de la diapositive", "Une diapositive, une idée"],
    [
      "Titre-conclusion",
      "Un titre de diapositive qui énonce le résultat, pas le thème",
    ],
    ["Portfolio", "Une page avec des liens vers tous les résultats du projet"],
    [
      "Diapositive d’architecture",
      "Les couches de l’application, où sont stockées les données, la protection et un plan en cas de panne",
    ],
  ],
  templates: [
    {
      name: "Plan de la soutenance",
      body: "1. Problème : [qui, combien il perd]\n2. Solutions : [ce que les analogues ne font pas]\n3. Nouveauté : [la différence]\n4. Démo : [un seul scénario]\n5. Comment ça marche : [schéma, mécanisme de nouveauté]\n6. Preuves : [tests + expérimentation]\n7. Résultats : [ce qui a été confirmé, limites, projets]",
    },
    {
      name: "Prompt : examinateur",
      body: "Tu es un membre exigeant du jury. Voici mon projet : [problème, schéma, résultats des tests]. Pose 10 questions gênantes : sur ma contribution personnelle, l’architecture, les erreurs du modèle, les données et les limites des conclusions. Pose-les une par une, attends ma réponse et dis-moi ce qui y est faible.",
    },
  ],
  practice: {
    title: "Répétition",
    minutes: 75,
    steps: [
      "Étape 1. Assemblez 8 à 10 diapositives selon la structure. Chaque titre est une conclusion. (25 min)",
      "Étape 2. Notez 10 questions probables, y compris sur les données et la sécurité, avec des réponses courtes. (15 min)",
      "Étape 3. Répétez avec un chronomètre et la démo : tenez en 8 minutes. (15 min)",
      "Étape 4. Faites-vous poser 3 questions gênantes par un camarade de groupe. (10 min)",
      "Étape 5. Constituez une page de portfolio. (10 min)",
    ],
    deliverable: "Les diapositives + une liste de questions et réponses + un lien vers le portfolio.",
  },
  homework: [
    "Étape 1. Après l’expérimentation du M3, ajoutez ses résultats à la diapositive « Preuves » et faites une répétition de plus.",
  ],
  checklist: [
    "L’exposé tient en 7 à 10 minutes, démo comprise.",
    "Chaque diapositive porte une idée, et son titre énonce une conclusion.",
    "La source de chaque chiffre est indiquée.",
    "La démo de secours est enregistrée et s’ouvre sans Internet.",
    "Vous savez expliquer chaque bloc du schéma sans aide.",
    "Pour la question sur votre contribution personnelle, vous avez des exemples tirés du journal.",
    "Il y a une diapositive d’architecture : couches, lieu de stockage des données, protection des clés et plan en cas de panne.",
  ],
  mistakes: [
    "Lire le texte des diapositives.",
    "Montrer toutes les fonctions au lieu d’un seul scénario fiable.",
    "Dire « c’est prouvé » avec un petit échantillon. Écrivez « une tendance a été observée ».",
    "Ne pas savoir expliquer le code que l’agent a écrit.",
    "Cacher ce qui n’a pas marché. Une analyse honnête est plus appréciée.",
  ],
  quiz: [
    {
      q: "Que faites-vous si la démo en direct casse ?",
      options: [
        "Vous excuser et terminer",
        "Déboguer sur scène",
        "Passer à l’enregistrement de secours",
      ],
      correct: 2,
      why: "C’est exactement pour cela qu’on prépare une démo de secours.",
    },
    {
      q: "Quel titre de diapositive est le meilleur ?",
      options: [
        "Résultats",
        "La correction est passée de 43 à 28 minutes",
        "Nos succès lors de l’expérimentation",
      ],
      correct: 1,
      why: "Le titre énonce une conclusion : l’essentiel se voit tout de suite.",
    },
    {
      q: "On vous demande : « Qu’avez-vous fait exactement, et qu’a fait l’agent ? » Comment répondez-vous ?",
      options: [
        "Concrètement, en vous appuyant sur le journal de délégation",
        "« L’agent a tout fait, je l’ai juste lancé »",
        "« J’ai tout écrit moi-même », même si c’est faux",
      ],
      correct: 0,
      why: "Vous avez formulé la tâche, vérifié le travail et vous répondez du résultat. Le journal le montre par des faits.",
    },
    {
      q: "Vous ne savez pas expliquer un bloc de votre schéma. Que faites-vous avant la soutenance ?",
      options: [
        "Retirer le bloc de la diapositive",
        "Espérer que personne ne pose la question",
        "Demander à l’agent de l’expliquer et le reformuler avec vos propres mots",
      ],
      correct: 2,
      why: "La compréhension de l’architecture est évaluée à part. Retirer un bloc de la diapositive ne revient pas à le comprendre.",
    },
    {
      q: "Une diapositive contient un paragraphe de texte. Que corrigez-vous ?",
      options: [
        "Réduire la police",
        "Garder une seule idée et un grand chiffre",
        "Lire le paragraphe à voix haute",
      ],
      correct: 1,
      why: "Une diapositive aide à vous écouter ; elle ne remplace pas l’exposé.",
    },
    {
      q: "L’expérimentation n’a pas encore eu lieu. Que faites-vous de la diapositive « Preuves » ?",
      options: [
        "Montrer les résultats des tests et ajouter l’expérimentation avant la soutenance",
        "Écrire les résultats attendus comme des faits",
        "Supprimer complètement la diapositive",
      ],
      correct: 0,
      why: "On ne peut pas faire passer une attente pour un résultat. La diapositive se complète quand les données apparaissent.",
    },
    {
      q: "Le jury demande : « Où sont stockées les données des utilisateurs ? » Quelle réponse est la plus solide ?",
      options: [
        "« Dans le cloud »",
        "« Dans PostgreSQL chez un fournisseur au Kazakhstan ; seules des données anonymisées partent vers le modèle »",
        "« L’agent s’en est occupé »",
      ],
      correct: 1,
      why: "Une réponse concrète montre que vous comprenez votre système et ce qu’exige la loi.",
    },
  ],
};
