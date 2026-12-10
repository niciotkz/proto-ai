import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m5-l2",
  num: 17,
  title: "Économie unitaire, demande, pitch",
  hours: 2,
  goal: "Calculer l’économie d’un produit d’IA, prouver la demande et construire un pitch deck.",
  outcome:
    "Un tableau d’économie unitaire, une échelle de preuves et un pitch deck de 10 à 12 diapositives.",
  theory: [
    {
      h: "Pourquoi cette leçon : la croissance peut augmenter les pertes",
      figure: {
        kind: "contrast",
        title: "Logiciel ordinaire et produit d’IA",
        bad: "Ce que l’on attend",
        good: "Ce qui se passe vraiment pour un produit d’IA",
        rows: [
          [
            "Un nouveau client ne coûte presque rien",
            "Chaque requête au modèle coûte de l’argent",
          ],
          [
            "Plus de clients, c’est plus de bénéfice",
            "Un client actif peut manger la marge",
          ],
          ["Le prix du modèle n’a pas d’importance", "Calculez au prix actuel du modèle"],
        ],
      },
      p: [
        "Si vous perdez de l’argent sur un client, chaque nouveau client augmente la perte. Pour un produit d’IA, c’est particulièrement dangereux : les coûts augmentent avec la quantité de travail du client.",
        "Cette leçon explique comment calculer l’économie d’un client, prouver la demande par des actes plutôt que par des mots, et présenter le projet en 3 minutes.",
      ],
      rule: "D’abord l’économie unitaire, ensuite la croissance. Faire passer à l’échelle un modèle déficitaire, c’est perdre de l’argent plus vite.",
      example:
        "Selon The Wall Street Journal (2023), l’assistant de programmation GitHub Copilot, vendu 10 $ par mois, perdait en moyenne plus de 20 $ par utilisateur, et les utilisateurs les plus actifs coûtaient jusqu’à 80 $. Un abonnement illimité à un produit d’IA est un risque même pour Microsoft.",
    },
    {
      h: "Ce que sont une unité, le COGS, la marge, le CAC, la LTV et la traction",
      figure: {
        kind: "formula",
        title: "L’économie d’un client",
        parts: [
          { label: "ARPU", value: "25 000 ₸ par mois" },
          { label: "COGS", value: "3 000 ₸" },
          { label: "Marge", value: "88 %" },
          { label: "CAC", value: "60 000 ₸" },
          { label: "LTV / CAC", value: "4,4" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : gagnez-vous de l’argent sur chaque client, et existe-t-il une vraie demande ? Taux de change indicatif : 500 ₸ pour 1 $.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Unité",
            "L’unité sur laquelle vous gagnez : un client par mois",
            "Pour calculer l’économie pas à pas",
          ],
          ["COGS", "Les coûts directs par client", "Requêtes au modèle, hébergement, assistance"],
          [
            "Marge brute",
            "La part du chiffre d’affaires qui reste après les coûts directs",
            "Ce qui reste pour la croissance",
          ],
          [
            "CAC / LTV",
            "Coût d’acquisition d’un client / valeur d’un client sur sa durée de vie",
            "Si l’acquisition est rentable",
          ],
          ["Traction", "Des signes de demande confirmés", "Prouver la demande par des actes"],
          [
            "Moat (fossé défensif)",
            "La protection contre la copie",
            "Pourquoi on ne peut pas vous copier en un week-end",
          ],
        ],
      },
    },
    {
      h: "Par où commencer : les 5 étapes de cette leçon",
      figure: {
        kind: "route",
        title: "Le parcours de la leçon",
        items: [
          { title: "Coûts", result: "Le COGS d’un client", tag: "10 min" },
          { title: "Marge et LTV", result: "Y compris un client actif", tag: "15 min" },
          { title: "Demande", result: "Un échelon et l’étape suivante", tag: "5 min" },
          { title: "Pitch deck", result: "10 à 12 diapositives", tag: "20 min" },
          { title: "Présentation", result: "3 minutes et des retours", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous calculez l’économie, vérifiez la demande et construisez un pitch. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Calculez le COGS d’une tâche et d’un client",
            "10 minutes",
            "Les coûts par client",
          ],
          [
            "2",
            "Fixez un prix ; calculez la marge, le CAC et la LTV",
            "15 minutes",
            "Un tableau d’économie unitaire",
          ],
          [
            "3",
            "Trouvez votre échelon de demande et votre protection contre la copie",
            "5 minutes",
            "Un plan pour l’échelon suivant",
          ],
          ["4", "Construisez un pitch deck", "20 minutes", "10 à 12 diapositives"],
          ["5", "Présentez en 3 minutes", "10 minutes", "Des retours et des corrections"],
        ],
      },
      rule: "Le prix du modèle change. Notez la source et la date pour chaque coût de requête.",
    },
    {
      h: "Étape 1. Calculez les coûts par client",
      figure: {
        kind: "equation",
        title: "Le COGS d’un client dans le cas",
        items: [
          { value: "52", label: "lots par mois" },
          { value: "40 ₸", label: "requêtes au modèle par lot (0,08 $)" },
          { value: "920 ₸", label: "hébergement et assistance" },
          { value: "3 000 ₸", label: "COGS par mois" },
        ],
        ops: ["×", "+", "="],
      },
      p: [
        "Pourquoi : l’unité est ce sur quoi vous gagnez, ici un client par mois. Si vous perdez sur une unité, la croissance ne fait qu’augmenter la perte. Taux de change indicatif : 500 ₸ pour 1 $.",
      ],
      table: {
        head: ["Indicateur", "Comment le calculer", "Dans le cas du cours"],
        rows: [
          ["Chiffre d’affaires (ARPU)", "Ce qu’un client paie par mois", "25 000 ₸"],
          [
            "COGS",
            "Les coûts directs par client et par mois",
            "52 lots × 0,08 $ × 500 ₸ = 2 080 ₸, plus hébergement et assistance 920 ₸ = 3 000 ₸",
          ],
        ],
      },
      rule: "Prenez le coût d’une requête dans la grille tarifaire actuelle du fournisseur et notez la date. Dans six mois, il peut être différent.",
    },
    {
      h: "Étape 2. Calculez la marge, le CAC et la LTV",
      figure: {
        kind: "equation",
        title: "LTV / CAC dans le cas (repère : au moins 3)",
        items: [
          { value: "264 000 ₸", label: "LTV : 25 000 × 0,88 × 12" },
          { value: "60 000 ₸", label: "CAC" },
          { value: "4,4", label: "rentable avec de la marge" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Pourquoi : la marge montre ce qui reste de chaque client, et le ratio LTV / CAC montre si l’acquisition d’un client est rentable.",
      ],
      table: {
        head: ["Indicateur", "Comment le calculer", "Dans le cas du cours"],
        rows: [
          [
            "Marge brute",
            "(chiffre d’affaires − COGS) / chiffre d’affaires",
            "(25 000 − 3 000) / 25 000 = 88 %",
          ],
          [
            "CAC",
            "Le coût d’acquisition d’un client",
            "60 000 ₸ : rendez-vous, démonstrations, publicité",
          ],
          [
            "LTV",
            "ARPU × marge × durée de vie en mois",
            "25 000 × 0,88 × 12 = 264 000 ₸",
          ],
          ["LTV / CAC", "Repère : au moins 3", "264 000 / 60 000 = 4,4"],
          [
            "Retour sur le CAC",
            "CAC / (ARPU × marge)",
            "60 000 / 22 000 ≈ 2,7 mois",
          ],
        ],
      },
      rule: "Indiquez vos hypothèses : d’où viennent la durée de vie de 12 mois et le CAC de 60 000 ₸. Tant qu’il n’y a pas de ventes, ce sont des estimations, pas des faits.",
    },
    {
      h: "Étape 2. Vérifiez votre client le plus actif",
      figure: {
        kind: "bars",
        title: "Marge à un prix de 25 000 ₸, %",
        groups: [
          {
            label: "Lots par mois",
            bars: [
              { label: "Typique : 52", value: 88 },
              { label: "Actif : 200", value: 64, accent: true },
              { label: "Cas extrême : 500", value: 16, accent: true },
            ],
          },
        ],
      },
      p: [
        "Pourquoi : dans un logiciel ordinaire, un nouveau client ne coûte presque rien. Ici, chaque appel au modèle est un coût variable : avec un abonnement, la marge dépend donc de la quantité de travail du client.",
      ],
      table: {
        head: ["Client à un prix de 25 000 ₸", "Lots par mois", "COGS", "Marge"],
        rows: [
          ["Typique", "52", "3 000 ₸", "88 %"],
          ["Actif", "200", "8 920 ₸", "64 %"],
          ["Cas extrême", "500", "20 920 ₸", "16 %"],
        ],
      },
      rule: "Prévoyez des limites dans l’offre et suivez les coûts par client. Calculez au prix actuel du modèle, pas à un prix futur.",
    },
    {
      h: "Étape 3. Trouvez votre échelon de demande",
      figure: {
        kind: "stages",
        title: "L’échelle des preuves de demande dans le cas",
        here: "Le cas aujourd’hui",
        current: 3,
        items: [
          { title: "Entretiens", text: "Ont parlé du problème" },
          { title: "Liste d’attente", text: "Ont laissé leurs coordonnées" },
          { title: "LOI", text: "Prêts par écrit à essayer" },
          { title: "Pilote", text: "L’utilisent ; un pilote payant compte plus" },
          { title: "Paiement répété", text: "Ont payé et sont revenus" },
        ],
      },
      p: [
        "Pourquoi : la traction, ce sont des signes de demande confirmés. Chaque échelon suivant coûte plus cher au client : il en dit donc plus sur la demande.",
      ],
      table: {
        head: ["Échelon", "Ce que c’est", "Force du signal", "Dans le cas du cours"],
        rows: [
          ["Entretiens", "Ont parlé du problème", "Faible", "12 professeurs et 3 acheteurs"],
          ["Liste d’attente", "Ont laissé leurs coordonnées", "Faible", "30 inscriptions"],
          [
            "Lettre d’intention (LOI)",
            "Prêts par écrit à essayer, en général sans obligation d’achat",
            "Moyenne",
            "3 écoles",
          ],
          [
            "Pilote",
            "L’utilisent sur leurs propres tâches ; un pilote payant compte plus qu’un pilote gratuit",
            "Forte",
            "1 pilote payant",
          ],
          [
            "Prépaiement et achat répété",
            "Ont payé et sont revenus",
            "La plus forte",
            "Un renouvellement un mois plus tard",
          ],
        ],
      },
      rule: "Ce qui compte, c’est ce que les gens ont fait, pas ce qu’ils ont dit.",
    },
    {
      h: "Étape 3. Nommez votre protection contre la copie",
      figure: {
        kind: "cards",
        title: "Ce qui est difficile à copier dans le cas",
        items: [
          {
            title: "Données sous licence",
            text: "Des exemples anonymisés fournis par des partenaires",
            note: "Les autres n’en ont pas",
          },
          {
            title: "Règles métier",
            text: "Une bibliothèque de cartes des erreurs",
            note: "Demande du savoir et du temps",
          },
          {
            title: "Intégrations",
            text: "Le carnet de notes électronique",
            note: "Difficile d’en partir",
          },
          { title: "Équipe", text: "Un professeur dans l’équipe", note: "La confiance des clients" },
        ],
      },
      p: [
        "Pourquoi : un moat, c’est ce qui empêche qu’on vous copie en un week-end. « Nous avons le meilleur prompt » n’est pas une protection : il se reproduit facilement, et un nouveau modèle peut le rendre inutile.",
      ],
      table: {
        head: ["Protection", "Pourquoi elle fonctionne", "Dans le cas du cours"],
        rows: [
          [
            "Données sous licence",
            "Les autres ne les ont pas et ne peuvent pas simplement les recueillir",
            "Des exemples anonymisés fournis par des partenaires",
          ],
          [
            "Règles métier",
            "Elles demandent du savoir et du temps",
            "Une bibliothèque de cartes des erreurs par thème",
          ],
          [
            "Intégrations",
            "Difficile de partir quand tout est connecté",
            "Une connexion au carnet de notes électronique",
          ],
          [
            "Expérience de l’équipe",
            "Confiance et compréhension du client",
            "Un professeur dans l’équipe",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Construisez un pitch deck de 3 minutes",
      figure: {
        kind: "timeline",
        title: "Un pitch de 180 secondes",
        unit: "s",
        items: [
          { from: 0, to: 25, label: "Problème" },
          { from: 25, to: 50, label: "Solution et différence" },
          { from: 50, to: 75, label: "Marché et modèle" },
          { from: 75, to: 110, label: "Traction" },
          { from: 110, to: 135, label: "Concurrents et équipe" },
          { from: 135, to: 165, label: "Plan" },
          { from: 165, to: 180, label: "La demande" },
        ],
      },
      p: [
        "Pourquoi : une soutenance prouve que vous comprenez le projet. Un pitch explique pourquoi il vaut la peine d’y investir. Presque tout figure déjà dans vos documents.",
      ],
      table: {
        head: ["Diapositive", "La question de l’auditeur", "Ce qu’il faut reprendre du cours"],
        rows: [
          ["Problème", "Qui perd combien ?", "Le Passeport du problème"],
          ["Solution", "Que faites-vous ?", "Le prototype, la démo"],
          ["Différence", "Pourquoi pas les analogues ?", "La déclaration de nouveauté"],
          ["Marché", "Quelle est sa taille ?", "TAM/SAM/SOM"],
          ["Modèle", "Comment gagnez-vous de l’argent ?", "Canvas, économie unitaire"],
          ["Traction", "Y a-t-il une vraie demande ?", "L’échelle des preuves, le pilote"],
          ["Concurrents", "À quoi vous compare-t-on ?", "La matrice des analogues"],
          ["Équipe", "Pourquoi vous ?", "Rôles et expérience"],
          ["Plan", "Et ensuite ?", "Le plan sur 90 jours"],
          ["La demande", "De combien avez-vous besoin, et pour quoi ?", "Le budget"],
        ],
      },
      rule: "Tenez en 3 minutes. Si vous ne pouvez pas expliquer le projet dans ce temps, vous n’avez pas encore décidé ce qui compte le plus.",
    },
    {
      h: "Étape 4. Mettez-vous d’accord dans l’équipe et trouvez du soutien",
      figure: {
        kind: "outcomes",
        title: "Ce que vous payez pour un soutien",
        items: [
          {
            title: "Subvention",
            text: "De l’argent sans céder de parts, mais un reporting strict",
            tone: "go",
          },
          {
            title: "Accélérateur, incubateur",
            text: "Des mentors et des clients, parfois des parts",
            tone: "change",
          },
          {
            title: "Investisseur",
            text: "De l’argent et des contacts contre des parts et de l’influence",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : les disputes sur les parts détruisent plus d’équipes que les concurrents. Mettez-vous d’accord par écrit avant l’arrivée du premier argent : parts, rôles et ce qui se passe si quelqu’un part.",
        "Le vesting signifie qu’un fondateur reçoit sa part progressivement, souvent sur 4 ans avec une première année sans aucune part acquise. Il protège le projet contre le départ d’un associé avec une grosse part.",
      ],
      table: {
        head: ["Soutien", "Ce qu’il apporte", "Ce qu’il demande", "Où chercher au Kazakhstan"],
        rows: [
          [
            "Incubateur",
            "Des mentors à un stade précoce",
            "Du temps, parfois des parts",
            "Les incubateurs universitaires",
          ],
          [
            "Accélérateur",
            "Un programme intensif, l’accès à des clients",
            "Souvent des parts",
            "Les programmes d’Astana Hub",
          ],
          [
            "Technoparc",
            "Infrastructure, statut, avantages fiscaux",
            "Répondre aux critères, rendre des comptes",
            "Astana Hub",
          ],
          [
            "Subvention",
            "De l’argent sans céder de parts",
            "Des exigences strictes, un reporting",
            "QazInnovations, le Fonds de la science (leçon 18)",
          ],
          [
            "Investisseur",
            "De l’argent et des contacts",
            "Des parts et de l’influence",
            "Business angels, fonds de capital-risque",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Présentez en 3 minutes et recueillez des retours",
      figure: {
        kind: "chain",
        title: "La répétition du pitch",
        start: "Premier passage",
        end: "Le pitch est prêt",
        items: [
          "Un chronomètre de 3 minutes",
          "Les questions des auditeurs",
          "Le point faible est retravaillé",
          "Deuxième passage",
        ],
      },
      p: [
        "Pourquoi : un pitch ne se teste qu’à voix haute. Au premier passage, presque tout le monde dépasse le temps et oublie la demande.",
      ],
      list: [
        "Lancez un chronomètre et ne dépassez pas 3 minutes.",
        "Demandez aux auditeurs de noter ce qu’ils ont retenu. S’ils n’ont pas retenu l’essentiel, déplacez l’accent.",
        "Notez toutes les questions : chacune est une candidate pour une diapositive ou une réponse de réserve.",
        "Passez le pitch au prompt « investisseur sceptique » et travaillez les 3 questions les plus gênantes.",
      ],
      rule: "La dernière diapositive est la demande : de combien vous avez besoin, et pour quoi. Sans elle, le pitch ne débouche sur rien.",
    },
  ],
  terms: [
    ["Unité", "L’unité sur laquelle on calcule l’économie : un client ou une tâche"],
    ["ARPU", "Le revenu moyen par client sur une période"],
    ["COGS", "Les coûts directs par unité"],
    ["Marge brute", "La part du chiffre d’affaires qui reste après les coûts directs"],
    [
      "CAC / LTV",
      "Coût d’acquisition d’un client / valeur d’un client sur sa durée de vie",
    ],
    ["Traction", "Des signes de demande confirmés"],
    ["LOI", "Lettre d’intention (letter of intent)"],
    ["Moat", "La protection contre la copie (fossé défensif)"],
    ["Vesting", "L’acquisition progressive d’une part"],
  ],
  templates: [
    {
      name: "Tableau d’économie unitaire",
      body: "Prix par mois : [ARPU]\nTâches par client et par mois : [N]\nCoût d’une tâche : [montant, source du prix et date]\nAutres coûts directs : [montant]\nCOGS : [montant]\nMarge : (ARPU − COGS) / ARPU = [%]\nCAC : [montant et de quoi il se compose]\nDurée de vie d’un client : [mois, d’où vient l’estimation]\nLTV : ARPU × marge × durée de vie = [montant]\nLTV / CAC : [nombre]\nMarge pour le client le plus actif : [%]",
    },
    {
      name: "Échelle de la demande",
      body: "Entretiens → liste d’attente → LOI → pilote → prépaiement et achat répété",
    },
    {
      name: "Lettre d’intention (LOI)",
      body: "[Nom de l’organisation] souhaite utiliser [produit] pour [tâche]. Nous sommes prêts à mener un pilote à partir du [date] aux conditions suivantes : [conditions]. Prix indicatif : [montant]. Cette lettre n’est pas un contrat et ne crée aucune obligation de paiement.\n[Fonction, signature, date]",
    },
    {
      name: "Pitch deck (10 à 12 diapositives)",
      body: "Problème, solution, différence, marché, modèle, traction, concurrents, équipe, plan, la demande",
    },
    {
      name: "Prompt : un investisseur sceptique",
      body: "Tu es un investisseur sceptique. Voici le pitch : [points clés] et l’économie unitaire : [tableau].\nRecalcule les chiffres. Pose 10 questions gênantes sur le marché, la marge, la demande et la protection contre la copie. Indique quelles affirmations ne sont pas étayées par des faits. Pose les questions une par une et attends ma réponse.",
    },
  ],
  practice: {
    title: "Économie et pitch",
    minutes: 60,
    steps: [
      "Étape 1. Calculez le COGS d’une tâche et d’un client par mois. (10 min)",
      "Étape 2. Fixez un prix, calculez la marge, estimez le CAC et la LTV. Vérifiez votre client le plus actif. (15 min)",
      "Étape 3. Indiquez sur quel échelon de l’échelle de la demande vous êtes maintenant et planifiez le suivant. (5 min)",
      "Étape 4. Construisez un pitch deck de 10 à 12 diapositives. (20 min)",
      "Étape 5. Présentez en 3 minutes et recueillez des retours. (10 min)",
    ],
    deliverable:
      "Un tableau d’économie unitaire + un pitch deck + un plan pour l’échelon de demande suivant.",
  },
  homework: [
    "Étape 3. Obtenez au moins 1 LOI ou une inscription sur la liste d’attente. C’est votre preuve de demande.",
    "Étape 4. Mettez par écrit vos accords dans l’équipe : parts, rôles, ce qui se passe si un associé part.",
  ],
  checklist: [
    "Le coût d’une requête a la source du prix et la date.",
    "La marge, le CAC et la LTV sont calculés, et les hypothèses sont indiquées.",
    "La marge pour le client le plus actif a été vérifiée.",
    "L’échelon de demande actuel est indiqué, avec une confirmation et une étape suivante.",
    "Le pitch deck compte 10 à 12 diapositives, et l’exposé tient en 3 minutes.",
    "La demande dit de combien vous avez besoin, et pour quoi.",
  ],
  mistakes: [
    "Ne calculer que pour le client moyen. Le plus actif peut être déficitaire.",
    "Appeler des entretiens et des éloges une preuve de demande.",
    "Considérer « le meilleur prompt » comme une protection contre les concurrents.",
    "Ne pas compter le coût d’acquisition d’un client.",
    "Repousser les accords sur les parts jusqu’à l’arrivée de l’argent.",
  ],
  quiz: [
    {
      q: "Le chiffre d’affaires est de 10 $ et le COGS de 2 $. Quelle est la marge brute ?",
      options: ["20 %", "8 %", "80 %"],
      correct: 2,
      why: "(10 − 2) / 10 = 80 %.",
    },
    {
      q: "L’ARPU est de 25 000 ₸, la marge de 80 %, la durée de vie de 10 mois. Quelle est la LTV ?",
      options: ["200 000 ₸", "250 000 ₸", "20 000 ₸"],
      correct: 0,
      why: "25 000 × 0,8 × 10 = 200 000 ₸.",
    },
    {
      q: "Un abonnement a une marge moyenne de 88 %, mais un client fait 10 fois plus de requêtes. Que faites-vous ?",
      options: [
        "Rien : seule la moyenne compte",
        "Introduire des limites et suivre les coûts par client",
        "Déconnecter ce client immédiatement",
      ],
      correct: 1,
      why: "Chaque requête coûte de l’argent : un client actif peut donc manger toute la marge.",
    },
    {
      q: "Quelle preuve de demande est la plus forte ?",
      options: [
        "10 avis enthousiastes en entretien",
        "30 inscriptions sur la liste d’attente",
        "Un client a payé et renouvelé son abonnement",
      ],
      correct: 2,
      why: "Ce qui compte, c’est ce que les gens ont fait et payé.",
    },
    {
      q: "Laquelle de ces options est une vraie protection contre les concurrents ?",
      options: [
        "Une bibliothèque de règles et des données sous licence difficiles à recueillir",
        "Le meilleur prompt du marché",
        "Le modèle le plus récent d’un grand fournisseur",
      ],
      correct: 0,
      why: "Un prompt se reproduit facilement, et le modèle est accessible à tous. Les données et le savoir métier sont difficiles à copier.",
    },
    {
      q: "À quoi sert le vesting ?",
      options: [
        "À réduire les impôts",
        "À ce qu’un associé qui part au bout d’un mois n’emporte pas une grosse part",
        "À obtenir un investissement plus vite",
      ],
      correct: 1,
      why: "La part s’acquiert progressivement : elle protège donc le projet et les fondateurs qui restent.",
    },
  ],
};
