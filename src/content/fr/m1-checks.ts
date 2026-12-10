import type { QuizItem } from "../types";

// Version française de src/content/m1-checks.ts : une question rapide pour chaque étape d’une leçon.
export const m1Checks: Record<string, QuizItem[]> = {
  "m1-l1": [
    {
      q: "Laquelle de ces formulations décrit un problème plutôt qu’une idée ?",
      options: [
        "Un chatbot pour les écoles",
        "Un professeur principal passe 3 heures par semaine à rassembler les réponses des parents depuis trois groupes de discussion",
        "Un assistant intelligent pour les enseignants",
      ],
      correct: 1,
      why: "Il y a qui, la situation, la perte et un chiffre. Les autres sont des idées : on ne sait pas ce qu’elles corrigent.",
    },
    {
      q: "Un problème a obtenu 11 sur 12, mais il a 0 en « Données ». Que faites-vous ?",
      options: [
        "Le prendre : le total dépasse le seuil",
        "Le passer à 1 et continuer",
        "L’écarter : un zéro en données l’exclut, quel que soit le total",
      ],
      correct: 2,
      why: "Sans exemples, le projet ne peut pas être testé : un zéro en données est un critère d’arrêt.",
    },
    {
      q: "Quelle question obtient un fait plutôt que de la politesse ?",
      options: [
        "Combien de temps a pris votre dernière séance de correction ?",
        "Un tel service vous serait-il pratique ?",
        "Est-ce un gros problème pour vous ?",
      ],
      correct: 0,
      why: "Une question sur un cas passé précis obtient un fait. Les opinions et le conditionnel obtiennent des réponses polies.",
    },
    {
      q: "La personne interrogée a dit : « En général, ça prend environ une heure. » Comment le notez-vous ?",
      options: [
        "Comme une mesure : 60 minutes",
        "Comme un chiffre « selon ses dires », et vous l’interrogez sur le dernier cas",
        "Ne pas le noter : c’est imprécis",
      ],
      correct: 1,
      why: "Les gens estiment mal leur propre temps. Le chiffre est noté « selon ses dires » et vérifié par une mesure à la leçon 3.",
    },
    {
      q: "Deux personnes sur trois ont décrit la perte d’elles-mêmes, donné des chiffres et leurs solutions de contournement. Quelle décision ?",
      options: [
        "L’écarter : tout le monde n’était pas d’accord",
        "Lancer un sondage au lieu de décider",
        "Continuer",
      ],
      correct: 2,
      why: "Il suffit qu’au moins 2 sur 3 aient décrit le problème d’elles-mêmes, se soient souvenues d’un cas, aient donné des chiffres et une solution de contournement.",
    },
  ],
  "m1-l2": [
    {
      q: "La fiche dit : « le professeur perd 8 heures par semaine ». Que manque-t-il ?",
      options: [
        "La source du chiffre : entretien, mesure ou estimation",
        "Le nom du futur produit",
        "La liste des fonctionnalités de l’agent",
      ],
      correct: 0,
      why: "Chaque chiffre de la fiche a une source. Si c’est votre estimation, dites-le.",
    },
    {
      q: "Qu’est-ce qui ne va pas dans « Les professeurs ont besoin d’un agent IA pour vérifier les travaux » ?",
      options: [
        "Il y a trop peu de mots",
        "C’est une solution : il n’y a ni perte ni chiffres",
        "La langue de l’interface n’est pas indiquée",
      ],
      correct: 1,
      why: "Un Problem Statement décrit le problème : qui, quand, ce qui gêne et la conséquence. Il ne nomme aucune solution.",
    },
    {
      q: "Les répondants tiennent un tableau des erreurs dans Excel. Est-ce un analogue ?",
      options: [
        "Non : ce n’est pas un produit",
        "Seulement si le tableau est payant",
        "Oui : c’est une façon manuelle de résoudre le problème aujourd’hui",
      ],
      correct: 2,
      why: "Un analogue, c’est toute façon dont le problème est résolu aujourd’hui. On vous comparera d’abord à l’Excel habituel.",
    },
    {
      q: "D’où viennent les critères de la matrice des analogues ?",
      options: [
        "De votre idée : ce que votre agent sait faire",
        "Des entretiens : ce que les gens ont jugé important",
        "De la publicité des analogues",
      ],
      correct: 1,
      why: "Des critères choisis pour convenir à votre idée vous montreront toujours comme le meilleur. Prenez ce que les répondants ont cité.",
    },
    {
      q: "Vous avez trouvé un manque qui compte pour les gens. Que demandez-vous avant de vous réjouir ?",
      options: [
        "Pourquoi cet espace est-il encore vide ?",
        "Comment allons-nous appeler le produit ?",
        "Combien coûte la publicité ?",
      ],
      correct: 0,
      why: "Peut-être le marché est-il petit ou la tâche plus difficile qu’il n’y paraît. La réponse est notée comme un risque et testée lors de l’expérimentation.",
    },
  ],
  "m1-l3": [
    {
      q: "Pourquoi « le premier au monde » n’est-il pas une nouveauté valable ?",
      options: [
        "Cela paraît prétentieux",
        "C’est impossible à prouver : vous ne connaissez que ce que vous avez trouvé",
        "Tout le monde l’écrit déjà",
      ],
      correct: 1,
      why: "Écrivez « parmi les analogues trouvés » : cela peut être vérifié avec le journal de recherche et la matrice.",
    },
    {
      q: "Vous construisez le projet sur commande de votre employeur. Que vérifiez-vous d’abord ?",
      options: [
        "Le contrat de travail : à qui appartiennent les droits",
        "La couleur du logo",
        "Le nombre d’étoiles GitHub des bibliothèques",
      ],
      correct: 0,
      why: "Par défaut, les droits patrimoniaux sur une œuvre de service appartiennent à l’employeur, sauf disposition contraire du contrat.",
    },
    {
      q: "Pourquoi mesurer une valeur de référence si les entretiens ont déjà dit « environ 40 minutes » ?",
      options: [
        "Inutile : trois entretiens suffisent",
        "Pour rendre le rapport plus long",
        "Un chiffre selon leurs dires est une estimation ; une mesure l’affine et montre l’écart",
      ],
      correct: 2,
      why: "Dans le cas, la mesure a donné 43 minutes avec un écart de 35 à 51. Sans point de départ, l’effet ne peut pas être prouvé.",
    },
    {
      q: "L’hypothèse a pour cible « de 43 à 26 minutes ». Que manque-t-il encore ?",
      options: [
        "Le nom du modèle",
        "Un critère d’échec : le seuil à partir duquel l’hypothèse est fausse",
        "La liste de toutes les fonctionnalités",
      ],
      correct: 1,
      why: "Sans seuil écrit à l’avance, n’importe quel résultat peut être présenté comme un succès.",
    },
    {
      q: "Qu’est-ce qui est joint au Passeport à part, et non dans ses 1 à 2 pages ?",
      options: [
        "Le Problem Statement",
        "L’hypothèse",
        "Les comptes rendus d’entretien et le journal de recherche",
      ],
      correct: 2,
      why: "Le Passeport fait 1 à 2 pages ; les comptes rendus et le journal vont en annexe.",
    },
  ],
};
