import type { Lesson } from "../types";

export const lesson4: Lesson = {
  id: "m2-l4",
  num: 7,
  title: "Phase 4. Le poste de travail : Codex et Git",
  hours: 2,
  goal: "Mettre en place un agent de codage et Git comme filet de sécurité, apprendre à lire un diff, annuler des erreurs et publier le prototype à une adresse.",
  outcome:
    "Un dépôt sur GitHub, la première PR de l’agent, un déploiement à une adresse et PASSPORT.md.",
  theory: [
    {
      h: "Pourquoi cette leçon : on ne confie pas du code à un agent sans filet de sécurité",
      figure: {
        kind: "stats",
        title: "Quand le filet de sécurité n’avait jamais été testé",
        caption:
          "Sources : rapport d’incident public de GitLab (janvier 2017), rapport de la SEC sur Knight Capital (2013).",
        items: [
          {
            value: "≈ 6 h",
            label:
              "de données d’utilisateurs perdues par GitLab après la suppression par erreur de la base de production",
            source: "GitLab, 2017",
          },
          {
            value: "0 sur 5",
            label: "méthodes de sauvegarde de GitLab ont fonctionné comme prévu",
            source: "GitLab, 2017",
          },
          {
            value: "≈ 440 M$",
            label: "perdus en 45 minutes après une mise en production qui n’a pas atteint tous les serveurs",
            source: "Knight Capital, 2012",
          },
        ],
      },
      p: [
        "À partir de cette leçon, le code de votre prototype est écrit par un agent de codage. Il travaille vite et se trompe parfois : il modifie des fichiers qu’il ne fallait pas toucher, supprime quelque chose d’utile, annonce avec assurance « tout est prêt ». Vous n’avez pas besoin de programmer, mais il vous faut un filet de sécurité qui permet de voir chaque modification et d’annuler n’importe laquelle.",
        "Ce filet de sécurité, c’est Git. À la fin de la leçon, vous aurez un dépôt, la première PR de l’agent, une erreur annulée et un prototype à une adresse publique.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "« L’agent sait mieux que moi »",
            "Des modifications entrent dans le projet sans que vous les ayez regardées",
            "Une branche et une pull request",
          ],
          [
            "Une tâche en une ligne",
            "L’agent fait autre chose ou plus que nécessaire",
            "Une tâche en 5 blocs",
          ],
          [
            "Croire « tout est prêt » sur parole",
            "Les utilisateurs remarquent le scénario cassé",
            "Lire le diff et vérifier à la main",
          ],
          [
            "Pas de retour possible",
            "Une erreur se corrige par de nouvelles erreurs",
            "Le revert",
          ],
          [
            "Ça ne marche que sur mon ordinateur",
            "Impossible de montrer le prototype",
            "Un déploiement à une adresse",
          ],
        ],
      },
      rule: "L’agent travaille toujours dans une branche, et vous regardez toujours le diff avant la fusion.",
      example:
        "En janvier 2017, un ingénieur de GitLab a supprimé par erreur la base de données de production du service. Aucune des cinq méthodes de sauvegarde n’a fonctionné comme prévu, et l’entreprise a perdu environ 6 heures de données d’utilisateurs. En 2012, Knight Capital a déployé une mise à jour sur une partie seulement de ses serveurs, et en 45 minutes des ordres erronés ont causé une perte d’environ 440 millions de dollars. Un filet de sécurité qui n’a jamais été testé ne protège pas.",
    },
    {
      h: "Ce que sont un agent de codage, une branche, une pull request et un déploiement",
      figure: {
        kind: "formula",
        title: "Le chemin d’une modification, de la tâche à l’adresse",
        parts: [
          { label: "Tâche", value: "5 blocs" },
          { label: "Branche", value: "Une copie, l’original est à l’abri" },
          { label: "Commits", value: "Des instantanés avec un message" },
          { label: "Pull request", value: "Une proposition" },
          { label: "Diff et fusion", value: "Vous avez vérifié et accepté" },
          { label: "Déploiement", value: "Un site à une adresse" },
        ],
      },
      p: [
        "Git se comprend le plus facilement en pensant au travail sur un document : des versions, des brouillons, le mode révision et le bouton « Accepter les modifications ».",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Agent de codage",
            "Un programme qui lit le projet, écrit du code et lance des commandes",
            "Écrit le code à votre place",
          ],
          ["Dépôt", "Le dossier du projet avec tout son historique", "Rien ne se perd"],
          [
            "Branche",
            "Une ligne de travail séparée",
            "L’agent ne touche pas à la version qui fonctionne",
          ],
          [
            "Pull request",
            "Une proposition d’accepter les modifications d’une branche",
            "L’endroit où vous vérifiez le travail de l’agent",
          ],
          ["Diff", "Ce qui a été ajouté et ce qui a été supprimé", "Montre exactement ce qui a changé"],
          [
            "Revert",
            "Annuler une modification acceptée par un nouveau commit",
            "Un retour en arrière en une minute",
          ],
          [
            "Déploiement",
            "Publier le prototype à une adresse",
            "Le prototype peut être montré à des gens",
          ],
          [
            "PASSPORT.md",
            "Le passeport du projet dans le dépôt",
            "Décrit comment le projet est fait",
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
          { title: "Agent et dépôt", result: "Un dépôt sur GitHub", tag: "15 min" },
          { title: "Branche → PR → fusion", result: "La première PR", tag: "15 min" },
          {
            title: "Une tâche selon le modèle",
            result: "Un formulaire de saisie fait par l’agent",
            tag: "15 min",
          },
          { title: "Diff et revert", result: "Un commentaire et un retour", tag: "15 min" },
          {
            title: "Adresse et passeport",
            result: "Déploiement et PASSPORT.md",
            tag: "15 min",
          },
        ],
      },
      p: [
        "La leçon fonctionne sur le principe « je refais → je fais seul » : d’abord vous parcourez le chemin avec l’enseignant, puis par vous-même. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Créez un dépôt et connectez l’agent de codage",
            "15 minutes",
            "Un dépôt sur GitHub",
          ],
          [
            "2",
            "Refaites après l’enseignant : branche, PR, fusion",
            "15 minutes",
            "Une page « Bonjour, projet »",
          ],
          [
            "3",
            "Donnez à l’agent une tâche en 5 blocs",
            "15 minutes",
            "Un formulaire de saisie dans une branche",
          ],
          [
            "4",
            "Lisez le diff, laissez un commentaire, cassez quelque chose et revenez en arrière",
            "15 minutes",
            "Une PR acceptée et un revert",
          ],
          [
            "5",
            "Connectez le déploiement et remplissez PASSPORT.md",
            "15 minutes",
            "Une adresse et le passeport du projet",
          ],
        ],
      },
      rule: "À la maison, vous referez tout le parcours sur une nouvelle petite tâche.",
    },
    {
      h: "Étape 1. Connectez l’agent de codage",
      figure: {
        kind: "stages",
        title: "Trois modes de travail : du plus sûr au plus risqué",
        here: "Commencez ici",
        current: 0,
        items: [
          { title: "Questions", text: "Lit le projet, ne modifie rien" },
          { title: "Modifications dans une branche", text: "Écrit le code, vous vérifiez" },
          { title: "Commandes", text: "Lance la compilation et les tests" },
        ],
      },
      p: [
        "Pourquoi : l’agent de codage, ce sont vos mains dans le projet. Mieux vous comprenez comment il fonctionne, plus vos tâches sont précises et moins il y a à refaire.",
        "C’est un programme qui lit lui-même les fichiers du projet, écrit du code, lance des commandes et montre le résultat. Vous n’avez pas besoin de programmer, mais il faut savoir formuler une tâche et vérifier le résultat. Options : Codex (l’application, le terminal ou le cloud sur chatgpt.com/codex), Claude Code, Cursor. Les accès et les offres changent : vérifiez-les avant le cours.",
        "Il y a en général deux façons de travailler : des questions sur le projet sans modifications, et des modifications. Si vous n’êtes pas sûr, commencez par des questions.",
      ],
      rule: "Vous n’êtes pas sûr que l’agent a compris le projet ? Commencez par des questions. Elles ne modifient rien.",
      example:
        "Dans le cas, on a d’abord demandé à l’agent : « Décris la structure du projet et où se trouvera le formulaire de saisie de la solution ». La réponse a montré que l’agent voyait le dépôt et comprenait la tâche, et ce n’est qu’ensuite qu’on lui a confié des modifications.",
    },
    {
      h: "Étape 2. Maîtrisez Git comme filet de sécurité",
      figure: {
        kind: "chain",
        title: "Comment une modification entre dans le projet",
        start: "Une tâche pour l’agent",
        end: "Dans la branche principale",
        items: [
          "Branche : une copie, l’original intact",
          "Commits : des instantanés avec un message",
          "Pull request : une proposition de modifications",
          "Fusion : vous avez vérifié et accepté",
        ],
      },
      p: [
        "Pourquoi : Git permet de voir chaque modification de l’agent et de revenir à n’importe quelle version. Sans lui, une seule erreur de l’agent peut vous coûter tout le projet.",
        "Git garde tout l’historique du projet et permet de revenir à n’importe quelle version. Le plus simple est de le comprendre en pensant au travail sur un document.",
      ],
      table: {
        head: ["Terme", "Ce que c’est", "Comme pour un document"],
        rows: [
          [
            "Dépôt",
            "Le dossier du projet avec tout son historique",
            "Un dossier avec un document et toutes ses versions",
          ],
          [
            "Commit",
            "Un instantané enregistré des modifications, avec un message",
            "Une version avec une note sur ce qui a changé",
          ],
          [
            "Branche",
            "Une ligne de travail séparée",
            "Une copie du brouillon : l’original est intact",
          ],
          [
            "Pull request (PR)",
            "Une proposition d’accepter les modifications d’une branche",
            "Des corrections envoyées en relecture",
          ],
          [
            "Diff",
            "Ce qui a été ajouté et ce qui a été supprimé",
            "Le suivi des modifications dans Word",
          ],
          ["Fusion (merge)", "Accepter les modifications", "Accepter toutes les modifications"],
          [
            "Revert",
            "Annuler une modification acceptée par un nouveau commit",
            "Rétablir le texte précédent en gardant l’historique",
          ],
        ],
      },
      rule: "L’agent travaille toujours dans une branche ; vous regardez toujours le diff avant la fusion.",
    },
    {
      h: "Étape 3. Formulez la tâche selon le modèle",
      figure: {
        kind: "formula",
        title: "Une tâche en cinq blocs pour l’agent",
        parts: [
          { label: "Objectif", value: "Ce qui doit apparaître" },
          { label: "Contexte", value: "Où et pourquoi" },
          { label: "Contraintes", value: "Ce qu’il ne faut pas toucher" },
          { label: "Image du résultat", value: "À quoi ça ressemble" },
          { label: "Acceptation", value: "Comment je vérifierai" },
        ],
      },
      p: [
        "Pourquoi : l’agent fait exactement ce qu’il a compris. Une tâche floue donne un résultat flou et des modifications superflues dans une dizaine de fichiers.",
        "Une tâche en cinq blocs répond aux questions que l’agent devinerait sinon lui-même : quoi faire, où, à quoi ne pas toucher, à quoi cela doit ressembler et comment vous vérifierez. Plus de détails sur les tâches à la leçon 8.",
      ],
      rule: "Une tâche, une modification. Découpez une grosse tâche en plusieurs petites.",
      example:
        "Dans le cas : « Objectif : un formulaire où le professeur colle le texte d’une solution. Contexte : la page d’accueil du prototype ; ce texte partira ensuite à l’analyse. Contraintes : ne modifie pas les autres pages ni les styles. Image du résultat : un champ de 10 lignes et un bouton “Analyser”. Acceptation : je colle le texte, j’appuie sur le bouton et je le vois en dessous. À la fin, écris ce que tu as modifié et comment le vérifier ».",
    },
    {
      h: "Étape 4. Lisez le diff, même si vous n’êtes pas programmeur",
      figure: {
        kind: "outcomes",
        title: "Que faire d’une pull request",
        items: [
          {
            title: "Accepter",
            text: "Seuls les fichiers nécessaires ont changé, le scénario fonctionne",
            tone: "go",
          },
          {
            title: "Commenter",
            text: "Des fichiers en trop ou des modifications peu claires",
            tone: "change",
          },
          {
            title: "Refuser",
            text: "Des clés, des données réelles, de grosses suppressions",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : le diff est le seul endroit où l’on voit ce que l’agent a réellement fait, et non ce qu’il en a écrit.",
      ],
      list: [
        "Vérifiez la liste des fichiers : seul ce que vous avez demandé a-t-il été modifié ?",
        "Le rouge est supprimé, le vert est ajouté. De grosses suppressions sont un signal d’alerte.",
        "Cherchez des clés, des mots de passe et des données réelles.",
        "Demandez à l’agent : « Explique ce diff en termes simples. Qu’est-ce qui a pu casser ? »",
        "Ouvrez le résultat et déroulez le scénario à la main. Les mots de l’agent ne sont pas une vérification.",
      ],
      rule: "Les mots de l’agent ne sont pas une vérification. Ouvrez le résultat et déroulez le scénario à la main.",
    },
    {
      h: "Étape 4. Cassez et revenez en arrière : le revert",
      figure: {
        kind: "chain",
        title: "Annuler une erreur",
        start: "Une fusion a cassé le formulaire",
        end: "Ça fonctionne",
        items: [
          "Trouver le commit dans l’historique",
          "Revert : un nouveau commit annule les modifications",
          "Dérouler à nouveau le scénario",
        ],
      },
      p: [
        "Pourquoi : un filet de sécurité se teste avant l’accident. Si vous avez annulé une erreur ne serait-ce qu’une fois sur un exemple d’entraînement, en situation réelle cela prendra une minute et non une soirée de panique.",
        "Un revert n’efface pas l’historique : il ajoute un nouveau commit qui annule celui que vous avez choisi. On voit donc à la fois l’erreur et sa correction.",
      ],
      rule: "De petits commits s’annulent avec précision. Un commit énorme ne s’annule qu’en entier.",
      example:
        "Dans le cas, en plus du formulaire, l’agent a modifié le style du bouton, et le formulaire ne s’envoyait plus. On a trouvé le commit dans l’historique et on l’a annulé par un revert, le scénario a de nouveau fonctionné, et la tâche a été réécrite avec la contrainte « ne modifie pas les styles ».",
    },
    {
      h: "Étape 5. Publiez le prototype à une adresse",
      figure: {
        kind: "formula",
        title: "Comment fonctionne le déploiement automatique",
        parts: [
          { label: "Fusion", value: "La modification est acceptée" },
          { label: "Compilation", value: "Le service assemble le projet" },
          { label: "Secrets", value: "Depuis les réglages du service" },
          { label: "Adresse", value: "Le site est à jour" },
        ],
      },
      p: [
        "Pourquoi : un prototype qui ne fonctionne que sur votre ordinateur ne peut être montré ni aux utilisateurs ni à la soutenance.",
        "Le déploiement, c’est la publication d’un site à une adresse. Vercel et les services semblables le font automatiquement après chaque fusion. Les secrets se définissent dans les réglages du service comme variables d’environnement, et non dans le code.",
      ],
      example:
        "Vérifiez que le déploiement est en place : modifiez un texte sur la page, faites un git push et ouvrez l’adresse. Le site se mettra à jour tout seul. Vercel et les bases de données cloud comme Neon fonctionnent à l’étranger : c’est acceptable pour des données d’entraînement synthétiques, mais les vraies données personnelles ne doivent aller que sur un serveur au Kazakhstan (leçon 11).",
    },
    {
      h: "Étape 5. Remplissez PASSPORT.md",
      figure: {
        kind: "cards",
        title: "Les six sections de PASSPORT.md dans le cas fil rouge",
        items: [
          {
            title: "IA",
            text: "Modèle, fournisseur, à quoi il sert",
            note: "LLM via l’API",
          },
          {
            title: "Travail de l’agent",
            text: "Ce que l’on confie à l’agent de codage",
            note: "Le code du prototype",
          },
          {
            title: "Vérification",
            text: "Comment on vérifie le résultat",
            note: "Diff et scénario à la main",
          },
          { title: "Risques", text: "Les 3 principaux et les mesures", note: "Tirés de la carte des risques" },
          { title: "Données", text: "Quelles données et d’où", note: "Uniquement synthétiques" },
          {
            title: "Journal",
            text: "Où le travail avec l’agent est consigné",
            note: "Un lien vers le journal",
          },
        ],
      },
      p: [
        "Pourquoi : PASSPORT.md répond aux questions qu’on vous posera à la soutenance et à la leçon 12 : quelle IA se trouve à l’intérieur, qui a fait quoi et comment cela a été vérifié.",
        "C’est le passeport du projet dans le dépôt : quelle IA est utilisée, ce que fait l’agent, comment le résultat est vérifié, quels sont les risques, où se trouve le journal. Ne le confondez pas avec le Passeport du problème du M1 : celui-là prouve pourquoi le projet est nécessaire, tandis que celui-ci décrit comment il est fait.",
      ],
    },
  ],
  terms: [
    ["Commit", "Un instantané enregistré des modifications, avec un message"],
    ["Dépôt", "Le dossier du projet avec tout l’historique des modifications"],
    [
      "Agent de codage",
      "Un programme qui lit le projet, écrit du code et lance des commandes à partir de vos tâches",
    ],
    ["Branche", "Une ligne de modifications séparée"],
    ["Pull request", "Une proposition d’accepter les modifications d’une branche"],
    ["Diff", "Ce qui a été ajouté et supprimé"],
    ["Fusion / Revert", "Accepter / annuler une modification"],
    ["Déploiement", "Publier le prototype à une adresse"],
    [
      "PASSPORT.md",
      "Le passeport du projet : IA, travail de l’agent, vérification, risques, journal",
    ],
  ],
  templates: [
    {
      name: "Tâche pour l’agent",
      body: "Objectif : [ce qui doit apparaître]\nContexte : [où c’est dans le projet et pourquoi]\nContraintes : [ce qu’il ne faut pas toucher]\nImage du résultat : [à quoi cela doit ressembler]\nAcceptation : [comment je vérifierai]\nÀ la fin, écris ce que tu as modifié et comment je peux le vérifier.",
    },
    {
      name: "PASSPORT.md",
      body: "IA : [modèle, fournisseur, à quoi il sert]\nTravail de l’agent : [quel agent de codage, ce qu’on lui confie]\nVérification : [comment on vérifie le résultat]\nRisques : [les 3 principaux risques et les mesures]\nDonnées : [quelles données et d’où]\nJournal : [un lien vers le journal de délégation]",
    },
    {
      name: "Prompt : expliquer le diff",
      body: "Explique ce diff en termes simples pour quelqu’un qui ne programme pas : ce qui a changé, pourquoi, et ce qui a pu casser. Liste à part tout ce qui n’est pas lié à la tâche : [tâche].",
    },
    {
      name: "Prompt : préparer le déploiement",
      body: "Prépare le projet pour un déploiement sur Vercel via GitHub. Ne modifie pas la logique de l’application.\n- Vérifie que le projet se compile avec npm run build.\n- Prends tous les secrets (la clé d’API du modèle, la chaîne de connexion à la base) dans des variables d’environnement. Crée .env.example sans valeurs réelles et ajoute .env à .gitignore.\n- Pour la base d’entraînement, utilise un PostgreSQL dans le cloud, connecté par la variable DATABASE_URL.\n- Écris dans le README comment envoyer le projet sur GitHub, importer le dépôt dans Vercel, ajouter les variables d’environnement et obtenir une adresse.\nÀ la fin, liste ce que tu as modifié et pourquoi.",
    },
  ],
  practice: {
    title: "Je refais → je fais seul → passeport",
    minutes: 75,
    steps: [
      "Étape 1. Créez un dépôt sur GitHub et connectez l’agent de codage. Posez-lui une première question sur le projet. (15 min)",
      "Étape 2. Refaites après l’enseignant : l’agent crée une page « Bonjour, projet » dans une branche → PR → fusion. (15 min)",
      "Étape 3. Seul : donnez à l’agent une tâche selon le modèle (5 blocs) : ajouter un formulaire de saisie. (15 min)",
      "Étape 4. Lisez le diff selon les 5 points, laissez 1 commentaire, acceptez. (10 min)",
      "Étape 4. Cassez quelque chose exprès et faites un revert. (5 min)",
      "Étape 5. Connectez le déploiement et obtenez une adresse publique. (10 min)",
      "Étape 5. Remplissez PASSPORT.md. (5 min)",
    ],
    deliverable:
      "Un lien vers le dépôt (≥ 3 commits atomiques, 1 PR, 1 revert) + un lien vers le déploiement + PASSPORT.md.",
  },
  homework: [
    "Étape 4. Donnez à l’agent une autre petite tâche selon le modèle et parcourez tout le chemin : branche → PR → diff → fusion → vérification à l’adresse.",
  ],
  checklist: [
    "La branche principale ne change que par des PR.",
    "L’historique compte au moins 3 commits, chacun avec un message clair.",
    "Il y a au moins un revert.",
    "Le site s’ouvre à une adresse publique en navigation privée.",
    "Le dépôt ne contient ni clés ni données réelles.",
    "PASSPORT.md est rempli pour chaque section.",
  ],
  mistakes: [
    "Laisser l’agent modifier directement la branche principale. Il n’y a alors plus rien sur quoi se replier.",
    "Accepter une PR sans lire le diff.",
    "Tout mettre dans un seul commit énorme : on ne peut ni le vérifier ni l’annuler par morceaux.",
    "Croire un message « tout est prêt » sans ouvrir le résultat.",
    "Coller une clé dans le code ou dans le chat avec l’agent.",
  ],
  quiz: [
    {
      q: "L’agent a proposé des modifications. Que faites-vous d’abord ?",
      options: ["Fusionner tout de suite", "Supprimer la branche", "Lire le diff"],
      correct: 2,
      why: "Le diff est le seul moyen de comprendre ce qui a réellement changé.",
    },
    {
      q: "Après une fusion, le prototype est cassé. Que faites-vous ?",
      options: [
        "Un revert : annuler la modification acceptée",
        "Supprimer le dépôt et tout recommencer",
        "Demander à l’agent de tout réécrire",
      ],
      correct: 0,
      why: "Un revert ramène la version qui fonctionne et conserve l’historique.",
    },
    {
      q: "Dans quelle branche l’agent doit-il travailler ?",
      options: [
        "La principale : c’est plus rapide",
        "Une branche séparée",
        "Sans branches, dans une copie sur le bureau",
      ],
      correct: 1,
      why: "Une branche ne casse pas la version principale, et ses modifications peuvent être vérifiées avant d’être acceptées.",
    },
    {
      q: "Vous avez demandé de modifier le formulaire, mais le diff montre 12 fichiers de plus. Que faites-vous ?",
      options: [
        "Accepter : l’agent sait mieux",
        "Demander pourquoi c’est nécessaire et faire retirer le superflu",
        "Supprimer ces fichiers à la main dans la branche principale",
      ],
      correct: 1,
      why: "Les modifications superflues sont une défaillance fréquente. Chacune doit être justifiée par la tâche.",
    },
    {
      q: "Où mettez-vous la clé d’un site publié ?",
      options: [
        "Dans les réglages du service, comme variable d’environnement",
        "Dans le fichier README",
        "Dans le code de la page",
      ],
      correct: 0,
      why: "Ainsi, la clé n’arrive ni dans le dépôt ni chez les visiteurs du site.",
    },
    {
      q: "En quoi PASSPORT.md diffère-t-il du Passeport du problème ?",
      options: [
        "C’est le même document",
        "PASSPORT.md est uniquement pour l’agent",
        "PASSPORT.md décrit comment le projet est fait, tandis que le Passeport du problème montre pourquoi il est nécessaire",
      ],
      correct: 2,
      why: "Le Passeport du problème est le résultat du M1, tandis que PASSPORT.md vit dans le dépôt et se met à jour avec le projet.",
    },
  ],
};
