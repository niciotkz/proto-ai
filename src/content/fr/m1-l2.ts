import type { Lesson } from "../types";

// Version française de la leçon 2 (src/content/m1.ts). Même structure, mêmes nombres et mêmes réponses au quiz.
export const lesson2: Lesson = {
  id: "m1-l2",
  num: 2,
  title: "Énoncé du problème et analyse des analogues",
  hours: 2,
  goal: "Énoncer le problème sans solution et trouver un « espace blanc » parmi les analogues.",
  outcome:
    "Une fiche du problème, un Problem Statement, un HMW, une matrice de 5 à 10 analogues, un journal de recherche et 1 ou 2 espaces blancs.",
  theory: [
    {
      h: "Pourquoi cette leçon : comment ne pas résoudre le mauvais problème",
      figure: {
        kind: "contrast",
        title: "Les pièges et ce qui en protège",
        bad: "Comment un projet s’égare",
        good: "Ce que nous faisons dans cette leçon",
        rows: [
          ["« Les professeurs trouvent ça peu pratique »", "Une fiche avec des chiffres"],
          ["L’énoncé dit déjà « agent »", "Un Problem Statement sans solution"],
          ["« Il n’y a pas d’analogues »", "4 types d’analogues et un journal de recherche"],
          ["Nous perdons face à d’autres façons de faire", "Une matrice des analogues"],
          ["La différence n’intéresse personne", "Les trois conditions d’un espace blanc"],
        ],
      },
      p: [
        "Après les entretiens, vous avez des citations et des chiffres, mais pas encore d’énoncé clair ni de vision de ce à quoi vous faites concurrence. Sautez cette étape, et le projet part facilement sur une fausse piste : l’équipe résout la mauvaise tâche ou est sûre de n’avoir aucun concurrent.",
      ],
      table: {
        head: ["Ce qui tourne mal", "À quoi ça ressemble", "Ce qui vous protège dans cette leçon"],
        rows: [
          [
            "Le problème est décrit de façon floue",
            "« Les professeurs trouvent ça peu pratique » : on ne sait ni quoi améliorer ni comment le vérifier",
            "Une fiche avec des chiffres et un Problem Statement",
          ],
          [
            "La solution est choisie d’avance",
            "L’énoncé contient déjà « agent » ou « application »",
            "Un Problem Statement sans solution, et un HMW",
          ],
          [
            "Il semble n’y avoir aucun concurrent",
            "« Pas d’analogues », alors que les gens se débrouillent déjà d’une façon ou d’une autre",
            "4 types d’analogues et un journal de recherche",
          ],
          [
            "Le produit perd face à d’autres façons de faire",
            "Dans l’étude de CB Insights (101 start-up), 19 % citaient des concurrents plus forts comme raison",
            "Une matrice des analogues",
          ],
          [
            "Personne n’a besoin de la nouveauté",
            "Le produit est différent, mais la différence n’intéresse pas les gens",
            "Les trois conditions d’un espace blanc",
          ],
        ],
      },
      rule: "Le principal concurrent n’est souvent pas une autre start-up, mais la façon dont la personne se débrouille aujourd’hui : à la main, dans Excel ou pas du tout.",
      example:
        "Juicero vendait un presse-agrumes Wi-Fi à 400 dollars avec des sachets de fruits et de légumes et avait levé environ 120 millions de dollars. En avril 2017, des journalistes de Bloomberg ont montré que les sachets pouvaient être pressés à la main. Quatre mois plus tard, l’entreprise annonçait sa fermeture. Le principal analogue s’est révélé être les mains de l’acheteur.",
    },
    {
      h: "Ce que sont l’énoncé du problème et l’analyse des analogues",
      figure: {
        kind: "formula",
        title: "Comment l’un découle de l’autre",
        parts: [
          { label: "Fiche", value: "Les résultats des entretiens" },
          { label: "Problem Statement", value: "Le problème en une phrase" },
          { label: "HMW", value: "Une question « Comment pourrions-nous… »" },
          { label: "Analogues", value: "Toutes les façons de faire actuelles" },
          { label: "Matrice", value: "Comparaison selon des critères" },
          { label: "Espace blanc", value: "La base de la nouveauté" },
        ],
      },
      p: [
        "L’énoncé du problème est une description exacte de qui perd quoi et quand. L’analyse des analogues compare toutes les façons dont les gens résolvent ce problème aujourd’hui. Ensemble, ils répondent à deux questions : qu’est-ce qui fait mal exactement, et en quoi votre solution pourrait être meilleure.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Fiche du problème",
            "Tous les résultats des entretiens sur une page",
            "Montre ce qui est prouvé et ce qui reste une supposition",
          ],
          [
            "Problem Statement",
            "Le problème en une phrase, sans solution",
            "Vous empêche de choisir la solution d’avance",
          ],
          [
            "HMW",
            "Une question « Comment pourrions-nous… » avec plusieurs réponses possibles",
            "Ouvre des options au lieu de la première idée",
          ],
          [
            "Analogue",
            "Toute façon de faire face au problème aujourd’hui, même manuelle",
            "Montre à quoi vous serez comparé",
          ],
          [
            "Matrice des analogues",
            "Un tableau : les analogues en lignes, les critères importants pour les gens en colonnes",
            "Compare les options sur des faits, pas sur la publicité",
          ],
          [
            "Espace blanc",
            "Quelque chose d’important que les analogues ne font pas ou font mal",
            "La base de la nouveauté de votre projet",
          ],
        ],
      },
    },
    {
      h: "Par où commencer : les 5 étapes de cette leçon",
      figure: {
        kind: "route",
        title: "Le parcours de la leçon : 70 minutes",
        items: [
          { title: "Les résultats sur une page", result: "Fiche du problème", tag: "15 min" },
          {
            title: "Une phrase et une question",
            result: "Problem Statement, HMW",
            tag: "10 min",
          },
          { title: "Chercher les façons de faire", result: "Journal de recherche", tag: "20 min" },
          { title: "Comparaison", result: "Matrice des analogues", tag: "15 min" },
          { title: "Ce qui manque", result: "1 ou 2 espaces blancs", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous transformez les résultats bruts des entretiens en un énoncé clair et en une carte de ce à quoi vous faites concurrence. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Rassembler les résultats des entretiens sur une page",
            "15 minutes",
            "Une fiche du problème",
          ],
          [
            "2",
            "Écrire le problème en une phrase et le transformer en question",
            "10 minutes",
            "Un Problem Statement et un HMW",
          ],
          [
            "3",
            "Chercher toutes les façons dont le problème est résolu aujourd’hui",
            "20 minutes",
            "Un journal de recherche",
          ],
          [
            "4",
            "Comparer ces façons de faire sur des critères importants",
            "15 minutes",
            "Une matrice des analogues",
          ],
          [
            "5",
            "Trouver ce qui manque aux gens",
            "10 minutes",
            "1 ou 2 espaces blancs avec des citations",
          ],
        ],
      },
      rule: "Partez des comptes rendus des 3 entretiens de la leçon 1. À la maison, montrez l’énoncé à un répondant et comparez 2 analogues sur un même exemple.",
    },
    {
      h: "Étape 1. Rassemblez les résultats dans une fiche du problème",
      figure: {
        kind: "equation",
        title: "Le coût du problème pour un professeur",
        caption:
          "Fréquence × temps par cas × nombre de personnes ; en argent — heures × coût d’une heure.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "40 min", label: "par lot" },
          { value: "12", label: "lots par semaine" },
          { value: "8 h", label: "par semaine" },
          { value: "5 000 ₸", label: "coût d’une heure" },
          { value: "40 000 ₸", label: "perdus par semaine" },
        ],
      },
      p: [
        "Pourquoi : après les entretiens, vous avez des citations et des chiffres épars. La fiche montre ce qui est déjà prouvé et ce qui reste une supposition, et toutes les étapes suivantes reposent sur elle.",
        "La fiche rassemble les résultats des entretiens sur une page. Chaque chiffre doit avoir une source : un entretien, une mesure ou un document. Si un chiffre est votre estimation, dites-le.",
      ],
      table: {
        head: ["Champ", "Cas fil rouge"],
        rows: [
          [
            "Qui souffre",
            "Un professeur de mathématiques de 7e à 9e année qui corrige les solutions écrites des élèves",
          ],
          [
            "Situation",
            "Quand les élèves rendent des solutions écrites, le professeur doit trouver l’étape où le raisonnement s’est cassé, comprendre la cause et choisir l’exercice suivant",
          ],
          [
            "Comment on fait aujourd’hui",
            "Lit la solution à côté d’une solution modèle et d’un tableau des erreurs typiques, montre les cas difficiles à un méthodologue expérimenté",
          ],
          [
            "Pertes",
            "40 minutes × 12 lots = 8 heures par semaine (selon leurs dires, 3 entretiens). Dans environ 1 lot sur 10, une seconde vérification trouve une cause d’erreur manquée (selon leurs dires, entretiens 1 et 3)",
          ],
          [
            "Cause profonde",
            "La carte des erreurs typiques n’est écrite nulle part ; la vérification automatique voit la réponse, pas le raisonnement",
          ],
          [
            "Preuves",
            "3 entretiens, 2 exemples du processus. « La vérification automatique met une croix, et je relis quand même la solution de mes propres yeux » (entretien 2)",
          ],
          [
            "Réussite : avant → après",
            "40 minutes par lot → nettement moins, sans plus d’oublis qu’aujourd’hui. Les chiffres exacts viendront avec l’hypothèse (leçon 3)",
          ],
        ],
      },
      rule: "Comptez les pertes ainsi : fréquence × temps par cas × nombre de personnes. En argent — heures × coût d’une heure. Dans le cas : 8 heures × 5 000 ₸ = 40 000 ₸ par semaine et par professeur.",
    },
    {
      h: "Étape 2. Écrivez le problème en une phrase (Problem Statement)",
      figure: {
        kind: "formula",
        title: "Le Problem Statement décomposé",
        parts: [
          { label: "Qui", value: "Un professeur de mathématiques" },
          { label: "Quand", value: "En corrigeant des solutions écrites" },
          {
            label: "Ce qui gêne",
            value: "Cherche à la main où le raisonnement s’est cassé",
          },
          { label: "Conséquence", value: "40 minutes pour 10 copies et 1 oubli sur 10" },
        ],
      },
      p: [
        "Pourquoi : une seule phrase vous oblige à choisir l’essentiel. Si le problème ne tient pas en une phrase, vous ne comprenez pas encore ce que vous résolvez exactement.",
        "Le problème en une phrase : qui → quand → ce qui gêne → conséquence. Il ne doit contenir aucune solution : dès qu’une solution apparaît, vous cessez de comparer les options et choisissez la vôtre d’avance. Vérifiez l’énoncé :",
      ],
      list: [
        "Aucun mot de solution : IA, agent, bot, application, plateforme, automatiser.",
        "Il y a un chiffre vérifiable.",
        "Un répondant qui le lit dira : « Oui, c’est bien moi. »",
      ],
      table: {
        head: ["Mauvais", "Ce qui ne va pas"],
        rows: [
          [
            "« Il faut un agent IA pour vérifier les travaux »",
            "C’est une solution ; il n’y a pas de perte",
          ],
          [
            "« Les professeurs n’ont pas de système pratique »",
            "Une solution déguisée : l’absence de système n’est pas encore une perte",
          ],
          [
            "« Les professeurs passent beaucoup de temps à vérifier »",
            "Pas de situation ni de chiffres ; impossible à vérifier",
          ],
        ],
      },
      example:
        "En corrigeant des solutions écrites, un professeur de mathématiques cherche à la main où le raisonnement de chaque élève s’est cassé, passe environ 40 minutes par lot de 10 copies et, dans environ 1 cas sur 10, manque la cause d’une erreur.",
    },
    {
      h: "Étape 2. Transformez le problème en question (HMW)",
      figure: {
        kind: "outcomes",
        title: "Quelle question HMW convient",
        items: [
          {
            title: "Trop étroite",
            text: "« Comment ajouter un bouton de vérification dans Word ? » — la solution est déjà choisie",
            tone: "stop",
          },
          {
            title: "Trop large",
            text: "« Comment améliorer le travail des professeurs ? » — le résultat est invérifiable",
            tone: "stop",
          },
          {
            title: "Convient",
            text: "« Comment pourrions-nous réduire le temps de correction sans manquer plus de causes d’erreurs ? »",
            tone: "go",
          },
        ],
      },
      p: [
        "Pourquoi : un problème décrit ce qui ne va pas, et une question ouvre des façons d’améliorer les choses. La technique How Might We a été utilisée pour la première fois par Min Basadur chez Procter & Gamble dans les années 1970, puis diffusée par l’agence de design IDEO.",
        "« Comment pourrions-nous… » transforme le problème en une question à plusieurs réponses. Elle vous protège de la première idée qui vient à l’esprit. Écrivez 3 à 5 variantes et choisissez-en une.",
      ],
      table: {
        head: ["Formulation", "Évaluation"],
        rows: [
          [
            "Comment ajouter un bouton de vérification dans Word ?",
            "Trop étroite : la solution est déjà choisie",
          ],
          [
            "Comment améliorer le travail des professeurs ?",
            "Trop large : le résultat est invérifiable",
          ],
          [
            "Comment pourrions-nous réduire le temps de correction sans augmenter le nombre de causes d’erreurs manquées ?",
            "Convient : il y a un objectif et une contrainte, et plusieurs réponses",
          ],
        ],
      },
    },
    {
      h: "Étape 3. Comprenez ce qui compte comme analogue",
      figure: {
        kind: "cards",
        title: "4 types d’analogues",
        items: [
          {
            title: "Direct",
            text: "Un produit conçu exactement pour cette tâche",
            note: "Un tuteur IA étranger",
          },
          {
            title: "Indirect",
            text: "Un outil général adapté à la tâche",
            note: "Vérification automatique, chat IA",
          },
          {
            title: "Manuel",
            text: "Votre propre processus ou le travail de quelqu’un",
            note: "Excel, un collègue méthodologue",
          },
          {
            title: "Ne rien faire",
            text: "Ne rien changer et accepter les pertes",
            note: "Regarder seulement la réponse",
          },
        ],
      },
      p: [
        "Pourquoi : un analogue, c’est toute façon de résoudre le problème aujourd’hui, pas seulement un produit similaire. Si vous ne vous comparez qu’aux services, vous manquerez le principal rival : l’habitude.",
        "L’utilisateur ne vous compare pas au marché, mais à ce qu’il fait aujourd’hui. Souvent, le principal concurrent est l’Excel habituel ou la décision de ne rien changer. C’est pourquoi la matrice doit inclure au moins 3 des 4 types d’analogues.",
      ],
      table: {
        head: ["Type", "Ce que c’est", "Dans le cas fil rouge"],
        rows: [
          [
            "Direct",
            "Un produit conçu exactement pour cette tâche",
            "Un tuteur IA de mathématiques étranger",
          ],
          [
            "Indirect",
            "Un outil général adapté à la tâche",
            "Vérification automatique des tests selon un corrigé, un chat IA généraliste",
          ],
          [
            "Manuel",
            "Votre propre processus ou le travail de quelqu’un",
            "Un tableau des erreurs typiques dans Excel, un collègue méthodologue",
          ],
          [
            "Ne rien faire",
            "Ne rien changer et accepter les pertes",
            "Regarder seulement la réponse, sans lire le raisonnement",
          ],
        ],
      },
    },
    {
      h: "Étape 3. Cherchez des analogues dans différentes sources",
      figure: {
        kind: "cards",
        title: "Cinq types de sources d’analogues",
        items: [
          {
            title: "Produits",
            text: "Moteurs de recherche, Product Hunt, G2",
            note: "Ce qui se vend",
          },
          {
            title: "Code et modèles",
            text: "GitHub, Hugging Face",
            note: "Ce qu’on peut construire",
          },
          {
            title: "Brevets",
            text: "PATENTSCOPE, Espacenet, NIIP",
            note: "Ce qui est déjà protégé",
          },
          { title: "Articles", text: "Google Scholar", note: "Ce qui a été testé" },
          {
            title: "Personnes",
            text: "Répondants et discussions professionnelles",
            note: "Ce qui est vraiment utilisé",
          },
        ],
      },
      p: [
        "Pourquoi : un seul moteur de recherche montre d’abord ce qui est bien promu. Les brevets, les articles et les conversations avec les gens trouvent ce qui n’est pas en première page.",
        "Écrivez au moins 5 requêtes en russe, en kazakh et en anglais : par tâche (« analyse des erreurs dans la solution d’un élève »), par rôle (« outils pour professeur de mathématiques »), par catégorie (« AI math tutor error diagnosis »). Puis vérifiez différents types de sources.",
      ],
      table: {
        head: ["Ce que nous cherchons", "Où"],
        rows: [
          ["Produits", "Moteurs de recherche, Product Hunt, G2, Capterra"],
          ["Code et modèles", "GitHub, Hugging Face"],
          [
            "Brevets",
            "WIPO PATENTSCOPE, Espacenet, Google Patents, les registres d’État du NIIP (Kazakhstan)",
          ],
          ["Articles", "Google Scholar"],
          [
            "Ce que les gens utilisent vraiment",
            "Répondants et discussions professionnelles : « Qu’avez-vous utilisé et pourquoi avez-vous arrêté ? »",
          ],
        ],
      },
      rule: "Arrêtez-vous quand vous avez vérifié au moins 3 types de sources et que 3 requêtes de suite n’ont apporté aucune nouvelle option.",
    },
    {
      h: "Étape 3. Tenez un journal de recherche",
      figure: {
        kind: "funnel",
        title: "Le journal de recherche du cas fil rouge",
        caption:
          "4 sources dans le journal ; 6 analogues sont entrés dans la matrice après vérification de leur site et de leur documentation.",
        items: [
          { value: 36, label: "trouvés avec 4 requêtes" },
          { value: 9, label: "correspondent à la tâche" },
          { value: 6, label: "entrés dans la matrice" },
        ],
      },
      p: [
        "Pourquoi : sans trace écrite, personne, vous compris, ne peut vérifier que vous avez vraiment cherché.",
        "« Il n’y a pas d’analogues » veut presque toujours dire « nous avons mal cherché » : sans journal, une telle conclusion n’est pas acceptée. Le journal montre où et comment vous avez cherché, pour que quelqu’un d’autre puisse refaire la recherche. Tenez-le au fur et à mesure : vous ne pourrez pas le reconstituer après coup.",
      ],
      table: {
        head: ["Date", "Source", "Requête", "Trouvés", "Pertinents", "Conclusion"],
        rows: [
          [
            "12.11",
            "Google",
            "разбор ошибок в решении ученика",
            "10",
            "2",
            "Applications d’entraînement et vérification automatique des réponses, pas d’analyse du raisonnement",
          ],
          [
            "12.11",
            "G2",
            "math error diagnosis software",
            "15",
            "3",
            "Analogues directs, interface en anglais",
          ],
          [
            "12.11",
            "Google Patents",
            "student reasoning error detection",
            "8",
            "1",
            "Une méthode proche ; russe et kazakh non mentionnés",
          ],
          [
            "12.11",
            "Entretiens 1 à 3",
            "« Qu’avez-vous utilisé ? »",
            "3",
            "3",
            "Un tableau des erreurs dans Excel, un collègue méthodologue, un chat IA généraliste",
          ],
        ],
      },
      rule: "N’ajoutez pas un analogue à la matrice avant d’avoir ouvert son site ou sa documentation : l’IA peut inventer aussi bien un produit qu’une fonctionnalité.",
    },
    {
      h: "Étape 4. Comparez les analogues dans une matrice",
      figure: {
        kind: "matrix",
        title: "La matrice des analogues du cas fil rouge",
        legend:
          "+ bien · ± en partie · − mal · ? impossible à vérifier. Aucune façon rapide ne voit la cause d’une erreur tout en préservant la confidentialité.",
        head: [
          "Analogue",
          "Rapidité",
          "Cause de l’erreur",
          "Russe et kazakh",
          "Carte des erreurs",
          "Confidentialité",
        ],
        rows: [
          { name: "Excel et relecture", cells: ["−", "+", "+", "±", "+"] },
          { name: "Collègue méthodologue", cells: ["−", "+", "+", "+", "+"] },
          { name: "Vérification par corrigé", cells: ["+", "−", "+", "−", "+"] },
          { name: "Tuteur IA étranger", cells: ["+", "+", "?", "±", "±"] },
          { name: "Chat IA généraliste", cells: ["±", "±", "+", "−", "−"] },
          { name: "Seulement la réponse", cells: ["+", "−", "+", "−", "+"] },
        ],
      },
      p: [
        "Pourquoi : une liste de noms n’explique rien. Un tableau met toutes les façons de faire sur un pied d’égalité et montre qui est fort en quoi.",
      ],
      list: [
        "5 à 10 lignes pour les analogues, 4 à 7 colonnes pour les critères.",
        "Prenez les critères dans les entretiens : ce que les gens ont jugé important. Ne les choisissez pas pour qu’ils conviennent à votre idée.",
        "Notes : « + » bien, « ± » en partie, « − » mal, « ? » impossible à vérifier. Chaque note a une source : vérifié par nous, documentation, avis.",
        "Faites tourner les 2 analogues les plus forts sur le même exemple synthétique : vous les comparez ainsi en pratique, pas d’après leur publicité.",
      ],
      table: {
        head: [
          "Analogue",
          "Rapidité",
          "Cause de l’erreur",
          "Russe et kazakh",
          "Carte des erreurs",
          "Confidentialité",
        ],
        rows: [
          ["Un tableau des erreurs dans Excel et la relecture", "−", "+", "+", "±", "+"],
          ["Collègue méthodologue", "−", "+", "+", "+", "+"],
          ["Vérification automatique par corrigé", "+", "−", "+", "−", "+"],
          ["Tuteur IA étranger", "+", "+", "?", "±", "±"],
          ["Chat IA généraliste", "±", "±", "+", "−", "−"],
          ["Regarder seulement la réponse", "+", "−", "+", "−", "+"],
        ],
      },
    },
    {
      h: "Étape 5. Trouvez l’« espace blanc » : trois conditions",
      figure: {
        kind: "venn",
        title: "L’espace blanc est là où trois conditions se rejoignent",
        center: "Espace blanc",
        items: [
          { title: "Faible chez tous", text: "Aucun analogue ne le couvre" },
          {
            title: "Important pour les gens",
            text: "Au moins 2 répondants l’ont dit d’eux-mêmes, avec des citations",
          },
          { title: "À votre portée", text: "Réalisable et testable pendant le cours" },
        ],
      },
      p: [
        "Pourquoi : un espace blanc indique en quoi votre projet pourrait être plus utile que l’existant. La déclaration de nouveauté se construit ensuite sur lui.",
        "Un espace blanc, c’est ce que les analogues ne font pas ou font mal. Ce peut être un critère ou une combinaison. Tout manque n’est pas une opportunité, alors vérifiez trois conditions :",
      ],
      list: [
        "Faible chez tous : aucun analogue ne le couvre.",
        "Important pour les gens : au moins 2 répondants l’ont dit d’eux-mêmes, et il y a des citations.",
        "À votre portée : il peut être réalisé et testé pendant le cours.",
      ],
      rule: "Posez la question qui dérange : pourquoi cet espace est-il encore vide ? Peut-être le marché est-il petit, la tâche plus difficile qu’il n’y paraît, ou personne n’en a besoin. Notez la réponse comme un risque et testez-la lors de l’expérimentation.",
      example:
        "Dans la matrice ci-dessus, les façons rapides soit ne voient pas la cause d’une erreur, soit ignorent la carte des erreurs et envoient le travail à un service extérieur, et celles qui prennent tout cela en compte sont lentes. Citations : « On ne peut pas coller une copie dans un chat, il y a le nom et la classe de l’enfant » (entretien 2) ; « Il y a un seul manuel, mais chaque classe fait ses propres erreurs » (entretien 3).",
    },
  ],
  terms: [
    ["Problem Statement", "Qui → quand → ce qui gêne → conséquence, sans solution"],
    [
      "Fiche du problème",
      "Qui souffre, la situation, comment on fait aujourd’hui, les pertes chiffrées, la cause, les preuves, la réussite",
    ],
    [
      "HMW",
      "How Might We — une question « Comment pourrions-nous… » qui admet plusieurs solutions",
    ],
    [
      "Analogue",
      "Toute façon de résoudre le problème aujourd’hui, y compris le travail manuel et l’inaction",
    ],
    [
      "Matrice des analogues",
      "5 à 10 analogues × 4 à 7 critères issus des entretiens ; chaque note a une source",
    ],
    [
      "« Espace blanc »",
      "Ce que les analogues ne font pas ou font mal et qui compte pour les gens ; la base de la nouveauté",
    ],
    [
      "Journal de recherche",
      "Où vous avez cherché, avec quelles requêtes, quand, et ce que vous avez trouvé",
    ],
  ],
  templates: [
    {
      name: "Fiche du problème",
      body: "Qui souffre : [rôle]\nSituation : quand [condition], il doit [tâche]\nComment on fait aujourd’hui : [étapes, outils]\nPertes : [chiffres et source de chacun]\nCause profonde : [d’après les 5 pourquoi]\nPreuves : [N entretiens, citations]\nRéussite : avant [valeur] → après [valeur]",
    },
    {
      name: "Problem Statement",
      body: "[Qui], quand [situation], [comment il fait aujourd’hui], perd [chiffre : temps, argent, qualité] et, en conséquence, [conséquence].",
    },
    {
      name: "Journal de recherche",
      body: "Date | Source | Requête | Trouvés | Pertinents | Conclusion",
    },
    {
      name: "Matrice des analogues",
      body: "Analogue | Type | Critère 1 | Critère 2 | Critère 3 | Critère 4 | Critère 5 | Source des notes\nNotes : + bien, ± en partie, − mal, ? impossible à vérifier",
    },
    {
      name: "Prompt : trouver des analogues",
      body: "Problème : [Problem Statement].\nPropose 15 requêtes de recherche en russe, en kazakh et en anglais : par tâche, par rôle et par catégorie de produit. Puis indique quelles façons directes, indirectes et manuelles de le résoudre méritent d’être vérifiées. Ne cite pas un produit si tu n’es pas sûr qu’il existe. Je vérifierai moi-même chaque option.",
    },
  ],
  practice: {
    title: "Fiche, matrice, journal",
    minutes: 70,
    steps: [
      "Étape 1. Remplissez la fiche du problème avec les chiffres et les citations des entretiens. Indiquez la source à côté de chaque chiffre. (15 min)",
      "Étape 2. Écrivez un Problem Statement et vérifiez-le selon les 3 points. Écrivez 3 variantes de HMW et choisissez-en une. (10 min)",
      "Étape 3. Écrivez 5 requêtes, cherchez dans au moins 3 types de sources et tenez le journal au fur et à mesure. (20 min)",
      "Étape 4. Construisez la matrice : au moins 5 analogues de 3 types et 5 critères issus des entretiens. Indiquez la source des notes. (15 min)",
      "Étape 5. Dégagez 1 ou 2 espaces blancs, vérifiez les 3 conditions, appuyez-les sur des citations et expliquez pourquoi cet espace est vide. (10 min)",
    ],
    deliverable:
      "Une fiche du problème, un Problem Statement, un HMW, une matrice des analogues et un journal de recherche.",
  },
  homework: [
    "Étape 4. Faites tourner les 2 analogues les plus forts sur un même exemple synthétique et affinez les notes de la matrice.",
    "Étape 2. Montrez le Problem Statement à l’un des répondants. S’il ne reconnaît pas sa situation, corrigez la formulation.",
  ],
  checklist: [
    "Chaque chiffre de la fiche a une source ; les estimations sont signalées.",
    "Le Problem Statement ne contient pas de solution et contient un chiffre vérifiable.",
    "Le HMW admet plus d’une solution.",
    "La matrice compte au moins 5 analogues de 3 types, dont une façon manuelle ou l’inaction.",
    "Les critères viennent des entretiens ; chaque note a une source.",
    "Le journal indique la date, la source, la requête et la conclusion ; au moins 3 types de sources ont été vérifiés.",
    "L’espace blanc remplit les 3 conditions et s’appuie sur au moins 2 citations.",
  ],
  mistakes: [
    "Écrire « il n’y a pas d’analogues ». En général, cela signifie que vous n’avez cherché que des services ou utilisé une seule requête.",
    "Se comparer uniquement aux services d’IA. Ajoutez le travail manuel et l’inaction.",
    "Choisir des critères qui conviennent à votre idée. Prenez-les dans les entretiens.",
    "Indiquer des pertes sans chiffres ni sources.",
    "Faire confiance sans vérifier à une liste d’analogues fournie par l’IA : elle peut inventer aussi bien un produit qu’une fonctionnalité.",
  ],
  quiz: [
    {
      q: "Lequel de ces énoncés est un Problem Statement correct ?",
      options: [
        "Les recruteurs ont besoin d’un agent IA qui trie les CV tout seul et fait gagner des heures de travail",
        "Un recruteur passe 2 heures par jour au premier tri des CV et laisse passer de bons candidats",
        "Les recruteurs n’ont pas de système de sélection pratique, donc la qualité du recrutement en souffre",
      ],
      correct: 1,
      why: "Il contient qui, la situation, la perte et la conséquence, et aucune solution. « Pas de système » est une solution déguisée.",
    },
    {
      q: "Quelle formulation HMW convient le mieux ?",
      options: [
        "Comment pourrions-nous intégrer un agent IA au système de recrutement ?",
        "Comment pourrions-nous rendre le travail des recruteurs meilleur et plus efficace ?",
        "Comment pourrions-nous réduire le temps du premier tri sans perdre de bons candidats ?",
      ],
      correct: 2,
      why: "Il y a un objectif et une contrainte, et plusieurs réponses sont possibles. La variante avec l’agent a déjà choisi la solution, et « meilleur et plus efficace » est invérifiable.",
    },
    {
      q: "Les répondants n’utilisent aucun service et font tout à la main. Que met-on dans la matrice ?",
      options: [
        "Le travail manuel et les autres façons de faire que vous avez trouvées",
        "Rien : pas de services, donc pas d’analogues",
        "Uniquement des services étrangers qu’ils n’utilisent pas",
      ],
      correct: 0,
      why: "Le travail manuel est aussi un analogue, et c’est à lui que l’utilisateur vous comparera en premier.",
    },
    {
      q: "Vous avez vérifié une seule requête Google et rien trouvé. Pouvez-vous écrire « il n’y a pas d’analogues » ?",
      options: [
        "Oui, si vous indiquez la date de la recherche",
        "Non : il faut différentes requêtes, différents types de sources et un journal",
        "Oui, si aucun des répondants n’a cité d’analogue",
      ],
      correct: 1,
      why: "Une seule requête ne prouve rien. La conclusion n’est acceptée que si la recherche peut être refaite à partir du journal.",
    },
    {
      q: "Tous les analogues sont faibles sur un critère, mais aucun répondant ne l’a mentionné. Est-ce un espace blanc ?",
      options: [
        "Pas encore : son importance pour les gens n’est pas confirmée",
        "Oui : tous les analogues sont faibles sur ce critère",
        "Oui, si ce critère est facile à réaliser",
      ],
      correct: 0,
      why: "Un manque ne devient une opportunité que s’il compte pour les gens. Retournez voir les répondants et interrogez-les sur des cas où cela les a gênés.",
    },
    {
      q: "Un chat IA a produit 10 analogues avec la description de leurs fonctionnalités. Et ensuite ?",
      options: [
        "Reporter la liste dans la matrice : c’est plus rapide",
        "Ne garder que ceux qui semblent convaincants",
        "Ouvrir le site de chacun, vérifier les fonctionnalités et le noter dans le journal",
      ],
      correct: 2,
      why: "Un modèle peut inventer aussi bien un produit qu’une fonctionnalité. Seul ce que vous avez vérifié entre dans la matrice.",
    },
  ],
};
