import type { StudioStep } from "../types";

// Version française de src/content/m4-studio.ts. Les identifiants des champs sont ceux de la version
// russe : les réponses d’un étudiant restent attachées aux mêmes champs, quelle que soit la langue.
export const m4Studio: Record<string, StudioStep[]> = {
  "m4-l1": [
    {
      example: [
        [
          "Contribution",
          "Corriger à l’aide d’une carte explicite des erreurs typiques réduit la part de causes manquées par rapport à une requête générique à un modèle",
        ],
        [
          "RQ",
          "Dans quelle mesure une carte explicite des erreurs modifie-t-elle la part de causes manquées lors de la correction de solutions de mathématiques en russe, par rapport à une requête générique à un modèle ?",
        ],
        ["Type d’article", "Une étude pilote : 12 professeurs, copies synthétiques"],
      ],
      fields: [
        {
          id: "contribution",
          label: "Contribution (pas plus de trois)",
          hint: "Ce que l’on sait maintenant ; testez-la sans le nom du prototype",
        },
        {
          id: "rq",
          label: "Question de recherche",
          hint: "Comment [intervention] modifie-t-elle [indicateur] chez [qui] dans [conditions] par rapport à [point de comparaison] ?",
        },
        {
          id: "paper-type",
          label: "Type d’article",
          hint: "Étude pilote, étude de cas, article méthodologique ou revue de littérature, et pourquoi",
        },
      ],
    },
    {
      example: [
        [
          "Protocole",
          "Google Scholar et CyberLeninka : 120 trouvés → 34 d’après le titre → 12 d’après le résumé → 10 lus",
        ],
        [
          "Synthèse",
          "A a mesuré le temps, B la qualité sans humains, C la méfiance sans mesures",
        ],
        [
          "Lacune",
          "L’effet d’une carte explicite des erreurs sur les oublis dans le travail d’un professeur n’a pas été étudié",
        ],
      ],
      fields: [
        {
          id: "search",
          label: "Protocole de recherche",
          hint: "Bases, requêtes, dates, combien de sources trouvées et retenues",
        },
        {
          id: "synthesis",
          label: "Tableau de synthèse : les 5 premières sources",
          hint: "Source | méthode | résultat | limite | lien avec la RQ",
        },
        {
          id: "gap",
          label: "La lacune en une phrase",
          hint: "Ce que les études de votre tableau n’ont pas examiné",
        },
      ],
    },
    {
      example: [
        [
          "Reproductibilité",
          "Modèle et version, date de lancement, prompt complet, un jeu synthétique de 20 copies",
        ],
        [
          "Ablation",
          "Sans la carte des erreurs : Recall 90 % → 67 % ; sans l’anonymisation : 93 %",
        ],
        [
          "Menaces",
          "Effet d’apprentissage, 12 professeurs, temps ≠ qualité, un petit échantillon",
        ],
      ],
      fields: [
        {
          id: "reproduce",
          label: "Ce que vous noterez pour la reproductibilité",
          hint: "Modèle, version, date, prompt, données, point de comparaison",
        },
        {
          id: "ablation",
          label: "Plan d’ablation",
          hint: "Quel composant vous désactiverez, sur quel jeu, ce que vous comparerez",
        },
        {
          id: "validity",
          label: "Menaces à la validité",
          hint: "Interne, externe, de construit, statistique, et ce qui a été fait",
        },
      ],
    },
    {
      example: [
        [
          "Méthodes",
          "Plan avant/après avec ordre contrebalancé, 12 professeurs, 2 lots, le prototype et le modèle avec sa version",
        ],
        [
          "Résultats",
          "43 → 28 minutes (n = 12), oublis 13 % → 10 %, thèmes des entretiens",
        ],
        [
          "Discussion",
          "Un effet partiel ; la méfiance explique l’écart ; l’échantillon est petit",
        ],
      ],
      fields: [
        {
          id: "imrad",
          label: "Squelette IMRaD",
          hint: "3 à 5 points pour l’Introduction, les Méthodes, les Résultats et la Discussion",
        },
        {
          id: "ai-statement",
          label: "Déclaration d’utilisation de l’IA",
          hint: "Outil, version, objectif, responsabilité de l’auteur",
        },
      ],
    },
    {
      example: [
        [
          "Revue 1",
          "Une revue de la liste des publications du Kazakhstan, trouvée par son ISSN, son site ouvert par le lien de la liste",
        ],
        ["Revue 2", "Une conférence étudiante de l’université : de premiers retours"],
        [
          "Protection",
          "Pas de brevet prévu : l’agent est un programme ; décision prise avec le service de valorisation",
        ],
      ],
      fields: [
        {
          id: "venues",
          label: "2 revues et comment vous les avez vérifiées",
          hint: "Scopus, WoS, liste du Kazakhstan, DOAJ, signes de pratiques prédatrices",
        },
        {
          id: "protection",
          label: "La protection avant la publication",
          hint: "Est-elle nécessaire, et qu’avez-vous décidé avec le service de valorisation",
        },
      ],
    },
  ],
};
