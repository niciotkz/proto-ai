import type { DeckSlide } from "../types";

const IDEA = "Contribution et méthodes";
const PAPER = "Article et soumission";

export const m4Deck: DeckSlide[] = [
  {
    kind: "cover",
    nav: "Début",
    eyebrow: "M4 · Résumé du module",
    title: "Du prototype à l’article de recherche",
    lead: "L’expérimentation a montré que le prototype aide les gens. Un article transforme cela en savoir pour ceux qui ne verront jamais le prototype. Une leçon et le même cas : un manuscrit assemblé à partir du passeport, du protocole et du rapport.",
    route: [
      {
        label: IDEA,
        title: "Contribution, littérature, méthodes",
        text: "Qu’est-ce qui est nouveau, et pourquoi peut-on s’y fier ?",
      },
      {
        label: PAPER,
        title: "IMRaD et la revue",
        text: "Comment l’écrire et où le soumettre ?",
      },
    ],
    robot: "wave",
  },
  {
    kind: "theory",
    lessonId: "m4-l1",
    nav: IDEA,
    eyebrow: "Leçon 15 · Théorie",
    title: "Une contribution est un savoir, pas un produit",
    hook: {
      value: "36 %",
      text: "des 100 expériences de psychologie refaites ont de nouveau donné un résultat significatif",
      source: "Open Science Collaboration, Science, 2015",
    },
    ideas: [
      {
        term: "Lacune → RQ → contribution",
        text: "Ce que la littérature ne sait pas, quelle question comparative comble ce manque, et ce que l’article apporte.",
      },
      {
        term: "Une synthèse, pas un résumé",
        text: "Un tableau organisé par idées : ce que les études ont mesuré et quelle colonne est vide. Chaque source ouverte personnellement.",
      },
      {
        term: "Reproductibilité et ablation",
        text: "Le modèle, la version, la date et le prompt sont notés. Les composants sont désactivés un par un sur le même jeu.",
      },
    ],
    next: "En pratique, vous assemblerez le squelette de votre article et choisirez où le soumettre.",
    robot: "search",
  },
  {
    kind: "practice",
    lessonId: "m4-l1",
    nav: PAPER,
    eyebrow: "Leçon 15 · Pratique et exemple",
    title: "Assemblez le squelette de l’article et vérifiez la revue",
    result:
      "RQ, protocole de recherche, tableau de synthèse, plan d’ablation, squelette IMRaD et 2 revues vérifiées",
    steps: [
      {
        title: "Contribution et littérature",
        text: "Une RQ selon le modèle, 5 sources selon le protocole, un tableau de synthèse.",
      },
      {
        title: "Méthodes et squelette",
        text: "Un plan d’ablation, les menaces à la validité, 3 à 5 points par section IMRaD.",
      },
      {
        title: "Revue et protection",
        text: "Vérifications dans Scopus, WoS et la liste du Kazakhstan ; protection avant la publication.",
      },
    ],
    example: {
      text: "Dans le cas, l’ablation a montré que sans la carte des erreurs, le Recall tombe de 90 % à 67 %. C’est la contribution principale de l’article, et non « nous avons construit un assistant ».",
      wrong: "« Nous avons construit une application pratique pour les professeurs »",
      right:
        "« Une carte explicite des erreurs réduit la part de causes manquées par rapport à une requête générique »",
    },
    next: "Au M5, le résultat devient un produit et une demande de subvention.",
    robot: "tablet",
  },
];
