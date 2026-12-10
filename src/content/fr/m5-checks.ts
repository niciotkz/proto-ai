import type { QuizItem } from "../types";

// Version française de src/content/m5-checks.ts : une question rapide pour chaque étape d’une leçon.
export const m5Checks: Record<string, QuizItem[]> = {
  "m5-l1": [
    {
      q: "Les professeurs sont ravis du prototype. Cela veut-il dire que l’école l’achètera ?",
      options: [
        "Oui : si l’utilisateur l’aime, il achètera",
        "Non : c’est le directeur qui paie, et il a sa propre question : est-ce que ce sera rentable",
        "Oui, s’il y a plus de trois professeurs",
      ],
      correct: 1,
      why: "L’utilisateur et l’acheteur sont des personnes différentes. L’acheteur s’intéresse à la rentabilité et aux risques, pas au confort.",
    },
    {
      q: "Les réseaux d’écoles ont de gros budgets, mais un achat y prend un an. Par qui commencez-vous ?",
      options: [
        "Les réseaux : il y a plus d’argent",
        "Tout le monde à la fois, pour ne rien manquer",
        "Les écoles privées : le besoin est là, le budget aussi, et on les joint facilement",
      ],
      correct: 2,
      why: "Le premier segment se choisit selon les trois signes à la fois. Un gros budget sans accès, ce sont des ventes longues et pas d’argent.",
    },
    {
      q: "Le bénéfice est de 65 000 ₸ par mois et le prix de 25 000 ₸. Comment marquez-vous le bloc « Revenus » du Canvas si personne n’a encore payé ?",
      options: [
        "Comme confirmé : il y a bien un calcul",
        "Comme une hypothèse : seul un paiement ou une lettre d’intention le confirmera",
        "Retirer le bloc jusqu’aux premières ventes",
      ],
      correct: 1,
      why: "Un calcul du bénéfice justifie le prix, mais ne prouve pas qu’on paiera. Le Canvas montre honnêtement ce qui reste une hypothèse.",
    },
    {
      q: "Le marché de l’IA dans l’éducation pèse 10 milliards de dollars. « 1 % nous suffira. » Qu’est-ce qui ne va pas ?",
      options: [
        "Ce n’est pas un calcul : le nombre de clients, le prix et la fréquence ne sont pas indiqués",
        "1 %, c’est trop modeste",
        "Le marché doit être exprimé en tenge",
      ],
      correct: 0,
      why: "Un pourcentage d’un grand nombre s’ajuste pour donner n’importe quel chiffre. Une estimation ascendante se vérifie.",
    },
    {
      q: "Quelle question amènera l’acheteur à dire la vérité sur le budget ?",
      options: [
        "Combien paieriez-vous pour un tel service ?",
        "Quel outil similaire avez-vous acheté en dernier, et sur quel budget ?",
        "Notre prototype vous plaît-il ?",
      ],
      correct: 1,
      why: "Les achats passés montrent le vrai budget et le vrai processus. Les promesses sur l’avenir ne valent rien.",
    },
  ],
  "m5-l2": [
    {
      q: "Un lot demande 0,08 $ de requêtes au modèle. Où prenez-vous ce prix ?",
      options: [
        "Dans la grille tarifaire actuelle du fournisseur, avec la date",
        "Dans un article de l’an dernier",
        "Supposer que les modèles vont bientôt baisser",
      ],
      correct: 0,
      why: "Les prix des modèles changent. Un calcul fondé sur la grille tarifaire actuelle, avec une date, se vérifie et se met à jour.",
    },
    {
      q: "La marge moyenne est de 88 %, mais pour un client à 500 lots elle tombe à 16 %. Qu’est-ce que cela signifie ?",
      options: [
        "Rien : seule la moyenne compte",
        "Sans limites, les clients actifs mangeront le bénéfice",
        "Le prix doit être multiplié par cinq pour tout le monde",
      ],
      correct: 1,
      why: "Dans un produit d’IA, les coûts augmentent avec la charge de travail du client. Les limites de l’offre protègent la marge.",
    },
    {
      q: "30 personnes ont laissé leurs coordonnées, et 1 école a payé un pilote. Qu’est-ce qui compte le plus ?",
      options: ["Les 30 contacts", "C’est équivalent", "Le pilote payant"],
      correct: 2,
      why: "Ce qui compte, c’est ce que les gens ont fait et payé. Un paiement est un signal d’un échelon au-dessus d’une liste d’attente.",
    },
    {
      q: "Que doit entendre l’auditeur d’un pitch à la fin ?",
      options: [
        "Merci de votre attention",
        "La demande : de combien vous avez besoin, et pour quoi",
        "La liste de toutes les fonctions",
      ],
      correct: 1,
      why: "Sans demande, le pitch ne débouche sur rien : l’auditeur ne sait pas comment il peut aider.",
    },
    {
      q: "À la répétition, les auditeurs n’ont retenu que le design. Que faites-vous ?",
      options: [
        "Déplacer l’accent : le problème, les chiffres et la demande doivent ressortir davantage",
        "Rien : l’important, c’est que ça leur ait plu",
        "Ajouter des diapositives",
      ],
      correct: 0,
      why: "Un pitch se teste à voix haute : s’ils ont retenu autre chose, l’essentiel est mal passé.",
    },
  ],
  "m5-l3": [
    {
      q: "La première école est prête à payer un pilote. Que faut-il maintenant ?",
      options: [
        "Le statut de participant d’Astana Hub",
        "S’immatriculer comme entrepreneur individuel (IP) ou comme TOO pour signer un contrat",
        "Rien : l’argent peut arriver sur une carte bancaire",
      ],
      correct: 1,
      why: "Un pilote payant déclenche l’immatriculation. Le statut et les programmes sont des décisions distinctes.",
    },
    {
      q: "Le prototype ne fonctionne que sur vos données synthétiques. Quel TRL pouvez-vous indiquer honnêtement ?",
      options: [
        "Pas plus haut que celui dont les critères sont entièrement remplis",
        "TRL 7 : le prototype fonctionne bel et bien",
        "TRL 9, pour passer le concours",
      ],
      correct: 0,
      why: "Un niveau n’est atteint que si ses critères sont entièrement remplis. Une surestimation se voit lors de l’expertise.",
    },
    {
      q: "La note la plus basse de l’auto-évaluation est « Cofinancement : 1 ». Qu’en découle-t-il ?",
      options: [
        "Cacher ce critère",
        "Rien : c’est un critère sans importance",
        "Commencer le plan sur 90 jours par la recherche d’un partenaire et de lettres d’intention",
      ],
      correct: 2,
      why: "Les critères faibles montrent quoi faire ensuite. Le plan comble d’abord le point le plus faible.",
    },
    {
      q: "Vous utilisez une bibliothèque sous licence MIT. Que notez-vous dans le registre des droits ?",
      options: [
        "Rien : elle est gratuite",
        "Le titulaire, la licence MIT comme base et l’obligation de conserver la mention de copyright",
        "Que le code est désormais à vous",
      ],
      correct: 1,
      why: "Vous pouvez utiliser ce qui appartient à d’autres s’il y a une base. Le registre le montre à un partenaire et à un programme.",
    },
    {
      q: "Au bout de 30 jours, il n’y a aucune lettre d’intention. Que dit le plan ?",
      options: [
        "Continuer comme avant : la chance finira peut-être par sourire",
        "Demander tout de suite une subvention de l’État",
        "Le critère d’arrêt s’est déclenché : revoir le segment",
      ],
      correct: 2,
      why: "Le critère d’arrêt s’écrit à l’avance pour ne pas passer des mois sur ce qui ne marche pas.",
    },
  ],
};
