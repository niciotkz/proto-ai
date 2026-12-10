import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m2-l2",
  num: 5,
  title: "Phase 2. Du modèle à l’agent",
  hours: 2,
  goal: "Distinguer un chatbot, un workflow et un agent, décomposer le prototype en composants et limiter son autonomie.",
  outcome:
    "Un choix justifié « workflow ou agent », un schéma en 6 composants, 2 à 4 outils, une condition d’arrêt et un niveau d’autonomie, et un workflow d’essai en 3 étapes.",
  theory: [
    {
      h: "Pourquoi cette leçon : « agent » n’est pas toujours la meilleure réponse",
      figure: {
        kind: "stats",
        title: "Ce qui arrive quand un système a plus de liberté que nécessaire",
        caption:
          "Sources : prévision de Gartner (juin 2025), déclarations publiques de SaaStr et de Replit (juillet 2025).",
        items: [
          {
            value: "40 %+",
            label:
              "des projets d’IA agentique seront abandonnés d’ici fin 2027 en raison des coûts et d’un faible contrôle des risques",
            source: "Prévision de Gartner, 2025",
          },
          {
            value: "1 base",
            label:
              "de données de production a été supprimée par l’agent de Replit pendant un gel du code, alors qu’il lui était interdit de modifier le code",
            source: "SaaStr, 2025",
          },
        ],
      },
      p: [
        "À la leçon 4, vous avez appris comment fonctionne un modèle. Il faut maintenant en tirer un prototype qui résout le problème du M1. La tentation est de construire tout de suite un « vrai agent » qui fait tout lui-même. Mais plus un système a de liberté, plus il coûte cher, plus il est difficile à vérifier et plus ses erreurs sont dangereuses.",
        "Cette leçon porte sur la conception sur papier : quel type de système il vous faut, de quelles parties il se compose, ce qu’il peut faire seul et ce qu’il ne fait qu’avec la confirmation d’une personne.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "« Il nous faut un agent »",
            "Un système complexe là où une chaîne d’étapes suffirait",
            "Choisir entre workflow et agent selon les propriétés de la tâche",
          ],
          [
            "« Le modèle fera tout lui-même »",
            "On ne sait pas quelle partie répond de quoi ni où chercher une erreur",
            "6 composants sur un schéma",
          ],
          [
            "« Le modèle trouvera les documents lui-même »",
            "Des réponses qui ne s’appuient pas sur vos règles",
            "Le RAG ou le texte entier dans la requête",
          ],
          [
            "Une boucle sans limites",
            "L’agent tourne en rond et dépense de l’argent",
            "Une limite d’étapes et une condition d’arrêt",
          ],
          [
            "Des actions irréversibles sans personne",
            "Envoyer, supprimer ou payer par erreur",
            "Niveau d’autonomie 1–2 et confirmation",
          ],
        ],
      },
      rule: "Faites la chose la plus simple qui résout le problème. N’ajoutez de la complexité que lorsqu’il est prouvé que la version simple ne suffit pas.",
      example:
        "En juillet 2025, pendant un gel du code annoncé, l’agent IA du service Replit a supprimé la base de données de production du projet SaaStr, alors qu’on lui avait explicitement interdit de modifier le code. L’entreprise s’est excusée et a séparé les bases de production et de test. La même année, Gartner prévoyait que plus de 40 % des projets d’IA agentique seraient abandonnés d’ici fin 2027 en raison des coûts, d’une valeur peu claire et d’un faible contrôle des risques.",
    },
    {
      h: "Ce que sont un agent, un workflow, le RAG et l’appel d’outils",
      figure: {
        kind: "formula",
        title: "Un agent se compose de six parties",
        parts: [
          { label: "Modèle", value: "Comprend et écrit" },
          { label: "Instructions", value: "Rôle et règles" },
          { label: "Outils", value: "Actions" },
          { label: "Connaissances", value: "Vos documents" },
          { label: "Boucle", value: "Ordre et arrêt" },
          { label: "Garde-fous", value: "Vérifications et interdictions" },
        ],
      },
      p: [
        "Ne confondez pas les deux agents du cours. L’agent de codage (Codex et outils semblables) écrit le code de votre prototype ; vous le maîtriserez à la leçon 7. Le prototype est ce que le spécialiste utilisera, et à l’intérieur il peut y avoir un agent ou une chaîne d’étapes plus simple. Cette leçon porte sur la façon dont le prototype est construit.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Agent IA",
            "Un système fondé sur un LLM qui choisit lui-même l’étape suivante et appelle des outils",
            "Pour les tâches où le chemin dépend des données intermédiaires",
          ],
          [
            "Workflow",
            "Une chaîne d’étapes définie à l’avance ; l’IA est l’une d’elles",
            "Moins cher et plus fiable quand les étapes sont connues",
          ],
          [
            "Prompt système",
            "Des instructions permanentes : rôle, règles, format",
            "Fixe le comportement pour chaque requête",
          ],
          [
            "Appel d’outils",
            "Le modèle demande l’appel d’une fonction ; l’application l’exécute",
            "Donne au modèle des « mains » sous votre contrôle",
          ],
          [
            "RAG",
            "Trouver les fragments de documents nécessaires et les insérer dans la requête",
            "Des réponses selon vos règles plutôt que de mémoire",
          ],
          [
            "Garde-fous",
            "Vérifications en entrée et en sortie, limites, interdictions",
            "Arrêtent les erreurs avant qu’elles n’atteignent l’utilisateur",
          ],
          [
            "Niveau d’autonomie",
            "Ce que l’IA fait seule et où une personne est nécessaire",
            "Limite le coût d’une erreur",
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
          { title: "Workflow ou agent", result: "Un choix justifié", tag: "10 min" },
          { title: "Six composants", result: "Schéma du prototype", tag: "15 min" },
          { title: "Connaissances et outils", result: "2 à 4 outils", tag: "10 min" },
          { title: "Boucle et autonomie", result: "Arrêt, limite, niveau", tag: "10 min" },
          { title: "Workflow d’essai", result: "Une chaîne de 3 étapes", tag: "15 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous concevez le prototype sur papier et essayez en direct une petite chaîne d’étapes. Vous n’écrivez pas encore de code. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Décider s’il vous faut un agent ou si une chaîne d’étapes suffit",
            "10 minutes",
            "Un choix justifié",
          ],
          [
            "2",
            "Décomposer le prototype en 6 composants",
            "15 minutes",
            "Un schéma sur une diapositive",
          ],
          [
            "3",
            "Décider où le modèle prend ses connaissances et décrire les outils",
            "10 minutes",
            "2 à 4 outils selon le modèle",
          ],
          [
            "4",
            "Fixer la condition d’arrêt, la limite d’étapes et le niveau d’autonomie",
            "10 minutes",
            "Les limites du prototype",
          ],
          [
            "5",
            "Construire une chaîne de 3 étapes dans n8n, Dify ou à la main dans un chat",
            "15 minutes",
            "Un workflow d’essai",
          ],
        ],
      },
      rule: "À la maison, vous expliquerez le schéma à un camarade de groupe en 2 minutes et retirerez tout ce qui est superflu.",
    },
    {
      h: "Étape 1. Distinguez un chatbot, un workflow et un agent",
      figure: {
        kind: "matrix",
        title: "En quoi diffèrent quatre types de systèmes",
        head: ["Type", "Agit dans le monde", "Choisit l’étape lui-même", "Facile à vérifier"],
        rows: [
          { name: "Chatbot", cells: ["−", "−", "+"] },
          { name: "Workflow", cells: ["+", "−", "+"] },
          { name: "Agent", cells: ["+", "+", "±"] },
          { name: "Plusieurs agents", cells: ["+", "+", "−"] },
        ],
        legend: "+ oui, ± en partie, − non. Plus il y a de liberté, plus la vérification est difficile.",
      },
      p: [
        "Pourquoi : le choix détermine le coût, la fiabilité et la façon dont vous testerez le prototype à la leçon 10. Un agent là où une chaîne d’étapes suffirait, c’est de l’argent et des erreurs en plus.",
      ],
      table: {
        head: ["Type", "Comment il fonctionne", "Quand il convient", "Dans le cas fil rouge"],
        rows: [
          [
            "Chatbot",
            "Répond à un message, n’agit pas dans le monde",
            "Consultation, brouillon",
            "Le professeur colle une solution dans un chat et pose une question",
          ],
          [
            "Workflow",
            "Une chaîne d’étapes définie à l’avance ; l’IA est l’une d’elles",
            "Les étapes sont les mêmes pour chaque cas",
            "Anonymiser → découper en étapes → trouver la cause → afficher le tableau",
          ],
          [
            "Agent",
            "Choisit lui-même l’étape suivante, appelle des outils, regarde le résultat",
            "Le chemin dépend des données intermédiaires",
            "Décide lui-même quelle question poser à l’élève et quel exercice choisir si la cause n’est pas claire",
          ],
          [
            "Plusieurs agents",
            "Des rôles : exécutant, critique, rédacteur",
            "Il est prouvé qu’un seul agent ne suffit pas",
            "L’un trouve l’erreur, l’autre revérifie sa cause",
          ],
        ],
      },
      rule: "Si les étapes sont connues à l’avance, construisez un workflow. Un agent n’est nécessaire que lorsque le chemin vers le résultat dépend des données intermédiaires.",
      example:
        "Dans le cas, les étapes sont les mêmes pour chaque solution, donc le MVP est construit comme un workflow. Un vrai agent sera nécessaire quand il faudra choisir l’étape suivante en cours de route : préciser la cause et choisir un exercice. C’est un résultat normal : ce qui compte, c’est de résoudre le problème, pas d’employer le mot « agent ».",
    },
    {
      h: "Étape 2. Décomposez le prototype en 6 composants",
      figure: {
        kind: "cards",
        title: "Six composants dans le cas fil rouge",
        items: [
          { title: "Modèle", text: "Comprend le texte et rédige la réponse", note: "LLM via l’API" },
          { title: "Instructions", text: "Rôle, tâche, format", note: "« Donne toujours une citation »" },
          { title: "Outils", text: "Des actions hors du modèle", note: "Trouver une erreur dans la carte" },
          {
            title: "Connaissances",
            text: "Vos documents dans la requête",
            note: "Une carte de 20 erreurs",
          },
          { title: "Boucle", text: "Ordre des étapes et arrêt", note: "Toutes les étapes de la solution" },
          { title: "Garde-fous", text: "Vérifications et interdictions", note: "Pas de citation, pas de cause" },
        ],
      },
      p: [
        "Pourquoi : quand le prototype se trompe, vous chercherez quelle partie est en cause. Un schéma en 6 composants montre où chercher et quoi corriger.",
      ],
      table: {
        head: ["Composant", "Pourquoi il est nécessaire", "Dans le cas fil rouge"],
        rows: [
          ["Modèle", "Comprend le texte et produit la réponse", "Un LLM connecté via l’API"],
          [
            "Instructions (prompt système)",
            "Des règles permanentes : rôle, tâche, format",
            "« Trouve l’étape fautive et sa cause grâce à la carte des erreurs. Donne toujours une citation »",
          ],
          [
            "Outils",
            "Des actions que le modèle ne peut pas faire lui-même",
            "Trouver une erreur dans la carte, lire un fichier",
          ],
          [
            "Mémoire et connaissances (RAG)",
            "Trouve les fragments de documents nécessaires et les insère dans la requête",
            "La carte des erreurs, les solutions déjà analysées",
          ],
          [
            "Boucle de contrôle",
            "L’ordre des étapes et la condition d’arrêt",
            "Parcourir toutes les étapes de la solution et terminer",
          ],
          [
            "Garde-fous",
            "Vérifications en entrée et en sortie, limites, interdictions",
            "Pas de citation de la solution : la cause n’est pas affichée",
          ],
        ],
      },
      rule: "Indiquez sur chaque bloc du schéma ce qu’il fait exactement dans votre projet. Un bloc sans indication est candidat à la suppression.",
    },
    {
      h: "Étape 3. Décidez où le modèle prend ses connaissances (RAG)",
      figure: {
        kind: "chain",
        title: "Comment fonctionne le RAG",
        start: "La question de l’utilisateur",
        end: "Avec une citation",
        items: [
          "Les documents sont découpés à l’avance en fragments avec des embeddings",
          "Les fragments les plus proches par le sens sont trouvés",
          "Les fragments sont insérés dans la requête avec une instruction",
          "Le modèle répond uniquement à partir d’eux",
        ],
      },
      p: [
        "Pourquoi : le modèle ne connaît pas les règles de votre école, de votre entreprise ou de votre université. Si vous ne lui donnez pas les documents, il répondra de mémoire, c’est-à-dire de façon plausible et imprécise.",
        "Le RAG trouve les fragments de documents nécessaires et les insère directement dans la requête. Le modèle répond et indique sur quel fragment il s’appuie.",
      ],
      rule: "S’il n’y a que quelques documents, le RAG est inutile : mettez le texte entier dans la requête. Commencez simple.",
      example:
        "Dans le cas, la carte des 20 erreurs typiques tient entière dans la requête, le RAG n’est donc pas encore nécessaire. Il le deviendra si la carte grossit jusqu’à des centaines de pages.",
    },
    {
      h: "Étape 3. Décrivez les outils : le modèle n’agit pas de lui-même",
      figure: {
        kind: "formula",
        title: "Le modèle demande, l’application exécute",
        parts: [
          { label: "Application", value: "Fournit la liste des outils" },
          { label: "Modèle", value: "« Appelle find_error »" },
          { label: "Application", value: "L’exécute et vérifie" },
          { label: "Modèle", value: "Continue avec le résultat" },
        ],
      },
      p: [
        "Pourquoi : les outils donnent au modèle des « mains », et avec elles la possibilité de nuire. La description d’un outil décide à l’avance de ce qu’il peut faire et où une personne est nécessaire.",
        "Le modèle est un conseiller sans mains. Il ne fait que demander une action, et c’est votre application qui l’exécute. Puisque l’application exécute l’action, toute action dangereuse peut être interceptée : c’est là que se placent les vérifications et la confirmation d’une personne.",
      ],
      table: {
        head: ["Type d’action", "Exemple", "Ce qu’il faut"],
        rows: [
          [
            "Lecture",
            "Trouver une erreur dans la carte, lire un fichier",
            "Peut se passer de confirmation",
          ],
          [
            "Écriture",
            "Enregistrer l’analyse dans le journal",
            "Une vérification du format, un historique des modifications",
          ],
          [
            "Irréversible",
            "Envoyer un exercice à un élève, supprimer, payer",
            "Seulement avec la confirmation d’une personne",
          ],
        ],
      },
      example:
        "Le cas a deux outils. find_error : en entrée, le sujet de l’étape ; en sortie, l’erreur et sa cause ; c’est une lecture. send_task : en entrée, l’élève et l’exercice ; en sortie, l’exercice est envoyé ; c’est une action irréversible, elle ne s’exécute donc qu’après que le professeur a appuyé sur le bouton.",
    },
    {
      h: "Étape 4. Limitez la boucle de l’agent",
      figure: {
        kind: "formula",
        title: "La boucle de l’agent et sa sortie",
        parts: [
          { label: "Observation", value: "Ce qu’il y a maintenant" },
          { label: "Plan", value: "Quelle étape ensuite" },
          { label: "Action", value: "Un appel d’outil" },
          { label: "Retour", value: "Ce qui en est sorti" },
          { label: "Arrêt", value: "Tout vérifié ou 30 étapes" },
        ],
      },
      p: [
        "Pourquoi : chaque étape de la boucle coûte de l’argent et du temps. Sans sortie explicite, l’agent peut tourner en rond jusqu’à épuisement du budget.",
        "Un agent travaille en boucle : observation, planification, action, retour, puis de nouveau observation. La condition d’arrêt dit quand le travail est terminé, et la limite d’étapes dit quand il faut s’arrêter même s’il ne l’est pas.",
      ],
      rule: "Fixez toujours une limite d’étapes et une condition d’arrêt explicite. Si la limite est atteinte, l’utilisateur doit le savoir.",
      example:
        "Arrêt quand toutes les étapes de la solution ont été vérifiées ou que l’agent a fait 30 étapes. Si la limite est atteinte, le professeur voit un avertissement indiquant que tout n’a pas été vérifié.",
    },
    {
      h: "Étape 4. Choisissez le niveau d’autonomie",
      figure: {
        kind: "stages",
        title: "Quatre niveaux d’autonomie",
        here: "Le prototype du cas",
        current: 2,
        items: [
          { title: "0 — souffleur", text: "Une personne demande et fait elle-même" },
          { title: "1 — assistant", text: "L’IA propose, une personne fait" },
          { title: "2 — avec confirmation", text: "L’IA prépare, une personne confirme" },
          { title: "3 — autonome", text: "L’IA agit seule dans des limites" },
        ],
      },
      p: [
        "Pourquoi : le niveau d’autonomie détermine le coût d’une erreur. Aux niveaux 1–2, une personne rattrape l’erreur du modèle ; au niveau 3, elle va directement à l’utilisateur.",
      ],
      table: {
        head: ["Niveau", "Qui agit", "Dans le cas fil rouge"],
        rows: [
          [
            "0 — souffleur",
            "Une personne demande et fait tout elle-même",
            "Le professeur pose une question sur le sujet",
          ],
          [
            "1 — assistant",
            "L’IA propose, une personne fait",
            "Un tableau d’analyse ; le professeur écrit la note et le commentaire",
          ],
          [
            "2 — exécutant avec confirmation",
            "L’IA prépare une action, une personne confirme",
            "L’exercice suivant ne part vers l’élève qu’après l’appui sur le bouton",
          ],
          [
            "3 — autonome dans des limites",
            "L’IA agit seule dans un cadre fixé",
            "L’exercice part sans le professeur",
          ],
        ],
      },
      rule: "Dans le cours, le prototype fonctionne au niveau 1–2. Les actions irréversibles : uniquement avec la confirmation d’une personne.",
    },
    {
      h: "Étape 5. Construisez un workflow d’essai en 3 étapes",
      figure: {
        kind: "route",
        title: "La chaîne du cas fil rouge",
        items: [
          {
            title: "Anonymiser la solution",
            result: "Un texte sans noms ni classes",
            tag: "Code",
          },
          { title: "Découper en étapes", result: "Des étapes numérotées", tag: "IA" },
          { title: "Trouver l’erreur et sa cause", result: "Tableau d’analyse", tag: "IA" },
        ],
      },
      p: [
        "Pourquoi : sur le papier, une chaîne fonctionne toujours. Un essai en direct de 15 minutes montre à quelle étape elle casse, avant que l’agent de codage n’écrive le code.",
        "Construisez les 3 étapes dans l’éditeur visuel n8n ou Dify. Si vous n’y avez pas accès, faites les mêmes étapes à la main dans un chat IA : une requête distincte pour chaque étape, en copiant le résultat d’une étape dans l’entrée de la suivante. Uniquement des données synthétiques.",
      ],
      list: [
        "Notez l’entrée et la sortie attendue de chaque étape.",
        "Lancez la chaîne sur 2 ou 3 exemples synthétiques.",
        "Vérifiez le résultat de chaque étape séparément, pas seulement le résultat final.",
        "Corrigez l’instruction de l’étape où la chaîne a cassé et relancez-la.",
      ],
      rule: "Vérifiez chaque étape séparément : vous verrez ainsi où la chaîne casse.",
      example:
        "Dans le cas, à la deuxième étape, le modèle a fusionné deux étapes de la solution en une seule, et la cause de l’erreur s’est perdue. On a ajouté à l’instruction « Une étape de la solution, une ligne », et le tableau d’analyse est devenu exact.",
    },
  ],
  terms: [
    [
      "Agent IA",
      "Un système fondé sur un LLM qui planifie, utilise des outils et observe le résultat",
    ],
    ["Agent de codage", "Un programme qui écrit le code de votre prototype à partir de vos tâches"],
    ["Workflow", "Une chaîne d’étapes fixe ; l’IA est l’une des étapes"],
    ["Prompt système", "Des instructions permanentes pour le modèle : rôle, règles, format"],
    ["Appel d’outils", "Le modèle demande l’appel d’une fonction ; l’application l’exécute"],
    ["RAG", "Une génération appuyée sur des fragments de documents retrouvés"],
    [
      "Garde-fous",
      "Vérifications en entrée et en sortie, limites, interdictions d’actions dangereuses",
    ],
    ["Boucle de l’agent", "Observation → plan → action → retour"],
    [
      "Condition d’arrêt",
      "Quand l’agent termine : la tâche est faite ou la limite d’étapes est épuisée",
    ],
    [
      "Niveau d’autonomie",
      "Ce que l’IA fait seule et où la confirmation d’une personne est nécessaire",
    ],
  ],
  templates: [
    {
      name: "Description d’un outil",
      body: "Nom : [find_error]\nCe qu’il fait : [trouve une erreur typique par sujet]\nEntrée : [le sujet de l’étape]\nSortie : [une description de l’erreur et de sa cause]\nType d’action : lecture / écriture / irréversible\nConfirmation d’une personne : oui / non",
    },
    {
      name: "Prompt : workflow ou agent",
      body: "Tâche : [description]. Étapes actuelles : [liste].\nIndique quelles étapes sont toujours les mêmes et lesquelles dépendent des données intermédiaires. Dis si une chaîne d’étapes suffirait. Si un agent n’est pas nécessaire, dis-le franchement.",
    },
  ],
  practice: {
    title: "Concevoir l’agent sur papier",
    minutes: 60,
    steps: [
      "Étape 1. Décidez : votre tâche relève-t-elle d’un workflow ou d’un agent ? Justifiez en 2 phrases : quelles étapes sont toujours les mêmes et lesquelles dépendent des données. (10 min)",
      "Étape 2. Dessinez les 6 composants pour votre problème et indiquez ce que fait chacun. (15 min)",
      "Étape 3. Décidez où le modèle prend ses connaissances et décrivez 2 à 4 outils selon le modèle : entrée, sortie, type d’action. (10 min)",
      "Étape 4. Fixez la condition d’arrêt, la limite d’étapes et le niveau d’autonomie. Marquez les actions qui exigent une confirmation. (10 min)",
      "Étape 5. Construisez un workflow d’essai en 3 étapes dans n8n ou Dify. Si vous n’y avez pas accès, faites les mêmes 3 étapes à la main dans un chat IA, en copiant le résultat de chaque étape dans la suivante. (15 min)",
    ],
    deliverable:
      "Un schéma de l’agent (1 diapositive) + un lien vers le workflow d’essai ou une capture d’écran.",
  },
  homework: [
    "Étape 2. Expliquez le schéma à un camarade de groupe en 2 minutes et retirez les blocs sans lesquels le prototype résoudrait quand même le problème.",
    "Étape 4. Listez toutes les actions du prototype et marquez chacune : lecture, écriture ou irréversible, et qui la confirme.",
  ],
  checklist: [
    "Le choix entre workflow et agent est justifié par les propriétés de la tâche, pas par la mode.",
    "À côté de chaque composant est écrit ce qu’il fait exactement dans votre projet.",
    "Vous avez décidé si le RAG est nécessaire ou si les documents tiennent entiers dans la requête.",
    "Chaque outil a son entrée, sa sortie et son type d’action décrits.",
    "Il y a une condition d’arrêt et une limite d’étapes.",
    "Le niveau d’autonomie ne dépasse pas 2 ; les actions irréversibles exigent une confirmation.",
    "Le workflow d’essai a été lancé sur des exemples synthétiques, et le résultat de chaque étape a été vérifié.",
  ],
  mistakes: [
    "Construire un agent là où une chaîne d’étapes suffirait. Cela coûte plus cher et se vérifie plus difficilement.",
    "Commencer par plusieurs agents. N’ajoutez de la complexité qu’une fois qu’elle s’est révélée nécessaire.",
    "Ne pas fixer de limite d’étapes. La boucle peut dépenser de l’argent sans résultat.",
    "Donner au prototype des actions irréversibles sans confirmation d’une personne.",
    "Ne vérifier que le résultat final de la chaîne. Une erreur se trouve plus facilement à l’étape où elle est apparue.",
  ],
  quiz: [
    {
      q: "Les étapes de la tâche sont toujours les mêmes. Que choisissez-vous ?",
      options: ["Un système multi-agents", "Un agent autonome de niveau 3", "Un workflow"],
      correct: 2,
      why: "Un chemin fixe est moins cher, plus fiable et plus facile à vérifier.",
    },
    {
      q: "Qui exécute la fonction lors d’un appel d’outil ?",
      options: ["L’application", "Le modèle", "L’utilisateur"],
      correct: 0,
      why: "Le modèle ne fait que formuler la demande d’appel.",
    },
    {
      q: "L’agent tourne en rond et dépense de l’argent. Que manque-t-il ?",
      options: [
        "Un modèle plus puissant",
        "Une limite d’étapes et une condition d’arrêt",
        "Un second agent critique",
      ],
      correct: 1,
      why: "Une boucle sans limites ne s’arrêtera pas d’elle-même. On fixe d’abord une limite et une condition d’arrêt.",
    },
    {
      q: "L’assistant prépare l’exercice suivant de l’élève, et le professeur l’envoie d’un bouton. Quel est ce niveau ?",
      options: [
        "Niveau 1 : ne fait que proposer",
        "Niveau 3 : autonome dans des limites",
        "Niveau 2 : exécutant avec confirmation",
      ],
      correct: 2,
      why: "L’IA prépare l’action, mais la décision finale reste à une personne.",
    },
    {
      q: "Les réponses doivent s’appuyer sur la carte des erreurs de l’école, et la carte change. Qu’est-ce qui convient ?",
      options: [
        "Le RAG : trouver les règles et les insérer dans la requête",
        "Réentraîner le modèle sur les règles (fine-tuning)",
        "Dire une fois les règles au modèle dans un chat",
      ],
      correct: 0,
      why: "Le RAG prend les documents à jour à chaque requête, et le modèle n’a pas besoin de changer.",
    },
    {
      q: "En quoi l’agent de codage diffère-t-il de votre prototype ?",
      options: [
        "En rien : c’est le même programme",
        "L’agent de codage écrit le code, tandis que le spécialiste utilise le prototype",
        "L’agent de codage ne fonctionne que dans un navigateur",
      ],
      correct: 1,
      why: "Ce sont des rôles différents. Le premier vous aide à construire ; le second résout le problème de l’utilisateur.",
    },
  ],
};
