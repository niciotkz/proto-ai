import type { StudioStep } from "../types";

// Version française de src/content/m1-studio.ts. Les identifiants des champs sont ceux de la version
// russe : les réponses d’un étudiant restent attachées aux mêmes champs, quelle que soit la langue.
export const m1Studio: Record<string, StudioStep[]> = {
  "m1-l1": [
    {
      example: [
        [
          "Problème 1",
          "Un professeur de mathématiques corrige à la main les solutions écrites des élèves : 40 minutes par lot de 10 copies, 12 lots par semaine.",
        ],
        [
          "Problème 2",
          "Le professeur rédige le rapport trimestriel sur les progrès : plusieurs heures une fois par trimestre.",
        ],
        [
          "Problème 3",
          "Le professeur essaie de prévoir la note finale d’un élève : pas de chiffre, une estimation selon ses dires.",
        ],
      ],
      fields: [
        {
          id: "problem-1",
          label: "Problème 1",
          hint: "Qui → dans quelle situation → ce qu’il perd → combien → à quelle fréquence",
        },
        {
          id: "problem-2",
          label: "Problème 2",
          hint: "Même formule. Pas de chiffre exact : mettez une estimation et signalez-la",
        },
        {
          id: "problem-3",
          label: "Problème 3",
          hint: "Une troisième option vous donne un point de comparaison",
        },
      ],
    },
    {
      example: [
        [
          "Correction des solutions",
          "Fréquence 2, coût 2, structure 2, données 1, vérifiabilité 2, sécurité 1. Total 10 sur 12 : nous le prenons.",
        ],
        ["Rapport trimestriel", "Total 7 sur 12 : trop bas, le seuil est de 9."],
        ["Prévision de la note", "Total 3 sur 12 et des zéros en données et en sécurité : écarté."],
      ],
      fields: [
        {
          id: "scores",
          label: "Notes des trois problèmes",
          hint: "Pour chacun : 6 notes de 0 à 2 et le total",
        },
        {
          id: "leader",
          label: "Quel problème vous prenez et pourquoi",
          hint: "9 points ou plus et aucun zéro en données et en sécurité",
        },
      ],
    },
    {
      example: [
        [
          "Question sur un cas",
          "« Parlez-moi de la dernière fois que vous avez corrigé des copies. Comment cela a-t-il commencé ? Où avez-vous bloqué ? »",
        ],
        [
          "Question sur le coût",
          "« Combien de temps a pris la dernière correction ? Que se passe-t-il si vous manquez une erreur ? »",
        ],
        [
          "Question sur les tentatives",
          "« Qu’avez-vous déjà essayé ? Pourquoi avez-vous abandonné ? »",
        ],
        [
          "Qui a été invité",
          "5 professeurs de mathématiques de 7e à 9e année qui corrigent eux-mêmes les copies.",
        ],
      ],
      fields: [
        {
          id: "questions",
          label: "Vos 7 questions",
          hint: "Sur le passé, pas de conditionnel, ni « IA » ni « agent »",
        },
        {
          id: "invited",
          label: "Qui vous avez invité aux entretiens",
          hint: "Au moins 5 personnes qui font ce travail elles-mêmes. Pas de noms : rôle et expérience",
        },
      ],
    },
    {
      example: [
        ["Répondant", "Professeur de mathématiques, 12 ans d’expérience, de la 7e à la 9e année."],
        [
          "Dernier cas",
          "Jeudi, a corrigé un contrôle de la 8e B : 10 copies, environ 40 minutes (selon ses dires).",
        ],
        [
          "Citation",
          "« La vérification automatique met une croix, et je relis quand même la solution de mes propres yeux. »",
        ],
        [
          "Ma conclusion",
          "Le temps part dans la recherche de l’étape où le raisonnement s’est cassé.",
        ],
      ],
      fields: [
        {
          id: "interview-1",
          label: "Compte rendu d’entretien 1",
          hint: "Rôle, dernier cas, temps, coût d’une erreur, ce qui a été essayé, 2 citations, votre conclusion",
        },
        {
          id: "interview-2",
          label: "Compte rendu d’entretien 2",
          hint: "Même modèle. Citations mot pour mot",
        },
        {
          id: "interview-3",
          label: "Compte rendu d’entretien 3",
          hint: "Signalez les chiffres : « selon ses dires » ou « mesuré »",
        },
      ],
    },
    {
      example: [
        [
          "5 pourquoi",
          "La correction est lente → elle se fait à la main → la vérification automatique voit la réponse, pas le raisonnement → la carte des erreurs typiques n’est écrite nulle part → personne n’en est responsable.",
        ],
        [
          "JTBD",
          "« Quand je reçois des solutions écrites, je veux voir tout de suite où et pourquoi le raisonnement s’est cassé, pour pouvoir donner à l’élève l’étape suivante le jour même. »",
        ],
        [
          "Décision",
          "Continuer : les trois ont décrit la perte d’eux-mêmes, donné des chiffres et leurs solutions de contournement.",
        ],
      ],
      fields: [
        {
          id: "why",
          label: "Votre chaîne de pourquoi",
          hint: "De la plainte à une cause dans le processus. Pour chaque maillon : comment vous le savez",
        },
        {
          id: "jtbd",
          label: "Votre JTBD",
          hint: "Quand [situation], je veux [action], pour [résultat]",
        },
        {
          id: "decision",
          label: "Votre décision",
          hint: "Continuer, reformuler ou abandonner. Appuyez-la sur des citations",
        },
      ],
    },
  ],
  "m1-l2": [
    {
      example: [
        [
          "Qui et situation",
          "Un professeur de mathématiques de 7e à 9e année cherche l’étape où le raisonnement d’un élève s’est cassé.",
        ],
        ["Pertes", "40 minutes × 12 lots = 8 heures par semaine (selon leurs dires, 3 entretiens)."],
        [
          "Cause profonde",
          "La carte des erreurs typiques n’est pas écrite ; la vérification automatique voit la réponse, pas le raisonnement.",
        ],
      ],
      fields: [
        {
          id: "card",
          label: "Votre fiche du problème",
          hint: "Qui souffre, situation, comment on fait aujourd’hui, pertes avec leurs sources, cause, preuves, réussite",
        },
      ],
    },
    {
      example: [
        [
          "Problem Statement",
          "En corrigeant des solutions écrites, un professeur de mathématiques cherche à la main où le raisonnement s’est cassé, passe environ 40 minutes par lot de 10 copies et, dans 1 cas sur 10, manque la cause d’une erreur.",
        ],
        [
          "HMW",
          "Comment pourrions-nous réduire le temps de correction sans augmenter le nombre de causes d’erreurs manquées ?",
        ],
      ],
      fields: [
        {
          id: "statement",
          label: "Votre Problem Statement",
          hint: "Qui → quand → ce qui gêne → conséquence. Sans mots de solution, avec un chiffre",
        },
        {
          id: "hmw",
          label: "Votre HMW",
          hint: "Écrivez 3 variantes « Comment pourrions-nous… » et marquez celle que vous avez choisie",
        },
      ],
    },
    {
      example: [
        ["Direct", "Un tuteur IA de mathématiques étranger."],
        ["Indirect", "Vérification automatique des tests selon un corrigé, un chat IA généraliste."],
        ["Manuel", "Un tableau des erreurs typiques dans Excel, un collègue méthodologue."],
        ["Ne rien faire", "Regarder seulement la réponse, sans lire le raisonnement."],
      ],
      fields: [
        {
          id: "analogs",
          label: "Vos analogues",
          hint: "Au moins 5 analogues de 3 types. Pour chacun : le type et où vous l’avez trouvé",
        },
        {
          id: "protocol",
          label: "Journal de recherche",
          hint: "Date | Source | Requête | Trouvés | Pertinents | Conclusion",
        },
      ],
    },
    {
      example: [
        [
          "Critères",
          "Rapidité, cause de l’erreur, russe et kazakh, carte des erreurs, confidentialité : tous sont ressortis des entretiens.",
        ],
        [
          "Ce que cela montre",
          "La vérification automatique est rapide mais ne voit pas la cause. Le méthodologue voit la cause mais il est lent.",
        ],
      ],
      fields: [
        {
          id: "matrix",
          label: "Votre matrice des analogues",
          hint: "Lignes : les analogues ; colonnes : les critères issus des entretiens. Notes : +, ±, −, ? et la source de chacune",
        },
      ],
    },
    {
      example: [
        [
          "Espace blanc",
          "Une analyse rapide des causes d’erreurs grâce à la carte des erreurs, sans envoyer les noms des élèves à l’extérieur.",
        ],
        [
          "Citations",
          "« On ne peut pas coller une copie dans un chat, il y a le nom et la classe de l’enfant » ; « Il y a un seul manuel, mais chaque classe fait ses propres erreurs. »",
        ],
      ],
      fields: [
        {
          id: "gap",
          label: "Votre espace blanc",
          hint: "Faible chez tous, important pour les gens, à votre portée. Appuyez-le sur 2 citations",
        },
        {
          id: "gap-risk",
          label: "Pourquoi cet espace est encore vide",
          hint: "Notez la réponse comme un risque : l’expérimentation la testera",
        },
      ],
    },
  ],
  "m1-l3": [
    {
      example: [
        ["Type de nouveauté", "Une nouvelle combinaison et une nouvelle contrainte."],
        [
          "Déclaration",
          "Contrairement à la correction manuelle et aux chats IA généralistes, la solution identifie la cause d’une erreur grâce à la carte des erreurs typiques et n’envoie au modèle que du texte anonymisé.",
        ],
      ],
      fields: [
        {
          id: "novelty",
          label: "Votre déclaration de nouveauté",
          hint: "Contrairement à [analogues], notre solution [différence], ce qui permet [effet], comme le confirme [quoi]",
        },
      ],
    },
    {
      example: [
        [
          "À qui appartiennent les droits",
          "Les droits appartiennent à l’auteur ; ce n’est pas une œuvre de service.",
        ],
        [
          "Composants tiers",
          "Bibliothèques sous MIT et Apache-2.0, un modèle via une API, conditions vérifiées.",
        ],
        ["Données", "Des copies synthétiques, sans données d’élèves."],
      ],
      fields: [
        {
          id: "rights",
          label: "Vos 3 lignes sur les droits",
          hint: "À qui appartient le résultat ; quels composants tiers et à quelles conditions ; quelles données et si vous avez le droit de les utiliser",
        },
      ],
    },
    {
      example: [
        [
          "Comment on a mesuré",
          "2 professeurs × 3 lots = 6 mesures sur des copies synthétiques avec des erreurs placées à l’avance.",
        ],
        [
          "Résultat",
          "38, 42, 47, 35, 44, 51 minutes. Moyenne 43, écart de 35 à 51. La cause a été manquée dans 4 cas sur 30 (13 %).",
        ],
      ],
      fields: [
        {
          id: "baseline-plan",
          label: "Plan de mesure",
          hint: "3 tâches identiques, un corrigé, au moins 2 participants, ce que vous mesurez et avec quoi",
        },
        {
          id: "baseline",
          label: "Résultat de la mesure",
          hint: "Toutes les valeurs, la moyenne, l’écart et le nombre de participants",
        },
      ],
    },
    {
      example: [
        [
          "Hypothèse",
          "L’agent fera passer la correction d’un lot de 43 à 26 minutes avec des oublis ne dépassant pas 13 %, parce qu’il signale à l’avance l’étape, la cause de l’erreur et l’exercice suivant.",
        ],
        [
          "Critère d’échec",
          "L’hypothèse est fausse si le temps dépasse 34 minutes ou si les oublis dépassent 13 %.",
        ],
        [
          "Indicateurs",
          "Principal : le temps par lot. Garde-fous : les oublis ; les noms et classes dans les requêtes au modèle.",
        ],
      ],
      fields: [
        {
          id: "hypothesis",
          label: "Votre hypothèse",
          hint: "Nous pensons que [solution] pour [qui] fera passer [indicateur] de [référence] à [cible], parce que [mécanisme]. Fausse si [seuil]",
        },
        {
          id: "metrics",
          label: "Vos indicateurs",
          hint: "Un principal et 1 ou 2 garde-fous : référence, cible, comment mesurer",
        },
      ],
    },
    {
      example: [
        [
          "Le Passeport du cas",
          "Problème, 3 entretiens, 6 analogues et un espace blanc, nouveauté et droits, l’hypothèse 43 → 26 minutes et les indicateurs : le tout sur 1 à 2 pages.",
        ],
      ],
      fields: [
        {
          id: "passport",
          label: "Ce qui reste avant de rendre",
          hint: "Parcourez la liste de contrôle et notez ce qui manque à votre Passeport",
        },
      ],
    },
  ],
};
