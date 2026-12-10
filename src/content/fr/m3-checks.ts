import type { QuizItem } from "../types";

// Version française de src/content/m3-checks.ts : une question rapide pour chaque étape d’une leçon.
export const m3Checks: Record<string, QuizItem[]> = {
  "m3-l1": [
    {
      q: "L’hypothèse du M1 vous paraît maintenant trop audacieuse. Que faites-vous avant l’expérimentation ?",
      options: [
        "Adoucir l’objectif pour qu’il soit forcément confirmé",
        "Reprendre l’hypothèse et le critère d’échec sans les modifier, et noter le doute dans le rapport",
        "Supprimer le critère d’échec pour ne pas prendre de risque",
      ],
      correct: 1,
      why: "L’expérimentation vérifie ce qui a été écrit à l’avance. Une hypothèse réécrite est une autre hypothèse.",
    },
    {
      q: "Vous devez trouver 9 professeurs. Où vaut-il mieux les chercher ?",
      options: [
        "Dans le chat de votre groupe : tout le monde y est prêt à aider",
        "Parmi les personnes qui ont aidé à construire le prototype",
        "Dans les écoles où travaille le groupe cible, selon les critères écrits à l’avance",
      ],
      correct: 2,
      why: "Les connaissances et les coauteurs veulent vous aider ou connaissent déjà la réponse. La conclusion ne vaut que pour des personnes semblables aux futurs utilisateurs.",
    },
    {
      q: "Le lot traité avec l’assistant s’est révélé plus facile que le lot traité sans. Qu’est-ce qui en souffre ?",
      options: [
        "Rien : l’essentiel est que le temps a baissé",
        "La conclusion : le gain peut venir du lot plus facile, et non du prototype",
        "Seulement la note de facilité d’utilisation",
      ],
      correct: 1,
      why: "Les tâches doivent être équivalentes en longueur et en nombre d’erreurs ; sinon, vous mesurez la différence entre les lots.",
    },
    {
      q: "Quel point du formulaire de consentement dit au participant qu’il n’est pas évalué ?",
      options: ["Objectif", "Contact", "Données"],
      correct: 0,
      why: "« Nous testons le prototype, pas vous » : la personne travaille alors comme d’habitude au lieu de chercher à se mettre en valeur.",
    },
    {
      q: "L’essai à blanc avec un professeur est fait, et la consigne a été corrigée. Que deviennent les données de ce professeur ?",
      options: [
        "Les ajouter aux résultats : c’est un participant de plus",
        "S’en servir pour remplacer les données du participant le plus lent",
        "Les laisser de côté : l’essai à blanc testait le protocole, pas le prototype",
      ],
      correct: 2,
      why: "L’essai à blanc s’est fait avec une autre consigne : ses données ne sont donc pas comparables avec les autres.",
    },
  ],
  "m3-l2": [
    {
      q: "P5 a travaillé plus lentement avec l’assistant. Le protocole ne prévoit aucune règle d’exclusion pour ce cas. Que faites-vous ?",
      options: [
        "Le garder dans le tableau et analyser ce cas à part",
        "Le supprimer : il gâche la moyenne",
        "Remplacer son temps par la moyenne du groupe",
      ],
      correct: 0,
      why: "On ne peut exclure quelqu’un que selon une règle du protocole. Un cas d’échec explique souvent le mieux le résultat.",
    },
    {
      q: "Il fallait 43 minutes, il en faut maintenant 28. Quelle est la variation ?",
      options: ["15 %", "35 %", "54 %"],
      correct: 1,
      why: "(43 − 28) / 43 ≈ 35 %. On divise par la valeur « avant ».",
    },
    {
      q: "Le temps est de 28 minutes pour un objectif de 26 et un seuil de 34, mais les oublis sont montés à 18 %. Quel est le verdict ?",
      options: [
        "Effet partiel : le temps se situe entre l’objectif et le seuil",
        "Confirmée : le temps a baissé",
        "Rejetée : un indicateur garde-fou dépasse son seuil de 13 %",
      ],
      correct: 2,
      why: "Les indicateurs garde-fous se vérifient au même titre que l’indicateur principal. Plus vite mais avec plus d’oublis, ce n’est pas un bénéfice.",
    },
    {
      q: "9 sur 12 louent les citations, 3 ne font pas confiance au tableau. Qu’est-ce qui compte le plus pour le rapport ?",
      options: [
        "Les éloges : ils sont plus nombreux",
        "Les deux thèmes, avec la méfiance analysée à part : elle explique l’écart avec l’objectif",
        "Seulement la méfiance : les éloges ne veulent rien dire",
      ],
      correct: 1,
      why: "Les entretiens expliquent les chiffres. La méfiance montre pourquoi les 26 minutes n’ont pas été atteintes et ce qu’il faut corriger.",
    },
    {
      q: "Deux parties de la déclaration de nouveauté sont confirmées, et la troisième seulement en partie. Comment l’écrire ?",
      options: [
        "« Nouveauté confirmée »",
        "« Nouveauté non confirmée »",
        "Dire quelles parties sont confirmées et laquelle ne l’est qu’en partie",
      ],
      correct: 2,
      why: "La déclaration se vérifie partie par partie, et la conclusion ne peut pas aller au-delà de ce qui a été confirmé.",
    },
  ],
};
