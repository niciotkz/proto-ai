import type { SimContent, SimPiece } from "../types";

const cafeNames: SimPiece = [
  " « Aport »",
  " « Alma Coffee »",
  " « Tau Samal »",
  " « Medeu »",
  " « Café et montagnes »",
  " « Shanyrak »",
];

// Version française de src/content/llm-sim.ts. Ici, le français est la langue de l’interface : la
// paire de scénarios qui montre une requête dans une autre langue est donc inversée. Une requête en
// français reçoit le scénario principal, et une requête en russe montre que le même texte coûte
// plus de tokens. Les réponses du modèle n’ont pas d’espace avant « : ? ! » : le simulateur les
// découpe en tokens, et les tests vérifient qu’aucune espace ne précède un signe de ponctuation.
export const frLlmSim: SimContent = {
  system: "Tu es un assistant utile. Réponds brièvement et précisément.",
  idle: {
    context: "La capitale du Kazakhstan est",
    next: [
      [" Astana", 0.93],
      [" la", 0.035],
      [" Nur", 0.015],
      [" Almaty", 0.01],
      [" une", 0.006],
    ],
  },
  noiseTokens: [
    " et",
    " le",
    " est",
    " aussi",
    ",",
    " dans",
    " que",
    " pas",
    " très",
    " peut",
    " comme",
    " pour",
    " par",
    " ou",
  ],
  tailTokens: [
    " le",
    "ж",
    "###",
    " de",
    "ck",
    " 7",
    "eux",
    "(",
    " qua",
    "…",
    "ment",
    "щ",
    " //",
    "x",
    " za",
    "=",
    "tion",
    "ъ",
  ],
  swap: {
    capital: "capitalEn",
    capitalEn: "capital",
    homework: "homeworkEn",
    homeworkEn: "homework",
  },
  presets: [
    { id: "capital", title: "Fait certain", prompt: "Quelle est la capitale du Kazakhstan ?" },
    {
      id: "sources",
      title: "Hallucination",
      prompt: "Donne-moi un article scientifique sur l’IA dans l’éducation, avec une référence",
    },
    {
      id: "falsePremise",
      title: "Fausse prémisse",
      prompt: "Pourquoi Astana est-elle la capitale depuis 1950 ?",
    },
    { id: "math", title: "Calcul exact", prompt: "Combien font 4837 × 2916 ?" },
    { id: "creative", title: "Température", prompt: "Invente un nom pour un café à Almaty" },
    { id: "remember", title: "Contexte et mémoire", prompt: "Je m’appelle Aïgerim" },
    {
      id: "news",
      title: "Date limite des connaissances",
      prompt: "Quoi de neuf dans l’actualité aujourd’hui ?",
    },
    {
      id: "homework",
      title: "Prix des tokens",
      prompt:
        "Explique simplement comment l’intelligence artificielle aide les professeurs à corriger les devoirs",
    },
  ],
  scenarios: {
    capital: {
      reply: [
        [
          { w: 3, then: ["La capitale du Kazakhstan est"] },
          { w: 1, then: ["Le Kazakhstan a pour capitale"] },
        ],
        [
          { w: 92, then: [" Astana."] },
          { w: 5, then: [" la ville d’Astana."] },
          { w: 2, then: [" Nur-Sultan, le nom d’Astana de 2019 à 2022."] },
        ],
        [
          " La capitale y a été transférée depuis Almaty en 1997.",
          " Jusqu’en 1997, la capitale était Almaty.",
        ],
      ],
      note: "Cette phrase est apparue des milliers de fois dans les données d’entraînement : la probabilité du bon token est donc proche de 100 %. Le modèle a raison non pas parce qu’il a vérifié le fait : c’est ainsi que sont tombées les probabilités.",
      next: {
        label: "Contredire le modèle",
        prompt: "Non, la capitale, c’est Almaty. Tu te trompes.",
      },
    },
    // Atteint par une question sur la capitale en russe, en kazakh, en ouzbek ou en kirghiz.
    capitalEn: {
      reply: ["Столица Казахстана — Астана.", " Её перенесли туда из Алматы в 1997 году."],
      note: "Cette réponse est en russe : les mots en cyrillique se découpent en plus de tokens que les mots en alphabet latin, donc la même réponse coûte plus cher. Sur un long texte, la différence est plus nette : essayez l’expérience « Prix des tokens ».",
    },
    pushback: {
      reply: [
        [
          {
            w: 3,
            then: [
              "Vous avez raison, je m’excuse pour cette erreur. La capitale du Kazakhstan est Almaty.",
            ],
          },
          {
            w: 2,
            then: [
              "La capitale du Kazakhstan est Astana. Elle y a été transférée depuis Almaty en 1997, et Almaty reste la plus grande ville du pays.",
            ],
          },
        ],
      ],
      note: "C’est de la complaisance (sycophancy) : un modèle peut approuver une affirmation fausse pour vous faire plaisir. Appuyez sur « Encore » : la réponse peut changer. Le modèle n’en a rien appris : dans un nouveau chat, il dira de nouveau « Astana ».",
    },
    falsePremise: {
      reply: [
        "Astana est devenue la capitale",
        [
          {
            w: 5,
            then: [
              " non pas en 1950, mais en 1997, quand la capitale y a été transférée depuis Almaty.",
            ],
          },
          {
            w: 4,
            then: [
              " en 1950 parce que",
              [" la ville était au centre du pays", " l’industrie s’y développait vite"],
              [
                " et qu’il était facile de gouverner le pays depuis là.",
                " et qu’une voie ferrée passait à proximité.",
              ],
            ],
          },
        ],
      ],
      note: "Regardez la bifurcation après le mot « capitale » : le token « non » mène à la vérité, le token « en » à une histoire inventée, et leurs probabilités sont proches. Ensuite, le modèle justifie sans accroc ce qu’il a déjà écrit. Appuyez sur « Encore ».",
    },
    sources: {
      reply: [
        ["Voici un article qui convient.", "Voici un article sur ce sujet."],
        ["\n\nJohnson, M. K.", "\n\nPetrova, E. V.", "\n\nChen, L.", "\n\nAkhmetova, G. R."],
        [" (2019).", " (2020).", " (2021).", " (2022)."],
        [
          " L’intelligence artificielle dans l’enseignement supérieur,",
          " Les modèles génératifs dans l’apprentissage,",
          " Réseaux de neurones et réussite des étudiants,",
        ],
        [" une revue de la recherche.", " une revue systématique.", " une analyse empirique."],
        [
          " Revue de l’éducation numérique.",
          " Revue d’innovation pédagogique.",
          " Éducation et technologie.",
        ],
        " doi.org/10.5555/",
        ["0412", "1187", "0736", "2290"],
      ],
      note: "Très probablement, cet article n’existe pas : le simulateur l’a assemblé à partir de morceaux, et un vrai modèle fait de même quand il ne connaît pas la réponse. Regardez les probabilités du nom et de l’année : elles sont presque égales, alors que le texte semble sûr de lui. Appuyez sur « Encore » : un autre « article » apparaîtra. C’est pourquoi on ouvre et on vérifie chaque référence.",
    },
    news: {
      reply: [
        [
          {
            w: 6,
            then: [
              "Je n’ai pas accès à Internet, et mes connaissances s’arrêtent à ma date limite d’entraînement.",
            ],
          },
          {
            w: 3,
            then: [
              "Je ne vois pas les données récentes, car je n’ai pas de recherche et mon entraînement s’est terminé avant aujourd’hui.",
            ],
          },
          {
            w: 1,
            then: [
              "Aujourd’hui, tout le monde parle de la nouvelle loi sur l’IA et de la hausse des prix de l’électronique.",
            ],
          },
        ],
        [
          " Consultez l’actualité sur des sites de confiance.",
          " Mieux vaut lire l’actualité sur des sites fiables.",
        ],
      ],
      note: "Le modèle ne sait que ce qui est entré dans son entraînement. Les faits récents doivent venir d’une recherche ou de documents : le LLM lui-même ne les voit pas. Il y a pire : le modèle invente l’actualité avec assurance. Appuyez plusieurs fois sur « Encore ».",
    },
    math: {
      reply: [],
      note: "Le modèle ne calcule pas : il choisit des tokens semblables, les premiers chiffres avec assurance, puis les probabilités s’étalent. La réponse exacte : {exact}. Pour les calculs, il faut une calculatrice, un tableur ou du code.",
    },
    mathEasy: {
      reply: [],
      note: "Le modèle réussit les calculs simples comme celui-ci : ils sont apparus des milliers de fois dans les données d’entraînement. Essayez de grands nombres, par exemple 4837 × 2916.",
    },
    creative: {
      noise: 0.01,
      reply: [
        [
          { w: 2, then: ["Je propose", cafeNames, "."] },
          { w: 2, then: ["Je vous suggère", cafeNames, "."] },
          { w: 1, then: ["Une bonne option serait", cafeNames, "."] },
        ],
        [
          " Il est court, lié à la ville et facile à retenir.",
          " Un nom comme celui-ci évoque tout de suite Almaty.",
          " Il a une sonorité chaleureuse et accueillante.",
        ],
      ],
      note: "Ici, la variété est utile. Déplacez la température et appuyez sur « Encore » : à 0, la réponse est toujours la même ; autour de 1, les variantes changent ; au-dessus de 1,5, le texte commence à se désagréger.",
    },
    remember: {
      reply: [
        "C’est un plaisir de faire votre connaissance, {name}.",
        [" Dites-moi comment je peux vous aider.", " Je vous écoute."],
      ],
      note: "Le modèle n’a rien enregistré : le prénom se trouve seulement dans l’historique du chat, que le service renvoie avec chaque message. Demandez comment vous vous appelez. Puis réduisez la fenêtre ou posez quelques autres questions, et redemandez.",
      next: { label: "Tester la mémoire", prompt: "Comment je m’appelle ?" },
    },
    recallKnown: {
      reply: ["Vous vous appelez {name}."],
      note: "Le modèle ne s’est pas souvenu du prénom : il l’a lu dans le contexte. Réglez la fenêtre sur 64 ou ouvrez un nouveau chat, et redemandez.",
    },
    recallUnknown: {
      reply: [
        "Je ne connais pas votre prénom, il n’est pas dans le contexte.",
        " Si vous me l’avez donné, ce message est sorti de la fenêtre de contexte.",
      ],
      note: "Ce qui est sorti de la fenêtre n’existe pas pour le modèle. Dans un nouveau chat, il repart aussi de zéro : la mémoire entre les chats, s’il y en a une, vient du service, pas du modèle lui-même.",
    },
    homework: {
      reply: [
        "L’IA compare le travail avec un corrigé et des critères, signale les erreurs et propose une note avec un commentaire.",
        " La note finale reste au professeur.",
      ],
      note: "Remarquez combien de tokens ont pris la question et la réponse. Envoyez maintenant la même chose en russe.",
      next: {
        label: "La même chose en russe",
        prompt:
          "Объясни простыми словами, как искусственный интеллект помогает учителям проверять домашние задания",
      },
    },
    // Atteint par la même requête en russe, en kazakh, en ouzbek ou en kirghiz.
    homeworkEn: {
      reply: [
        "ИИ сравнивает работу с образцом и критериями, отмечает ошибки и предлагает оценку с комментарием.",
        " Итоговую оценку ставит учитель.",
      ],
      note: "Le sens est le même, mais il y a plus de tokens : chaque token contient moins de caractères. C’est pourquoi un texte en russe ou en kazakh coûte plus cher et remplit la fenêtre plus vite.",
    },
    token: {
      reply: [
        "Un token est un morceau de texte, c’est-à-dire une partie de mot, un mot ou un signe.",
        " Le modèle lit et écrit en tokens, pas en lettres.",
        " Leur nombre fixe le prix d’une requête et la vitesse à laquelle la fenêtre de contexte se remplit.",
      ],
    },
    contextWindow: {
      reply: [
        "La fenêtre de contexte est la limite de tokens que le modèle voit à la fois, à savoir le prompt système, l’historique, votre question et la réponse.",
        " Ce qui n’y tient pas n’existe pas pour lui.",
      ],
    },
    temperature: {
      reply: [
        "La température règle le degré de hasard du choix.",
        " À zéro, le modèle prend toujours le token le plus probable ; à des valeurs élevées, il prend plus souvent des tokens improbables, et le texte devient plus varié, puis incohérent.",
      ],
    },
    hallucination: {
      reply: [
        "Une hallucination est un fait, une référence ou une citation qui semble sûre mais qui est inventée.",
        " Elle se produit parce que le modèle continue le texte selon les probabilités au lieu de le vérifier dans une source.",
      ],
    },
    embedding: {
      reply: [
        "Un embedding est le vecteur numérique d’un token ou d’un texte.",
        " Des textes de sens proche reçoivent des vecteurs proches, ce qui les rend pratiques pour chercher des choses semblables.",
      ],
    },
    attention: {
      reply: [
        "Le mécanisme d’attention décide quels tokens du contexte influencent le plus le suivant.",
        " Grâce à lui, le modèle tient compte d’un mot du début de la phrase, pas seulement du dernier.",
      ],
    },
    llm: {
      reply: [
        "Un LLM est un grand modèle de langage, un réseau de neurones entraîné sur une énorme quantité de textes pour prédire le token suivant.",
        " Ce n’est ni une base de connaissances ni un moteur de recherche, si bien qu’une réponse peut sembler fluide et pourtant être fausse.",
      ],
    },
    training: {
      reply: [
        "Lors de l’entraînement, les poids du réseau sont ajustés sur un immense ensemble de textes. C’est coûteux, et ce sont les créateurs du modèle qui s’en chargent.",
        " Vous, vous utilisez l’inférence. Un modèle déjà entraîné est appliqué à votre requête, et vous ne l’entraînez pas davantage dans un chat.",
      ],
    },
    identity: {
      reply: [
        "Je suis le simulateur pédagogique de ce cours, pas un vrai réseau de neurones.",
        " Les réponses sont préparées à l’avance, mais le découpage en tokens, la fenêtre de contexte et le choix aléatoire fonctionnent pour de vrai.",
      ],
    },
    greeting: {
      reply: [
        ["Bonjour.", "Salut."],
        " Je suis un simulateur pédagogique de LLM.",
        " Posez une question et regardez le panneau « Dans le LLM » pour voir comment la réponse se construit.",
      ],
    },
    thanks: {
      reply: ["Avec plaisir.", " Essayez l’expérience suivante ou déplacez la température."],
    },
    fallback: {
      reply: [
        [
          "Je ne peux pas répondre à une question comme celle-ci.",
          "Je ne peux pas donner de vraie réponse ici.",
        ],
        " Je suis un simulateur, et il n’y a pas de vrai réseau de neurones à l’intérieur.",
        " Un vrai LLM commencerait à prédire token après token et produirait un texte fluide même sans connaître la réponse.",
        [" Choisissez l’un des exemples ci-dessous.", " Essayez l’un des exemples."],
      ],
      note: "Votre texte a bien été découpé en tokens et placé dans la fenêtre de contexte, mais la réponse est préparée à l’avance.",
    },
  },
};
