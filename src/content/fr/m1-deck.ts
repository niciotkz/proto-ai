import type { DeckSlide } from "../types";

export const m1Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Début",
    eyebrow: "M1 · Résumé du module",
    title: "D’un vrai problème à une hypothèse vérifiable",
    lead: "Les projets meurent plus souvent non à cause du code, mais parce qu’ils résolvent un problème qui n’existe pas. Le module vous mène d’un vrai problème à une hypothèse chiffrée : trois leçons, chacune avec de la théorie, de la pratique et un exemple tiré du cas du professeur de mathématiques.",
    route: [
      {
        label: "Leçon 1",
        title: "Problème et CustDev",
        text: "Le problème existe-t-il vraiment ?",
      },
      {
        label: "Leçon 2",
        title: "Énoncé et analogues",
        text: "Comment le décrire et comment le résout-on aujourd’hui ?",
      },
      {
        label: "Leçon 3",
        title: "Nouveauté, droits et hypothèse",
        text: "En quoi êtes-vous différent et comment le vérifier ?",
      },
      { label: "Résultat", title: "Passeport du problème", text: "10 points, à rendre en semaine 2" },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m1-l1",
    nav: "Leçon 1",
    eyebrow: "Leçon 1 · Théorie",
    title: "Pourquoi les projets ratent leur cible et que faire",
    hook: {
      value: "42%",
      text: "des start-up en échec citaient l’absence de besoin du marché : le produit a été construit, mais les gens n’en avaient pas besoin",
      source: "CB Insights, 101 analyses d’échecs",
    },
    ideas: [
      {
        term: "CustDev",
        text: "Tester un problème auprès de vraies personnes avant de construire quoi que ce soit. Steve Blank a décrit l’approche : d’abord sortir du bureau et parler à ceux qui font ce travail eux-mêmes.",
      },
      {
        term: "Un problème, pas une idée",
        text: "« Un agent pour les enseignants » est une idée. Un problème s’écrit de façon mesurable : qui → dans quelle situation → ce qu’il perd → combien → à quelle fréquence.",
      },
      {
        term: "The Mom Test",
        text: "Les gens sont polis : d’une idée, ils diront « génial ». Interrogez-les donc sur des cas précis du passé, pas sur des opinions ou l’avenir.",
      },
      {
        term: "5 pourquoi",
        text: "Une plainte est un symptôme. Demandez « pourquoi ? » jusqu’à atteindre une cause sur laquelle vous pouvez agir.",
      },
    ],
    next: "En pratique, vous trouverez 3 problèmes, en choisirez un et le confirmerez par 3 entretiens.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l1",
    nav: "Leçon 1",
    eyebrow: "Leçon 1 · Pratique et exemple",
    title: "Trouvez un problème et confirmez-le par des entretiens",
    result:
      "Comptes rendus de 3 entretiens, une chaîne de 5 pourquoi, un JTBD et la décision de continuer ou non",
    steps: [
      {
        title: "Notez 3 problèmes chiffrés",
        text: "Avec une seule option, rien à comparer. S’il n’y a pas de chiffre exact, donnez une estimation et signalez-la.",
      },
      {
        title: "Évaluez-les et choisissez-en un",
        text: "6 critères, de 0 à 2 points chacun. Un problème passe à partir de 9 sur 12, sans zéro en données ni en sécurité.",
      },
      {
        title: "Menez 3 entretiens de 20 minutes",
        text: "Avec des personnes qui font ce travail elles-mêmes. Notez les citations mot pour mot et remplissez le compte rendu tout de suite.",
      },
      {
        title: "Trouvez la cause et décidez",
        text: "5 pourquoi, JTBD et une conclusion : continuer, reformuler ou abandonner.",
      },
    ],
    example: {
      text: "Un professeur de mathématiques a noté 3 problèmes. La correction des solutions écrites a obtenu 10 sur 12 : un lot de 10 copies prend 40 minutes, et il y a 12 lots de ce genre par semaine.",
      wrong: "« Utiliseriez-vous un agent IA pour corriger les solutions ? »",
      right: "« Racontez-moi comment vous avez corrigé des copies la dernière fois »",
    },
    next: "Leçon 2 : décrivez le problème en une phrase et découvrez à quoi vous faites concurrence.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l2",
    nav: "Leçon 2",
    eyebrow: "Leçon 2 · Théorie",
    title: "Décrivez le problème avec précision et découvrez à quoi vous faites concurrence",
    hook: {
      value: "≈120 M$",
      text: "levés par Juicero pour un presse-agrumes à 400 $. Ses sachets se pressaient à la main, et l’entreprise a fermé",
      source: "Bloomberg, 2017",
    },
    ideas: [
      {
        term: "Problem Statement",
        text: "Le problème en une phrase : qui → quand → ce qui gêne → conséquence. Aucune solution : pas de mots comme « IA », « agent » ou « application ».",
      },
      {
        term: "HMW",
        text: "Une question « Comment pourrions-nous… » transforme le problème en tâche à plusieurs réponses et vous protège de la première idée venue.",
      },
      {
        term: "Analogue",
        text: "Toute façon de traiter le problème aujourd’hui : un produit prêt, un outil adapté, le travail manuel et même l’inaction. Le principal concurrent est l’habitude.",
      },
      {
        term: "Espace blanc",
        text: "Ce que les analogues ne font pas ou font mal. Il compte s’il est faible chez tous, important pour les gens et à votre portée.",
      },
    ],
    next: "En pratique, vous construirez la fiche du problème, trouverez des analogues et les comparerez dans une matrice.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l2",
    nav: "Leçon 2",
    eyebrow: "Leçon 2 · Pratique et exemple",
    title: "Construisez la fiche, comparez les analogues, trouvez l’espace blanc",
    result:
      "Fiche du problème, Problem Statement, HMW, matrice des analogues et 1 ou 2 espaces blancs",
    steps: [
      {
        title: "Construisez la fiche du problème",
        text: "Tous les résultats des entretiens sur une page. Chaque chiffre a une source.",
      },
      {
        title: "Écrivez le Problem Statement et le HMW",
        text: "Vérifiez : aucun mot de solution, un chiffre, le répondant reconnaît sa situation.",
      },
      {
        title: "Trouvez au moins 5 analogues de 3 types",
        text: "Cherchez dans différentes sources et tenez le journal de recherche au fur et à mesure. Sans lui, « pas d’analogues » n’est pas accepté.",
      },
      {
        title: "Comparez-les dans une matrice",
        text: "Prenez les critères dans les entretiens. Choisissez 1 ou 2 espaces blancs et appuyez-les sur des citations.",
      },
    ],
    example: {
      text: "Le cas compte 6 analogues de 4 types : d’un tableau des erreurs dans Excel à un tuteur IA. Les options rapides ne voient pas la cause d’une erreur, et les précises sont lentes. L’espace blanc : trouver vite la cause et garder les noms des élèves en interne.",
      wrong: "« Il faut un agent IA pour vérifier les copies »",
      right:
        "« Le professeur passe environ 40 minutes par lot et manque la cause d’une erreur dans 1 cas sur 10 »",
    },
    next: "Leçon 3 : transformez l’espace blanc en nouveauté et en hypothèse chiffrée.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m1-l3",
    nav: "Leçon 3",
    eyebrow: "Leçon 3 · Théorie",
    title: "Comment prouver que votre solution va marcher",
    hook: {
      value: "36%",
      text: "des réplications ont donné un résultat significatif, contre 97 % pour les études originales. Un résultat frappant n’est pas encore une preuve",
      source: "Science, 2015 : 100 études de psychologie",
    },
    ideas: [
      {
        term: "Nouveauté",
        text: "Une différence justifiée et vérifiable par rapport aux analogues trouvés. « Le premier au monde » et « nous utilisons un réseau de neurones » ne comptent pas comme nouveauté.",
      },
      {
        term: "Droits",
        text: "Établissez à l’avance à qui appartient le résultat et à quelles conditions vous reprenez le code, les modèles et les données d’autrui.",
      },
      {
        term: "Valeur de référence",
        text: "La valeur de l’indicateur avant votre solution, obtenue par une mesure. Les chiffres des entretiens ne sont qu’une estimation selon les dires des gens.",
      },
      {
        term: "Hypothèse",
        text: "Une affirmation réfutable : solution, indicateur, référence et cible, mécanisme, et un critère d’échec écrit avant l’expérience.",
      },
    ],
    next: "En pratique, vous formulerez la nouveauté, mesurerez la valeur de référence et assemblerez le Passeport du problème.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m1-l3",
    nav: "Leçon 3",
    eyebrow: "Leçon 3 · Pratique et exemple",
    title: "Formulez la nouveauté, mesurez la référence, assemblez le Passeport",
    result:
      "Déclaration de nouveauté, hypothèse, tableau d’indicateurs et un Passeport du problème complet",
    steps: [
      {
        title: "Rédigez la déclaration de nouveauté",
        text: "Suivez le modèle : « Contrairement à [analogues], notre solution [différence], ce qui permet [effet] ».",
      },
      {
        title: "Écrivez 3 lignes sur les droits",
        text: "À qui appartient le résultat, quels composants tiers et quelles données vous utilisez.",
      },
      {
        title: "Mesurez la valeur de référence",
        text: "3 tâches identiques, au moins 2 participants. Notez chaque valeur, la moyenne et l’écart.",
      },
      {
        title: "Rédigez l’hypothèse et assemblez le Passeport",
        text: "Un indicateur principal et 1 ou 2 garde-fous. Le critère d’échec est écrit sous forme de chiffre et daté.",
      },
    ],
    example: {
      text: "La mesure dans le cas : 2 professeurs, 6 mesures, 43 minutes par lot en moyenne. Trouver l’erreur et sa cause prend 28 minutes. Si l’agent supprime environ 60 % de cette partie, il reste 26 minutes.",
      wrong: "« L’agent fera gagner du temps »",
      right:
        "« Il fera passer la correction de 43 à 26 minutes avec des oublis ne dépassant pas 13 %. L’hypothèse est fausse au-delà de 34 minutes »",
    },
    next: "Résultat du module : le Passeport du problème, noté sur 10 points.",
    robot: "tablet",
  },
  {
    kind: "final",
    nav: "Résultat",
    eyebrow: "Résultat du module",
    title: "Passeport du problème : 10 points",
    lead: "Un document de 1 à 2 pages réunit tout le travail des trois leçons : un problème prouvé, les analogues, la nouveauté et une hypothèse chiffrée. À rendre en semaine 2.",
    parts: [
      {
        title: "Problème et preuves",
        points: 3,
        text: "Problem Statement, fiche, au moins 3 entretiens",
      },
      { title: "Analogues", points: 3, text: "Matrice, journal de recherche, espace blanc" },
      {
        title: "Nouveauté et droits",
        points: 2,
        text: "Déclaration de nouveauté, 3 lignes sur les droits",
      },
      { title: "Hypothèse et indicateurs", points: 2, text: "Référence, cible, critère d’échec" },
    ],
    next: "Dans le M2, vous construisez un agent pour ce problème, et dans le M3, vous testez l’hypothèse auprès de vraies personnes.",
    robot: "trophy",
  },
];
