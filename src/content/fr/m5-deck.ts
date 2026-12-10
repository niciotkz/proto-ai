import type { DeckSlide } from "../types";

const MARKET = "Leçon 16";
const ECONOMY = "Leçon 17";
const LAUNCH = "Leçon 18";

export const m5Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Début",
    eyebrow: "M5 · Résumé du module",
    title: "D’un prototype testé à une entreprise pour laquelle on paie",
    lead: "Le parcours start-up : qui est l’acheteur, combien on peut gagner, s’il existe une vraie demande, à qui appartiennent les droits et que faire en 90 jours. Trois leçons et le même cas : un abonnement pour les écoles privées.",
    route: [
      {
        label: MARKET,
        title: "Client et marché",
        text: "Qui paiera, et combien y a-t-il de tels clients ?",
      },
      {
        label: ECONOMY,
        title: "Économie et pitch",
        text: "Gagne-t-on de l’argent sur chaque client ?",
      },
      {
        label: LAUNCH,
        title: "Commercialisation et plan",
        text: "Comment arriver sur le marché selon les règles du Kazakhstan ?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Leçon 16 · Théorie",
    title: "Celui qui paie n’est pas celui qui utilise",
    hook: {
      value: "35 %",
      text: "des start-up ayant échoué ont cité comme raison que le marché n’avait pas besoin de leur produit",
      source: "CB Insights, 111 start-up, 2021",
    },
    ideas: [
      {
        term: "Utilisateur ≠ acheteur",
        text: "Le professeur l’utilise, le directeur paie. Interrogez les deux.",
      },
      {
        term: "La valeur en argent",
        text: "65 000 ₸ de bénéfice par mois pour un prix de 25 000 ₸ : le client y gagne.",
      },
      {
        term: "Un marché estimé par le bas",
        text: "Clients × prix × fréquence, avec des sources, et non « 1 % de milliards ».",
      },
    ],
    next: "En pratique, vous remplirez un Lean Canvas et estimerez le marché de votre projet.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l1",
    nav: MARKET,
    eyebrow: "Leçon 16 · Pratique et exemple",
    title: "Remplissez un Lean Canvas et estimez le marché",
    result:
      "Un Lean Canvas avec des marques, TAM/SAM/SOM avec des sources et des questions pour l’acheteur",
    steps: [
      {
        title: "Rôles et segment",
        text: "Utilisateur, acheteur, prescripteur ; le premier segment selon trois signes.",
      },
      { title: "Canvas", text: "9 blocs ; indiquez ce que confirment les données du M1 et du M3." },
      {
        title: "Marché et entretiens",
        text: "Une estimation ascendante et 3 entretiens avec des acheteurs.",
      },
    ],
    example: {
      text: "Dans le cas, le SOM est de 75 écoles, soit 22,5 M ₸ par an. C’est une petite entreprise, pas un projet pour le capital-risque, et cette conclusion honnête dit quel argent chercher.",
      wrong: "« Combien paieriez-vous pour un tel service ? »",
      right: "« Quel outil similaire avez-vous acheté en dernier, et sur quel budget ? »",
    },
    next: "Leçon 17 : calculez l’économie d’un client et construisez un pitch.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Leçon 17 · Théorie",
    title: "Chaque requête au modèle coûte de l’argent",
    hook: {
      value: "20 $",
      text: "perdus en moyenne par utilisateur par un assistant de programmation IA vendu 10 $ par mois",
      source: "The Wall Street Journal sur GitHub Copilot, 2023",
    },
    ideas: [
      {
        term: "Économie unitaire",
        text: "COGS 3 000 ₸, marge 88 %, LTV / CAC = 4,4 ; mais vérifiez votre client le plus actif.",
      },
      {
        term: "L’échelle de la demande",
        text: "Entretiens → liste d’attente → LOI → pilote → paiement répété. Ce sont les actes qui comptent.",
      },
      {
        term: "Un pitch de 3 minutes",
        text: "10 à 12 diapositives tirées des documents du cours, avec la demande à la fin.",
      },
    ],
    next: "En pratique, vous calculerez l’économie de votre produit et répéterez le pitch.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l2",
    nav: ECONOMY,
    eyebrow: "Leçon 17 · Pratique et exemple",
    title: "Calculez l’économie et présentez en 3 minutes",
    result:
      "Un tableau d’économie unitaire, un échelon de demande et un pitch deck de 10 à 12 diapositives",
    steps: [
      {
        title: "COGS et marge",
        text: "Un prix de requête daté ; la marge pour un client typique et pour le plus actif.",
      },
      {
        title: "Demande et protection",
        text: "Votre échelon sur l’échelle et ce qui est difficile à copier.",
      },
      { title: "Pitch", text: "10 à 12 diapositives, 3 minutes, la demande à la fin." },
    ],
    example: {
      text: "Dans le cas, un client à 500 lots par mois laisse une marge de 16 % au lieu de 88 %. C’est pourquoi l’abonnement a une limite de lots.",
      wrong: "« Notre protection, c’est le meilleur prompt »",
      right:
        "« Notre protection, c’est une bibliothèque de cartes des erreurs et un professeur dans l’équipe »",
    },
    next: "Leçon 18 : droits, programmes de soutien et plan sur 90 jours.",
    robot: "tablet",
  },
  {
    kind: "theory",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Leçon 18 · Théorie",
    title: "Le chemin vers le marché se vérifie selon des critères",
    hook: {
      value: "TRL 6",
      text: "est le niveau de maturité minimal pour une subvention de commercialisation de l’État au concours 2026–2028",
      source: "Fonds de la science, Kazakhstan",
    },
    ideas: [
      {
        term: "Méthode de commercialisation",
        text: "Une licence, une cession, une start-up ou une production propre (loi n° 103-VIII).",
      },
      {
        term: "8 critères d’expertise",
        text: "Des notes de 1 à 9 montrent les points faibles du projet.",
      },
      {
        term: "Un plan avec une règle d’arrêt",
        text: "90 jours ; chaque période a un indicateur, un budget et un critère d’arrêt.",
      },
    ],
    next: "En pratique, vous constituerez le passeport de lancement de votre projet.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m5-l3",
    nav: LAUNCH,
    eyebrow: "Leçon 18 · Pratique et exemple",
    title: "Constituez un passeport de lancement",
    result:
      "Une auto-évaluation selon les critères, un registre des droits, un passeport de candidature et un plan sur 90 jours",
    steps: [
      {
        title: "Voie et TRL",
        text: "Une méthode de commercialisation et un niveau honnêtement confirmé.",
      },
      {
        title: "Critères et droits",
        text: "8 notes avec confirmation et un registre des droits.",
      },
      {
        title: "Programme et plan",
        text: "Des exigences avec des liens, et 90 jours avec des critères d’arrêt.",
      },
    ],
    example: {
      text: "Dans le cas, les points les plus faibles sont le cofinancement et le plan financier. Les 30 premiers jours vont donc à un partenaire, à des lettres d’intention et à un budget, pas à une candidature pour une grosse subvention.",
      wrong: "« Demandons tout de suite une subvention de l’État allant jusqu’à 250 M ₸ »",
      right: "« Commençons par le service de valorisation et un pilote payant »",
    },
    next: "Le cours est terminé : devant vous, un pilote, les premiers clients et le TRL suivant.",
    robot: "trophy",
  },
];
