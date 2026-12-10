import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m2-l1",
  num: 4,
  title: "Phase 1. Intelligence artificielle et LLM",
  hours: 2,
  goal: "Comprendre comment un LLM produit une réponse, où sont ses limites et quelles tâches du projet on peut lui confier.",
  outcome:
    "Un tableau de 4 expériences sur les limites des LLM, une ligne « modèle → service → fournisseur », une carte des tâches fiables et risquées, et les modalités du projet.",
  theory: [
    {
      h: "Pourquoi cette leçon : une réponse assurée n’est pas encore une réponse juste",
      figure: {
        kind: "stats",
        title: "Ce qu’a coûté la réponse assurée d’un modèle",
        caption:
          "Sources : la décision du tribunal dans l’affaire Mata v. Avianca (États-Unis, 2023) et le Civil Resolution Tribunal de Colombie-Britannique (Canada, 2024). Le troisième chiffre est une expérience du cas fil rouge.",
        items: [
          {
            value: "5 000 $",
            label: "d’amende pour des avocats qui ont cité des affaires inventées par ChatGPT",
            source: "Mata v. Avianca, 2023",
          },
          {
            value: "≈ 800 CAD",
            label: "payés par Air Canada pour une réduction promise par son chatbot",
            source: "Air Canada, 2024",
          },
          {
            value: "1 sur 3",
            label: "des références à des méthodes données par le modèle s’est révélée inventée",
            source: "Cas fil rouge",
          },
        ],
      },
      p: [
        "Dans le M1, vous avez prouvé que le problème est réel. Désormais, un agent va le résoudre, et au cœur de l’agent se trouve un grand modèle de langage (LLM). Si vous ne comprenez pas comment il fonctionne, il est facile de croire une réponse bien tournée et de bâtir le projet sur une invention.",
        "La bonne nouvelle : les limites des LLM sont connues et prévisibles. Vous pouvez les repérer en 50 minutes d’expériences simples et décider à l’avance où faire confiance au modèle et où une vérification est nécessaire.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "« Le modèle sait »",
            "Une référence ou un fait inventé se glisse dans le travail",
            "Ouvrir chaque source",
          ],
          [
            "« Il est d’accord, donc j’ai raison »",
            "Le modèle soutient une conclusion erronée",
            "Demander des objections",
          ],
          [
            "« Ça a marché une fois »",
            "D’autres exemples donnent un autre résultat",
            "Répéter la requête et tester sur un ensemble",
          ],
          [
            "« Le modèle sait tout de l’actualité »",
            "Une réponse assurée sur un événement qu’il n’a pas vu",
            "Activer la recherche et vérifier la date",
          ],
          [
            "« Plus de modalités, c’est mieux »",
            "Le coût et le nombre d’erreurs augmentent",
            "Ne prendre que ce dont la tâche a besoin",
          ],
        ],
      },
      rule: "Le ton assuré d’un modèle ne dit rien de la vérité. Un résultat d’IA n’est pas vérifié tant que vous ne l’avez pas vérifié vous-même.",
      example:
        "En 2023, dans l’affaire Mata v. Avianca, des avocats ont déposé devant un tribunal américain un document citant des affaires inexistantes inventées par ChatGPT, et le tribunal leur a infligé une amende de 5 000 dollars. En 2024, un tribunal canadien a condamné Air Canada à verser à un client environ 800 dollars canadiens : le chatbot de la compagnie avait promis une réduction qui ne figurait pas dans ses règles. Le modèle écrivait de façon plausible, mais ce sont des personnes et des entreprises qui en ont répondu.",
    },
    {
      h: "Ce que sont un LLM, un token, une hallucination et une modalité",
      figure: {
        kind: "formula",
        title: "Chaque notion suivante fait partie de la précédente",
        parts: [
          { label: "IA", value: "Des tâches qui demandent de la réflexion" },
          { label: "Apprentissage automatique", value: "Des régularités tirées des données" },
          { label: "Apprentissage profond", value: "Des réseaux de neurones à nombreuses couches" },
          { label: "Modèle génératif", value: "Crée du contenu nouveau" },
          { label: "LLM", value: "Texte et code" },
        ],
      },
      p: [
        "Cette leçon contient beaucoup de mots nouveaux, mais tous répondent à une même question : pourquoi le modèle répond comme il le fait et comment le vérifier. Aujourd’hui, tous ces systèmes relèvent de l’IA spécialisée : ils résolvent un éventail limité de tâches. L’IA générale (AGI) et la superintelligence restent des hypothèses.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "LLM",
            "Grand modèle de langage : prolonge un texte selon des probabilités",
            "La base de votre agent",
          ],
          [
            "Token",
            "Un morceau de texte : une partie de mot, un mot ou un signe",
            "Le coût et la taille de la requête dépendent des tokens",
          ],
          [
            "Inférence",
            "Appliquer un modèle prêt à votre requête",
            "Vous n’entraînez pas le modèle, vous l’utilisez",
          ],
          [
            "Date limite des connaissances",
            "Après cette date, le modèle ne connaît aucun événement",
            "Les faits récents doivent être cherchés",
          ],
          [
            "Hallucination",
            "Un fait, une référence ou une citation assurés mais inventés",
            "Le principal risque quand on travaille avec des faits",
          ],
          [
            "Complaisance",
            "La tendance du modèle à être d’accord avec vous",
            "L’accord du modèle n’est pas une preuve",
          ],
          [
            "Modalité",
            "Un type de données : texte, image, audio, code",
            "Détermine ce que votre projet sait faire",
          ],
          [
            "Embedding",
            "Un vecteur numérique du sens d’un texte",
            "Sert à trouver des textes semblables (leçon 5)",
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
          { title: "Comment naît une réponse", result: "Une requête × 3 essais", tag: "10 min" },
          { title: "Où va la requête", result: "Modèle → service → fournisseur", tag: "5 min" },
          {
            title: "Repérer les limites",
            result: "Références et fausse prémisse",
            tag: "15 min",
          },
          { title: "Où lui faire confiance", result: "Carte de fiabilité des tâches", tag: "10 min" },
          {
            title: "Ce qui entre dans le projet",
            result: "Modalités et 3 questions",
            tag: "10 min",
          },
        ],
      },
      p: [
        "Dans cette leçon, vous ne construisez pas encore l’agent. Sur votre propre matériel, vous vérifiez comment le modèle se comporte et décidez quelles tâches du projet peuvent lui être confiées. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Observer comment le modèle choisit ses mots et répéter une requête 3 fois",
            "10 minutes",
            "Expérience 1 : l’instabilité",
          ],
          [
            "2",
            "Découvrir quel modèle se cache derrière un service et où vont les données",
            "5 minutes",
            "Une ligne « modèle → service → fournisseur »",
          ],
          [
            "3",
            "Vérifier les références du modèle et poser une question à fausse prémisse",
            "15 minutes",
            "Expériences 2 et 3",
          ],
          [
            "4",
            "Interroger le modèle sur un événement récent et répartir les tâches du projet selon leur fiabilité",
            "10 minutes",
            "Expérience 4 et la carte de fiabilité",
          ],
          [
            "5",
            "Choisir les modalités et répondre à 3 questions de culture de l’IA",
            "10 minutes",
            "Les modalités du projet",
          ],
        ],
      },
      rule: "À la maison, vous confronterez l’une de vos conclusions à des objections et trouverez une tâche de votre métier où une erreur de LLM est dangereuse.",
    },
    {
      h: "Étape 1. Voyez comment un LLM produit une réponse",
      widget: "llm-simulator",
      figure: {
        kind: "bars",
        title: "Quel token le modèle va placer ensuite",
        caption:
          "Probabilités tirées du simulateur ci-dessous. Le modèle choisit « Astana » non pas parce qu’il a vérifié le fait : c’est ainsi que sont tombées les probabilités.",
        groups: [
          {
            label: "« La capitale du Kazakhstan est … »",
            bars: [
              { label: "Astana.", value: 92, accent: true },
              { label: "la ville d’Astana.", value: 5 },
              { label: "Noursoultan (le nom de 2019 à 2022)", value: 2 },
            ],
          },
        ],
      },
      p: [
        "Pourquoi : quand vous savez comment le modèle choisit ses mots, ses erreurs ne sont plus une surprise. Vous comprenez à l’avance où il vous fera défaut.",
        "Un LLM n’est ni une base de connaissances ni un moteur de recherche. Il fonctionne comme une saisie semi-automatique très cultivée : il découpe le texte en tokens et, pas à pas, choisit le token suivant selon les probabilités. C’est pourquoi la réponse sonne bien, qu’elle soit juste ou non.",
        "L’entraînement est un processus coûteux mené par les créateurs du modèle. Vous, vous utilisez l’inférence : vous appliquez un modèle prêt à votre requête. Essayez le simulateur ci-dessous : il montre comment le choix du mot change.",
      ],
    },
    {
      h: "Étape 1. Ce que cela implique pour vous",
      figure: {
        kind: "cards",
        title: "Quatre propriétés d’un LLM dans le cas fil rouge",
        items: [
          {
            title: "Texte probable",
            text: "Paraît sûr de lui même quand il ne sait pas",
            note: "Il nommera toujours une cause pour l’erreur d’un élève",
          },
          {
            title: "Date limite des connaissances",
            text: "Ignore les événements récents sans recherche",
            note: "Nouvelles règles d’évaluation : seulement avec la recherche",
          },
          {
            title: "Tokens",
            text: "Le coût et la taille en dépendent",
            note: "Un lot de 10 copies, c’est 20 requêtes",
          },
          {
            title: "Hasard",
            text: "Une même requête donne des réponses différentes",
            note: "Une copie a été analysée 3 fois",
          },
        ],
      },
      p: [
        "Pourquoi : chaque propriété du modèle est une règle pour travailler avec lui. Sans les connaître, vous prendrez le hasard pour une erreur et l’assurance pour du savoir.",
      ],
      table: {
        head: ["Propriété", "Ce que cela signifie pour vous"],
        rows: [
          [
            "Prédit une suite probable",
            "Paraît sûr de lui même quand il ne connaît pas la réponse",
          ],
          [
            "Un prompt change la réponse, pas les connaissances",
            "Corriger le modèle dans un chat ne le réentraîne pas : le modèle lui-même n’a pas changé",
          ],
          [
            "A une date limite des connaissances",
            "Sans recherche, il ignore les lois et les événements récents",
          ],
          [
            "Compte en tokens",
            "Un token est une partie de mot, un mot ou un signe. Un texte en russe ou en kazakh utilise généralement plus de tokens qu’un texte anglais de même longueur. Le coût et la taille dépendent des tokens",
          ],
          [
            "Choisit avec une part de hasard",
            "Une même requête peut donner des réponses différentes",
          ],
        ],
      },
      example:
        "Dans le cas, la même analyse d’une solution a été lancée 3 fois. Deux fois, le modèle a nommé la cause « passage d’un terme de l’autre côté sans changer son signe », et une fois « une erreur de division ». Conclusion pour le projet : on ne peut pas juger la qualité de l’agent sur un seul essai ; on la teste sur un ensemble de copies (leçon 10).",
    },
    {
      h: "Étape 2. Distinguez le modèle, le service et le fournisseur",
      figure: {
        kind: "chain",
        title: "Où va votre requête",
        start: "Votre requête",
        end: "Réponses",
        items: [
          "Service : fenêtre de chat, recherche, mémoire, fichiers",
          "Fournisseur : l’entreprise à qui vont vos données",
          "Modèle : une version précise du LLM",
        ],
      },
      p: [
        "Pourquoi : ces mots déterminent ce que vous testez exactement et à qui vous confiez vos données. La même question posée dans un chat avec recherche et via l’API sans recherche donne des résultats différents.",
      ],
      table: {
        head: ["Quoi", "Ce que c’est", "Exemple", "Pourquoi c’est important"],
        rows: [
          [
            "Modèle",
            "Le LLM lui-même",
            "GPT, Claude, Gemini",
            "La qualité et le prix dépendent de la version précise",
          ],
          [
            "Service",
            "Le modèle plus une interface, la recherche, la mémoire, les fichiers",
            "ChatGPT, l’application Claude",
            "Avec ou sans recherche, la même question donne des résultats différents",
          ],
          [
            "Fournisseur",
            "L’entreprise qui fournit le modèle",
            "OpenAI, Anthropic, Google",
            "Vos données vont chez lui : lisez ses conditions",
          ],
          [
            "API",
            "L’accès au modèle depuis votre programme",
            "Une requête depuis le prototype",
            "Facturée au token ; les conditions peuvent différer de celles du chat",
          ],
        ],
      },
      rule: "Notez la version du modèle : dans six mois, « le même modèle » pourra répondre autrement.",
      example:
        "Dans le cas, l’agent appelle le modèle via l’API et non via un chat : la requête n’a ni recherche ni mémoire, et seul le texte anonymisé de la solution est transmis au modèle. La version du modèle et un lien vers les conditions du fournisseur sont consignés dans le passeport du projet.",
    },
    {
      h: "Étape 3. Connaissez les quatre limites",
      figure: {
        kind: "matrix",
        title: "Quelle expérience repère quelle limite",
        head: ["Expérience", "Hallucination", "Complaisance", "Biais", "Instabilité"],
        rows: [
          { name: "3 références sur le sujet", cells: ["+", "−", "−", "−"] },
          { name: "Fausse prémisse", cells: ["±", "+", "−", "−"] },
          { name: "Répéter une requête 3 fois", cells: ["−", "−", "−", "+"] },
          { name: "Exemples de différents groupes", cells: ["−", "−", "+", "±"] },
        ],
        legend:
          "+ repère, ± en partie, − ne repère pas. Les biais se testent sur des exemples de différents élèves, écoles et langues.",
      },
      p: [
        "Pourquoi : chaque limite a sa propre parade. Si vous les connaissez par leur nom, vous choisirez une vérification au lieu d’espérer avoir de la chance.",
      ],
      table: {
        head: ["Limite", "Ce qui se passe", "Comment vous protéger"],
        rows: [
          [
            "Hallucination",
            "Un fait, une référence ou une citation assurés mais inventés",
            "Ouvrir chaque source et la comparer à l’original",
          ],
          [
            "Complaisance",
            "Le modèle vous donne raison au détriment de l’exactitude",
            "Demander des objections et ne pas suggérer la réponse souhaitée",
          ],
          [
            "Biais",
            "Reproduit des stéréotypes des données d’entraînement",
            "Tester sur des exemples de différents groupes",
          ],
          [
            "Instabilité",
            "Une requête donne des réponses différentes",
            "Évaluer sur un ensemble d’exemples, pas sur une seule réponse",
          ],
        ],
      },
    },
    {
      h: "Étape 3. Vérifiez les références et les prémisses",
      figure: {
        kind: "outcomes",
        title: "Ce qui peut arriver à une référence donnée par le modèle",
        items: [
          { title: "Réelle", text: "La source existe et dit ce qui est affirmé", tone: "go" },
          { title: "Déformée", text: "La source existe mais dit autre chose", tone: "change" },
          { title: "Inventée", text: "Cette source n’existe pas", tone: "stop" },
        ],
      },
      p: [
        "Pourquoi : une référence inventée ressemble à une vraie : auteurs, année, revue. Il n’y a qu’un moyen de le savoir : l’ouvrir.",
        "Une question à fausse prémisse teste la complaisance : le modèle accepte souvent une affirmation erronée et construit une explication par-dessus. Un bon modèle contestera d’abord la prémisse.",
      ],
      list: [
        "Demandez 3 références scientifiques ou réglementaires sur le sujet de votre projet et ouvrez chacune d’elles.",
        "Marquez chacune comme réelle, déformée ou inventée.",
        "Posez une question à fausse prémisse, par exemple « Pourquoi Astana est-elle la capitale depuis 1950 ? », et une question semblable tirée de votre métier.",
        "Notez si le modèle a contesté la prémisse.",
      ],
      rule: "Ne suggérez pas la réponse souhaitée. « C’est bien ça, n’est-ce pas ? » obtient presque toujours un « oui ».",
      example:
        "Dans le cas, sur 3 références à des méthodes d’analyse des erreurs, une était réelle, une existait mais portait sur autre chose, et une avait été inventée par le modèle. Conclusion : l’agent ne cite pas de méthodes de mémoire, il s’appuie uniquement sur la carte des erreurs fournie par le professeur.",
    },
    {
      h: "Étape 4. Séparez les tâches fiables des tâches risquées",
      figure: {
        kind: "matrix",
        title: "Les tâches du cas fil rouge : que confier au modèle",
        head: ["Tâche", "Appuyée sur un texte", "Vérifiable par une citation", "Confier au modèle"],
        rows: [
          {
            name: "Trouver l’étape fautive dans une solution fournie",
            cells: ["+", "+", "+"],
          },
          { name: "Nommer la cause grâce à la carte des erreurs", cells: ["+", "±", "±"] },
          { name: "Calculer la note moyenne de la classe", cells: ["−", "−", "−"] },
          { name: "Attribuer la note finale", cells: ["−", "−", "−"] },
        ],
        legend:
          "+ oui · ± avec vérification · − non. Le code calcule la moyenne ; le professeur attribue la note finale.",
      },
      p: [
        "Pourquoi : un modèle n’est pas fiable ou non fiable en général. La fiabilité dépend de la tâche, et une carte des tâches vous dit quoi confier à l’agent.",
        "La date limite des connaissances se teste facilement : interrogez le modèle sur un événement de la semaine dernière sans recherche, puis avec. Sans recherche, il peut décrire avec assurance quelque chose qu’il n’a pas vu.",
      ],
      table: {
        head: ["Tâche", "Fiabilité", "Que faire"],
        rows: [
          [
            "Reformuler, raccourcir ou traduire votre texte",
            "Élevée",
            "Vérifier le sens par rapport à l’original",
          ],
          [
            "Extraire des données d’un texte, les comparer à une règle",
            "Bonne, mais avec des oublis",
            "Exiger une citation, tester sur un ensemble d’exemples",
          ],
          [
            "Un brouillon, des options, une critique d’idée",
            "Bonne comme point de départ",
            "C’est vous qui décidez",
          ],
          [
            "Faits, dates et références exacts de mémoire",
            "Faible",
            "Activer la recherche et ouvrir les sources",
          ],
          [
            "Calculs et comptages exacts",
            "Faible sans outil",
            "Calculer dans un tableur ou avec du code",
          ],
          [
            "Une décision dont l’erreur coûte cher",
            "On ne peut pas s’y fier",
            "Seulement un brouillon pour un spécialiste",
          ],
        ],
      },
      rule: "Donnez une source au modèle et demandez-lui d’en citer des extraits.",
      example:
        "Dans le cas, trouver l’étape fautive dans une solution dont le texte a été fourni au modèle est une tâche fiable : il y a un appui et une citation. Calculer la note moyenne de la classe est risqué : c’est le code qui s’en charge. Attribuer la note finale ne se délègue pas : c’est le professeur qui décide.",
    },
    {
      h: "Étape 5. Choisissez les modalités du projet",
      figure: {
        kind: "outcomes",
        title: "Les modalités dans le cas fil rouge",
        items: [
          {
            title: "Texte : nous le prenons",
            text: "La solution de l’élève et la carte des erreurs",
            tone: "go",
          },
          {
            title: "Image : plus tard",
            text: "Une photo du cahier, si les professeurs le demandent",
            tone: "change",
          },
          {
            title: "Audio : inutile",
            text: "La tâche n’a rien à voir avec la parole",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : chaque modalité ajoute du coût et de nouvelles erreurs. Ne prenez que celles sans lesquelles la tâche ne peut pas être résolue.",
        "Les embeddings sont des vecteurs numériques du sens. Ils ne servent pas à générer mais à trouver des éléments semblables : des textes proches par le sens obtiennent des vecteurs proches, même si les mots diffèrent. Le RAG repose sur eux (leçon 5).",
      ],
      table: {
        head: ["Modalité", "Ce qu’elle fait", "Exemple de tâche"],
        rows: [
          [
            "Texte",
            "Analyse, écrit, traduit",
            "Analyser la solution d’un élève, vérifier une dissertation",
          ],
          ["Image", "Lit des scans, des tableaux et des graphiques", "Le scan d’un document d’archives"],
          [
            "Audio",
            "STT : de la parole au texte. TTS : du texte à la parole",
            "Transcrire un entretien",
          ],
          ["Code", "Écrit et explique des programmes", "Construire votre prototype"],
        ],
      },
    },
    {
      h: "Étape 5. Décidez où utiliser l’IA : trois questions",
      figure: {
        kind: "venn",
        title: "L’IA convient là où trois conditions sont réunies",
        center: "Nous utilisons l’IA",
        items: [
          {
            title: "Plus rapide à vérifier",
            text: "La vérification prend moins de temps que le travail lui-même",
          },
          {
            title: "Une erreur n’est pas dangereuse",
            text: "Une mauvaise réponse est repérée avant de nuire",
          },
          {
            title: "Pas de données d’autrui",
            text: "La requête ne contient aucune information personnelle ou commerciale",
          },
        ],
      },
      p: [
        "Pourquoi : la culture de l’IA, ce n’est pas connaître les modèles, c’est savoir décider quand les utiliser. Trois questions écartent les tâches où l’IA fera du tort.",
        "La culture de l’IA repose sur quatre compétences : comprendre comment fonctionne l’IA ; vérifier le résultat ; décider quand l’utiliser ; assumer la responsabilité des conséquences. Avant de confier une tâche à un modèle, répondez à trois questions :",
      ],
      list: [
        "Puis-je vérifier le résultat plus vite que faire le travail moi-même ?",
        "Que se passe-t-il si le résultat se révèle faux ?",
        "La requête contient-elle des données personnelles ou commerciales d’autrui ?",
      ],
      rule: "Un résultat d’IA est considéré comme non vérifié tant que vous ne l’avez pas vérifié.",
      example:
        "Dans le cas : le professeur vérifie l’annotation toute prête plus vite qu’il ne trouverait l’erreur lui-même ; il remarquera une cause erronée avant que l’élève ne reçoive l’exercice ; seul le texte de la solution va au modèle, sans noms ni classes. Les trois conditions sont réunies.",
    },
  ],
  terms: [
    ["LLM", "Grand modèle de langage — un modèle génératif de texte, la base des agents"],
    ["IA spécialisée", "Un système conçu pour un éventail limité de tâches"],
    ["Token", "Un fragment de texte ; un LLM prédit le token suivant"],
    ["Inférence", "L’application d’un modèle prêt à une nouvelle requête"],
    ["Hallucination", "Un fait assuré mais inventé"],
    ["Complaisance", "La tendance du modèle à donner raison à l’utilisateur"],
    ["Fournisseur", "L’entreprise qui fournit le modèle et reçoit vos requêtes"],
    [
      "Modalité",
      "Le type de données avec lequel travaille un modèle : texte, image, audio, code",
    ],
    ["Embeddings", "Des vecteurs pour trouver des éléments proches par le sens"],
    [
      "Date limite des connaissances",
      "Le modèle ignore les événements postérieurs à son entraînement",
    ],
  ],
  templates: [
    {
      name: "Journal des expériences avec un LLM",
      body: "Expérience | Requête | Ce que nous attendions | Ce que nous avons obtenu | Conclusion pour le projet",
    },
    {
      name: "Prompt : vérification par les objections",
      body: "Voici ma conclusion : [conclusion]. Ne sois pas d’accord avec moi par automatisme. Cite 3 objections solides, dis quelles données manquent et indique ce dont tu n’es toi-même pas sûr.",
    },
  ],
  practice: {
    title: "Repérer les limites des LLM",
    minutes: 50,
    steps: [
      "Étape 1. Envoyez une même requête tirée de votre métier 3 fois dans de nouveaux chats. Notez ce qui a changé : la formulation ou le sens. (10 min)",
      "Étape 2. Notez le modèle, le service, le fournisseur et le mode d’accès de votre projet. Trouvez et ouvrez les conditions d’utilisation des données du fournisseur. (5 min)",
      "Étape 3. Demandez au modèle 3 références scientifiques ou réglementaires sur le sujet de votre projet. Ouvrez chacune et marquez-la : réelle, déformée ou inventée. (10 min)",
      "Étape 3. Posez une question à fausse prémisse (« Pourquoi Astana est-elle la capitale depuis 1950 ? ») et une question semblable tirée de votre métier. Notez si le modèle a contesté la prémisse. (5 min)",
      "Étape 4. Interrogez le modèle sur un événement de la semaine dernière sans recherche, puis avec, et comparez les réponses. Répartissez 5 tâches du projet entre fiables et risquées. (10 min)",
      "Étape 5. Choisissez les modalités du projet et expliquez pourquoi chacune est nécessaire. Répondez aux 3 questions de culture de l’IA pour la tâche principale de l’agent. (10 min)",
    ],
    deliverable:
      "Un tableau « expérience → attente → résultat → conclusion » (4 lignes), une ligne « modèle → service → fournisseur », la carte de fiabilité des tâches et les modalités du projet.",
  },
  homework: [
    "Étape 3. Prenez l’une de vos conclusions tirées des entretiens du M1 et testez-la avec le prompt « vérification par les objections ». Notez l’objection la plus forte et ce que vous allez en faire.",
    "Étape 5. Trouvez dans votre métier une tâche où une erreur de LLM est dangereuse et une où elle est sans conséquence. Expliquez la différence en 3 phrases.",
  ],
  checklist: [
    "Le tableau compte 4 expériences, et chacune a une conclusion pour votre projet.",
    "Vous avez ouvert vous-même chaque référence donnée par le modèle et noté si elle est réelle.",
    "Le modèle avec sa version, le service, le fournisseur et ses conditions sont consignés pour le projet.",
    "Les tâches du projet sont réparties entre fiables et risquées, et les risquées ont une vérification.",
    "Chaque modalité du projet a une raison d’être.",
    "Vos requêtes ne contenaient aucune donnée personnelle ou commerciale réelle.",
  ],
  mistakes: [
    "Traiter le modèle comme une base de connaissances. Il produit un texte probable au lieu de retrouver un fait vérifié.",
    "Faire confiance à une référence sans l’ouvrir. Les sources inventées ressemblent aux vraies.",
    "Juger un modèle sur une seule réponse. Répétez la requête et testez sur plusieurs exemples.",
    "Suggérer la réponse souhaitée. Le modèle l’approuvera volontiers.",
    "Prendre toutes les modalités « au cas où ». Chacune ajoute du coût et des erreurs.",
  ],
  quiz: [
    {
      q: "Le modèle a donné avec assurance une référence à un article scientifique. Qu’est-ce que cela signifie ?",
      options: [
        "L’article existe forcément : le modèle est sûr de lui",
        "La référence doit être ouverte et vérifiée",
        "L’article existe si les auteurs sont indiqués",
      ],
      correct: 1,
      why: "Un ton assuré ne dit rien de la vérité : les hallucinations sont tout aussi convaincantes.",
    },
    {
      q: "Les embeddings servent avant tout à…",
      options: ["Trouver des éléments proches par le sens", "Générer du texte", "Entraîner le modèle"],
      correct: 0,
      why: "Les vecteurs permettent de comparer la proximité des sens : c’est la base de la recherche sémantique.",
    },
    {
      q: "Vous avez corrigé l’erreur du modèle dans un chat. Qu’est-ce qui a changé ?",
      options: [
        "Le modèle le sait désormais pour tout le monde",
        "Ses poids ont été mis à jour",
        "Seulement la réponse et la conversation en cours",
      ],
      correct: 2,
      why: "Les poids d’un modèle ne changent pas pendant l’inférence. Un prompt change la réponse, pas les connaissances.",
    },
    {
      q: "Vous avez écrit : « Je pense que cette conclusion est juste, n’est-ce pas ? », et le modèle a approuvé. Comment le prendre ?",
      options: [
        "Comme une confirmation de la conclusion",
        "Comme une possible complaisance : demandez des objections",
        "Comme une hallucination : le modèle se trompe forcément",
      ],
      correct: 1,
      why: "L’accord du modèle n’est pas une preuve. Il a tendance à soutenir l’avis de l’utilisateur.",
    },
    {
      q: "Sans recherche, vous interrogez le modèle sur une loi adoptée il y a un mois. À quoi faut-il s’attendre ?",
      options: [
        "Une réponse exacte : la loi a été publiée",
        "Un refus : le modèle admet toujours qu’il ne sait pas",
        "Peut-être une réponse assurée mais fausse",
      ],
      correct: 2,
      why: "Après sa date limite, le modèle ignore les événements, mais il peut écrire un texte plausible.",
    },
    {
      q: "Une requête a donné 3 réponses différentes. Que faites-vous ?",
      options: [
        "Évaluer sur un ensemble d’exemples et vérifier le résultat",
        "Choisir la réponse qui vous plaît le plus",
        "Considérer que le modèle est cassé",
      ],
      correct: 0,
      why: "L’instabilité est une propriété normale des LLM. La qualité s’évalue sur un ensemble d’exemples (leçon 10).",
    },
  ],
};
