import type { StudioStep } from "../types";

// Version française de src/content/m3-studio.ts. Les identifiants des champs sont ceux de la version
// russe : les réponses d’un étudiant restent attachées aux mêmes champs, quelle que soit la langue.
export const m3Studio: Record<string, StudioStep[]> = {
  "m3-l1": [
    {
      example: [
        [
          "Hypothèse",
          "Avec l’assistant, un professeur corrige un lot de 10 copies en 26 minutes au lieu de 43, avec pas plus de 13 % d’oublis",
        ],
        ["Critère d’échec", "Un temps de plus de 34 minutes, ou plus de 13 % d’oublis"],
        [
          "Plan",
          "Avant/après avec ordre contrebalancé : 12 personnes, chacune comparée à elle-même",
        ],
      ],
      fields: [
        {
          id: "trial-hypothesis",
          label: "Hypothèse et critère d’échec",
          hint: "Mot pour mot, tirés du Passeport du problème",
        },
        {
          id: "trial-design",
          label: "Plan d’expérimentation",
          hint: "Lequel, et pourquoi il convient à votre nombre de participants",
        },
      ],
    },
    {
      example: [
        [
          "Critères",
          "Professeurs de mathématiques de la 5e à la 9e année, avec au moins 1 an d’expérience, qui n’ont pas participé au développement",
        ],
        [
          "Où nous avons cherché",
          "Trois écoles, par l’intermédiaire de leurs directeurs adjoints, et non un groupe de connaissances",
        ],
        [
          "Recrutement",
          "15 invités, 13 ont accepté, 12 sont venus et ont terminé. Refus notés avec leurs raisons",
        ],
      ],
      fields: [
        {
          id: "trial-criteria",
          label: "Critères de sélection",
          hint: "Qui convient et qui ne convient pas, écrit avant les invitations",
        },
        {
          id: "trial-recruit",
          label: "Où chercher et combien de personnes inviter",
          hint: "Le canal et une réserve d’environ 20 %",
        },
        {
          id: "trial-school",
          label: "Si l’expérimentation a lieu dans une école : les accords",
          hint: "Université, directeur, professeurs, parents : qui, et avec quel document",
        },
      ],
    },
    {
      example: [
        [
          "Tâches",
          "2 lots de 10 solutions synthétiques, chacun avec 5 erreurs placées des mêmes types",
        ],
        ["Consigne", "Une seule, écrite. Le chercheur n’aide pas pendant la tâche"],
        [
          "Mesures",
          "Temps au chronomètre, oublis selon le corrigé, note de 1 à 5, entretien de 5 minutes",
        ],
      ],
      fields: [
        {
          id: "trial-tasks",
          label: "Les tâches et en quoi elles sont équivalentes",
          hint: "Longueur, difficulté, nombre d’erreurs ; aucune donnée réelle",
        },
        {
          id: "trial-metrics",
          label: "Ce que vous mesurez, avec quoi et quand",
          hint: "L’indicateur principal et les indicateurs garde-fous du Passeport du problème",
        },
        {
          id: "trial-classes",
          label: "Si les participants sont des élèves : les classes",
          hint: "Niveau, quelle classe est témoin, test initial, période",
        },
      ],
    },
    {
      example: [
        ["Objectif", "Nous testons le prototype, pas vous"],
        [
          "Données",
          "Nous notons le temps et les réponses sous les codes P1–P12 ; les solutions sont fictives",
        ],
        ["Volontariat", "Vous pouvez partir à tout moment sans explication"],
      ],
      fields: [
        {
          id: "trial-consent",
          label: "Formulaire de consentement",
          hint: "Objectif, tâche et durée, volontariat, données, contact",
        },
        {
          id: "trial-codes",
          label: "Des codes à la place des noms complets",
          hint: "Comment vous distribuez les codes et où est gardée la liste « code — nom »",
        },
      ],
    },
    {
      example: [
        [
          "Essai à blanc",
          "Un professeur ne savait pas s’il fallait écrire la cause de l’erreur et a oublié d’arrêter le chronomètre",
        ],
        [
          "Corrections",
          "Un exemple a été ajouté à la consigne ; une deuxième personne note le temps",
        ],
        ["Gel", "Le protocole a été versé dans le dépôt par un commit avant le premier participant"],
      ],
      fields: [
        {
          id: "trial-pilot",
          label: "Ce que l’essai à blanc a montré",
          hint: "Ce qui était flou ou peu pratique, et comment vous l’avez corrigé",
        },
        {
          id: "trial-exclusion",
          label: "Règles d’exclusion",
          hint: "Quand les données d’un participant ne comptent pas",
        },
        {
          id: "trial-fixed",
          label: "Date et moyen du gel",
          hint: "Par exemple, un commit dans Git avant le premier participant",
        },
      ],
    },
  ],
  "m3-l2": [
    {
      example: [
        [
          "Tableau",
          "12 lignes sous les codes P1–P12 : ordre, temps sans et avec l’assistant, oublis, note",
        ],
        [
          "Cas gênant",
          "P5 a été plus lent avec l’assistant : 35 → 38 minutes. Il est resté dans le tableau",
        ],
        ["Exclus", "Aucun : la règle d’exclusion ne s’est jamais appliquée"],
      ],
      fields: [
        {
          id: "data-table",
          label: "Votre tableau des données",
          hint: "Combien de participants, quelles colonnes, un lien vers le fichier",
        },
        {
          id: "data-excluded",
          label: "Participants exclus et raisons",
          hint: "Uniquement selon une règle du protocole ; s’il n’y en a pas, dites-le",
        },
      ],
    },
    {
      example: [
        ["Moyenne", "Sans l’assistant, 43 minutes (35–53) ; avec, 28 (24–38)"],
        ["Variation", "(43 − 28) / 43 = 35 %"],
        ["Ont progressé", "11 participants sur 12"],
      ],
      fields: [
        {
          id: "data-means",
          label: "Moyenne et étendue",
          hint: "Avant et après, avec le minimum et le maximum",
        },
        {
          id: "data-change",
          label: "Variation et nombre de participants qui ont progressé",
          hint: "Le pourcentage, et combien de participants sur combien",
        },
      ],
    },
    {
      example: [
        [
          "Indicateur principal",
          "28 minutes : objectif de 26 minutes non atteint, seuil de 34 minutes non dépassé",
        ],
        ["Garde-fous", "Oublis de 10 % pour un seuil de 13 % ; 0 nom dans les requêtes"],
        ["Verdict", "Effet partiel"],
      ],
      fields: [
        {
          id: "data-verdict",
          label: "Verdict selon le critère d’échec",
          hint: "Hypothèse confirmée, effet partiel ou hypothèse rejetée, et pourquoi",
        },
        {
          id: "data-guards",
          label: "Indicateurs garde-fous",
          hint: "Si quelque chose qui devait rester dans les limites s’est dégradé",
        },
      ],
    },
    {
      example: [
        [
          "Thèmes",
          "Les citations accélèrent la vérification : 9 sur 12 ; fausses alertes : 5 ; pas confiance dans le tableau : 3",
        ],
        ["Échec", "P5 : « Je ne me suis pas fié au tableau et j’ai tout revérifié »"],
        [
          "Explication",
          "L’écart avec l’objectif vient de la méfiance : les professeurs relisent quand même les solutions",
        ],
      ],
      fields: [
        {
          id: "data-themes",
          label: "Thèmes des entretiens",
          hint: "Le thème, combien de personnes l’évoquent, une citation",
        },
        {
          id: "data-failures",
          label: "Cas d’échec",
          hint: "Qui, ce qui s’est passé, ce que cela explique",
        },
      ],
    },
    {
      example: [
        [
          "Nouveauté",
          "La cause d’après la carte des erreurs et l’anonymisation sont confirmées ; l’accélération, seulement en partie",
        ],
        [
          "Conclusion",
          "On a observé une tendance à la baisse du temps, de 43 à 28 minutes (n = 12)",
        ],
        [
          "Étape suivante",
          "Montrer quelles étapes de la solution ont été vérifiées et pourquoi, puis mesurer à nouveau",
        ],
      ],
      fields: [
        {
          id: "data-novelty",
          label: "La déclaration de nouveauté partie par partie",
          hint: "Pour chaque partie : comment elle a été vérifiée et ce qui en est ressorti",
        },
        {
          id: "data-conclusion",
          label: "Conclusion prudente",
          hint: "Qui ne dépasse pas les données, avec la taille de l’échantillon",
        },
        {
          id: "data-limits",
          label: "Limites et étape suivante",
          hint: "Échantillon, sélection, brièveté, données ; ce que vous allez changer",
        },
      ],
    },
  ],
};
