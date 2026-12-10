import type { QuizItem } from "../types";

// Version française de src/content/m4-checks.ts : une question rapide pour chaque étape de la leçon.
export const m4Checks: Record<string, QuizItem[]> = {
  "m4-l1": [
    {
      q: "Vous retirez le nom du prototype de la phrase, et le sens disparaît. Qu’est-ce que cela signifie ?",
      options: [
        "C’est une contribution scientifique : plus courte et plus précise",
        "C’est la description d’un produit, pas une contribution",
        "Il faut ajouter un autre nom",
      ],
      correct: 1,
      why: "Une contribution est un savoir utile même sans votre prototype. S’il ne reste rien sans le nom, vous avez décrit un produit.",
    },
    {
      q: "Dans le tableau de synthèse, aucune étude n’a mesuré l’effet de la carte des erreurs sur les oublis. Qu’est-ce que cela signifie pour l’article ?",
      options: [
        "Une raison d’exclure ces études",
        "Un signe que le sujet n’intéresse personne",
        "La lacune qui justifie votre RQ",
      ],
      correct: 2,
      why: "Une colonne vide dans la synthèse, c’est ce que la littérature ne sait pas. C’est la lacune.",
    },
    {
      q: "Sans la carte des erreurs, le Recall est tombé de 90 % à 67 % ; sans l’anonymisation, il a à peine changé. Quelle est la conclusion ?",
      options: [
        "La carte des erreurs apporte la contribution principale, et l’anonymisation influe à peine sur la qualité",
        "Il faut retirer l’anonymisation",
        "L’ablation n’a rien montré",
      ],
      correct: 0,
      why: "Une ablation montre la contribution de chaque bloc : une chute sans la carte, et presque aucune différence sans l’anonymisation.",
    },
    {
      q: "Par quelle section est-il le plus simple de commencer à écrire l’article ?",
      options: ["Résumé", "Introduction", "Méthodes"],
      correct: 2,
      why: "Les Méthodes sont presque prêtes dans le protocole d’expérimentation. L’introduction et le résumé s’écrivent en dernier, quand les résultats sont clairs.",
    },
    {
      q: "La revue figure sur la liste, mais vous avez trouvé son site par un moteur de recherche. Pourquoi est-ce risqué ?",
      options: [
        "Ce ne l’est pas, si le site a l’air sérieux",
        "Ce peut être une revue détournée : passez par le lien de Scopus ou de WoS",
        "Seulement parce que la recherche est lente",
      ],
      correct: 1,
      why: "Les revues détournées copient l’apparence des vraies. Le chemin fiable est le lien de la liste d’indexation elle-même.",
    },
  ],
};
