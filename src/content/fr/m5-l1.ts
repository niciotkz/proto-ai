import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m5-l1",
  num: 16,
  title: "Client, marché, modèle économique",
  hours: 2,
  goal: "Comprendre qui paie, combien ils sont et pour quoi.",
  outcome: "Un Lean Canvas et une estimation ascendante TAM/SAM/SOM.",
  theory: [
    {
      h: "Pourquoi cette leçon : un bon produit ne se vend pas tout seul",
      figure: {
        kind: "stages",
        title: "Où vous en êtes sur le chemin du projet",
        here: "Vous êtes ici",
        current: 2,
        items: [
          { title: "Prototype", text: "M2 : il fonctionne" },
          { title: "Expérimentation", text: "M3 : il aide les gens" },
          { title: "Marché", text: "M5 : qui paiera, et combien" },
          { title: "Lancement", text: "M5 : économie, droits, plan" },
        ],
      },
      p: [
        "L’expérimentation a prouvé que le prototype aide les professeurs. Mais celui qui paie n’est souvent pas celui qui utilise, et il ne paie que si le bénéfice dépasse le prix et les tracas. Cette leçon explique comment trouver cette personne, compter combien il y en a et tenir un modèle économique sur une page.",
        "Une conclusion honnête « le marché est petit » est aussi un résultat : elle indique quel argent chercher, et s’il faut le chercher.",
      ],
      table: {
        head: ["Type", "Objectif", "Comment il grandit", "Dans le cas du cours"],
        rows: [
          [
            "Projet de cours",
            "Vérifier l’hypothèse et soutenir le travail",
            "N’a pas besoin de grandir",
            "Un prototype pour le cours",
          ],
          [
            "Petite entreprise",
            "Un revenu stable avec un modèle connu",
            "Au rythme du nombre de personnes",
            "Configurer l’agent pour des écoles privées",
          ],
          [
            "Start-up",
            "Trouver un modèle qui peut passer à l’échelle",
            "Le revenu croît plus vite que les coûts",
            "Un abonnement pour les écoles",
          ],
        ],
      },
      rule: "Un projet de cours peut très bien ne jamais devenir une start-up. C’est normal : vérifiez d’abord si quelqu’un paiera.",
      example:
        "CB Insights a analysé 111 start-up qui ont échoué : 35 % ont cité comme raison le fait que le marché n’avait pas besoin de leur produit (2021). C’est la deuxième raison la plus fréquente après le manque d’argent. Cela se vérifie sur le papier et dans des conversations, bien avant de dépenser de l’argent.",
    },
    {
      h: "Ce que sont un acheteur, un segment, TAM/SAM/SOM et un Lean Canvas",
      figure: {
        kind: "formula",
        title: "De quoi se compose un modèle économique",
        parts: [
          { label: "Acheteur", value: "Qui décide et paie" },
          { label: "Segment", value: "Par qui commencer" },
          { label: "Valeur", value: "Le bénéfice en argent" },
          { label: "Marché", value: "Clients × prix × fréquence" },
          { label: "Canvas", value: "Tout sur une page" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : qui paiera, combien il y a de tels clients et pourquoi il est avantageux pour eux de payer.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Start-up",
            "Une organisation temporaire à la recherche d’un modèle qui passe à l’échelle (Steve Blank)",
            "Pour la distinguer d’une petite entreprise",
          ],
          ["Acheteur", "Celui qui prend la décision et paie", "L’utilisateur ne paie souvent pas"],
          [
            "Premier segment",
            "Le groupe de clients par lequel vous commencez",
            "On ne peut pas vendre à tout le monde à la fois",
          ],
          [
            "Proposition de valeur",
            "Le bénéfice pour le client, en chiffres",
            "Relie le prix au bénéfice",
          ],
          [
            "TAM / SAM / SOM",
            "Le marché total / le marché adressable / le marché atteignable",
            "Pour comprendre la taille de l’opportunité",
          ],
          [
            "Lean Canvas",
            "Un modèle économique sur une page",
            "Pour voir toutes les hypothèses d’un coup",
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
          { title: "Rôles", result: "Utilisateur, acheteur, prescripteur", tag: "10 min" },
          { title: "Premier segment", result: "Douleur, budget, accès", tag: "5 min" },
          { title: "Lean Canvas", result: "9 blocs avec des marques", tag: "20 min" },
          { title: "Marché", result: "TAM/SAM/SOM avec sources", tag: "15 min" },
          { title: "Entretiens", result: "Questions pour l’acheteur", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous assemblez un modèle économique et préparez une conversation avec l’acheteur. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Distinguez l’utilisateur, l’acheteur et le prescripteur",
            "10 minutes",
            "Une carte des rôles",
          ],
          ["2", "Choisissez le premier segment", "5 minutes", "Un segment justifié"],
          [
            "3",
            "Formulez la valeur et remplissez le Lean Canvas",
            "20 minutes",
            "Un canvas avec des marques",
          ],
          [
            "4",
            "Estimez le marché de façon ascendante",
            "15 minutes",
            "TAM/SAM/SOM avec sources",
          ],
          ["5", "Préparez des questions pour l’acheteur", "10 minutes", "Un guide d’entretien"],
        ],
      },
      rule: "Chaque chiffre du modèle est une hypothèse tant que des entretiens, des statistiques ou un paiement ne l’ont pas confirmé.",
    },
    {
      h: "Étape 1. Distinguez l’utilisateur de l’acheteur",
      figure: {
        kind: "cards",
        title: "Trois rôles autour du produit dans le cas",
        items: [
          {
            title: "Utilisateur",
            text: "Fait-il gagner du temps, est-il pratique",
            note: "Un professeur de mathématiques",
          },
          { title: "Acheteur", text: "Sera-t-il rentable", note: "Le directeur de l’école" },
          {
            title: "Prescripteur",
            text: "Y a-t-il des risques",
            note: "Le directeur adjoint",
          },
        ],
      },
      p: [
        "Pourquoi : c’est le médecin qui utilise, la clinique qui paie. C’est l’étudiant qui utilise, l’université qui paie. Ce sont des personnes différentes avec des questions différentes : interrogez donc les deux.",
      ],
      table: {
        head: ["Rôle", "Ce qui compte", "Quoi demander", "Dans le cas du cours"],
        rows: [
          [
            "Utilisateur",
            "Fait-il gagner du temps, est-il pratique",
            "« Comment avez-vous fait la dernière fois ? »",
            "Un professeur de mathématiques",
          ],
          [
            "Acheteur",
            "Sera-t-il rentable",
            "« Comment avez-vous acheté un outil semblable ? Qui a décidé, et sur quel budget ? »",
            "Le directeur de l’école",
          ],
          [
            "Prescripteur",
            "Y a-t-il des risques",
            "« Que vérifiez-vous avant de connecter un nouveau service ? »",
            "Le directeur adjoint",
          ],
        ],
      },
      rule: "Ne demandez pas « Combien paieriez-vous ? ». Demandez combien ils paient déjà pour quelque chose de semblable et comment la décision a été prise.",
    },
    {
      h: "Étape 2. Choisissez le premier segment",
      figure: {
        kind: "matrix",
        title: "Le premier segment dans le cas",
        head: ["Segment", "Douleur aiguë", "A un budget", "Facile à atteindre"],
        rows: [
          { name: "Réseaux d’écoles et de lycées", cells: ["+", "+", "−"] },
          { name: "Écoles et centres privés avec 1 à 3 professeurs", cells: ["+", "+", "+"] },
          { name: "Répétiteurs privés", cells: ["±", "−", "+"] },
        ],
        legend: "+ oui · ± en partie · − non. On commence là où les trois sont un oui.",
      },
      p: [
        "Pourquoi : on ne peut pas commencer avec tout le monde à la fois. Choisissez le premier segment selon trois signes : la douleur est aiguë, il y a un budget, et l’on peut atteindre ces personnes.",
      ],
      table: {
        head: ["Segment", "Douleur", "Budget", "Accès", "Conclusion"],
        rows: [
          [
            "Réseaux d’écoles et de lycées",
            "Forte",
            "Important",
            "Difficile : achats longs, services informatiques propres",
            "Plus tard",
          ],
          [
            "Écoles privées et centres de formation avec 1 à 3 professeurs de mathématiques",
            "Forte",
            "Oui",
            "Facile : par des professeurs que vous connaissez",
            "Commencer ici",
          ],
          ["Répétiteurs privés", "Moyenne", "Faible", "Facile", "Possible plus tard"],
        ],
      },
    },
    {
      h: "Étape 3. Exprimez la valeur en argent",
      figure: {
        kind: "equation",
        title: "Le bénéfice pour une école privée par mois",
        items: [
          { value: "15 min", label: "gagnées par lot" },
          { value: "52", label: "lots par mois" },
          { value: "5 000 ₸", label: "l’heure de travail d’un professeur" },
          { value: "65 000 ₸", label: "de bénéfice par mois" },
        ],
        ops: ["×", "×", "="],
      },
      p: [
        "Pourquoi : la valeur s’exprime comme un bénéfice pour le client, pas comme des fonctionnalités. Le prix doit être nettement inférieur à ce bénéfice, sinon il n’y a aucune raison d’acheter.",
      ],
      example:
        "Pour les écoles privées où un professeur corrige les solutions à la main, l’agent réduit la correction d’un lot de 43 à 28 minutes et, contrairement aux chats IA généralistes, n’envoie pas les noms des élèves à l’extérieur. Bénéfice : 15 minutes × 52 lots par mois = 13 heures ; 13 × 5 000 ₸ = 65 000 ₸ par mois. Un prix de 25 000 ₸ laisse le client gagnant.",
      rule: "La formule de la proposition de valeur : pour [segment] qui a [problème], [produit] apporte [bénéfice en chiffres], contrairement à [alternative].",
    },
    {
      h: "Étape 3. Décidez comment faire payer",
      figure: {
        kind: "matrix",
        title: "Modèles de paiement pour un produit d’IA",
        head: ["Modèle", "Revenu prévisible", "Protège la marge", "Ventes rapides"],
        rows: [
          { name: "Abonnement", cells: ["+", "±", "+"] },
          { name: "Paiement à l’usage", cells: ["−", "+", "+"] },
          { name: "Licence pour une organisation", cells: ["+", "±", "−"] },
          { name: "Mise en place", cells: ["±", "+", "−"] },
          { name: "Freemium", cells: ["−", "−", "+"] },
        ],
        legend: "+ oui · ± selon les limites et le contrat · − non.",
      },
      p: [
        "Pourquoi : dans un logiciel ordinaire, un nouveau client ne coûte presque rien, mais dans un produit d’IA, chaque requête au modèle coûte de l’argent. Le modèle de paiement décide qui paie ces requêtes.",
      ],
      table: {
        head: ["Modèle", "Comment on paie", "Quand il convient", "Risque pour un produit d’IA"],
        rows: [
          [
            "Abonnement",
            "Un montant fixe chaque mois",
            "La tâche est régulière",
            "Un client actif mange la marge : il faut des limites",
          ],
          [
            "Paiement à l’usage",
            "Par lot de copies ou par requête",
            "La tâche est irrégulière",
            "Le revenu est difficile à prévoir",
          ],
          [
            "Licence pour une organisation",
            "L’organisation paie pour tout le monde",
            "L’acheteur est une université ou une entreprise",
            "Cycles de vente longs",
          ],
          [
            "Mise en place",
            "Un paiement unique pour la configuration, plus l’assistance",
            "Chaque client est particulier",
            "Passe mal à l’échelle",
          ],
          [
            "Freemium",
            "L’essentiel gratuit, le reste payant",
            "Un très grand nombre d’utilisateurs",
            "Chaque requête gratuite au modèle coûte de l’argent",
          ],
        ],
      },
    },
    {
      h: "Étape 3. Remplissez le Lean Canvas et marquez ce qui est confirmé",
      figure: {
        kind: "matrix",
        title: "Le Lean Canvas du cas : ce que confirment les données",
        head: ["Bloc", "Confirmé"],
        rows: [
          { name: "Problème", cells: ["+"] },
          { name: "Segments", cells: ["±"] },
          { name: "Proposition de valeur", cells: ["+"] },
          { name: "Solution", cells: ["+"] },
          { name: "Canaux", cells: ["?"] },
          { name: "Revenus", cells: ["?"] },
          { name: "Coûts", cells: ["±"] },
          { name: "Indicateurs clés", cells: ["±"] },
          { name: "Avantage déloyal", cells: ["?"] },
        ],
        legend:
          "+ données du M1 et du M3 · ± en partie · ? encore une hypothèse. Les questions marquées « ? » vont dans les entretiens avec les acheteurs.",
      },
      p: [
        "Pourquoi : c’est un modèle économique sur une page. C’est un ensemble d’hypothèses : marquez donc ce que les données du M1 et du M3 ont confirmé et ce qu’elles n’ont pas encore confirmé.",
      ],
      table: {
        head: ["Bloc", "Question", "Dans le cas du cours"],
        rows: [
          [
            "Problème",
            "Quels sont les 3 problèmes principaux ?",
            "Le temps passé à corriger, les oublis, les copies qu’on ne peut pas coller dans un chat",
          ],
          [
            "Segments",
            "Qui sont les premiers clients ?",
            "Écoles privées et centres de formation avec 1 à 3 professeurs de mathématiques",
          ],
          [
            "Proposition de valeur",
            "Pourquoi vous ?",
            "Une correction selon la carte des erreurs, sans envoyer les noms des élèves à l’extérieur",
          ],
          [
            "Solution",
            "Quelles sont les 3 fonctions principales ?",
            "Anonymisation, correction, un tableau avec citations et étape suivante",
          ],
          [
            "Canaux",
            "Comment atteindre les clients ?",
            "Professeurs que vous connaissez, chats de professeurs par matière, conférences",
          ],
          [
            "Revenus",
            "Comment et combien paient-ils ?",
            "Un abonnement de 25 000 ₸ par mois",
          ],
          [
            "Coûts",
            "Où va l’argent ?",
            "Requêtes au modèle, hébergement, acquisition de clients",
          ],
          [
            "Indicateurs clés",
            "Comment savoir que vous progressez ?",
            "Écoles actives, lots par semaine",
          ],
          [
            "Avantage déloyal",
            "Qu’est-ce qui est difficile à copier ?",
            "Une bibliothèque de cartes des erreurs par thème, la confiance des professeurs",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Estimez le marché de façon ascendante",
      figure: {
        kind: "funnel",
        title: "Le marché du cas dans les écoles (chacune × 25 000 ₸ × 12)",
        items: [
          { value: 8000, label: "TAM : toutes les écoles — 2,4 Md ₸" },
          { value: 1500, label: "SAM : écoles privées d’Almaty et d’Astana — 450 M ₸" },
          { value: 75, label: "SOM : en 1 à 3 ans — 22,5 M ₸" },
        ],
      },
      p: [
        "Pourquoi : calculez ainsi : nombre de clients × prix × fréquence. Une phrase comme « 1 % d’un marché de 10 milliards de dollars » ne prouve rien : on obtient ainsi n’importe quel chiffre.",
      ],
      table: {
        head: ["Niveau", "Ce que c’est", "Calcul dans le cas", "Total par an"],
        rows: [
          ["TAM", "Le marché total", "8 000 écoles × 25 000 ₸ × 12 mois", "2,4 Md ₸"],
          [
            "SAM",
            "Le segment que vous pouvez servir",
            "1 500 écoles privées et centres de formation d’Almaty et d’Astana × 25 000 ₸ × 12",
            "450 M ₸",
          ],
          [
            "SOM",
            "La part que vous pouvez réalistement gagner en 1 à 3 ans",
            "75 écoles (5 % du SAM) × 25 000 ₸ × 12",
            "22,5 M ₸",
          ],
        ],
      },
      rule: "Chaque chiffre a besoin d’une source : le Bureau national des statistiques, une association professionnelle, vos entretiens. Signalez les estimations.",
      example:
        "22,5 M ₸ par an, c’est une petite entreprise, pas une société pour un fonds de capital-risque. Cette conclusion est utile : elle indique quel argent chercher, et s’il faut le chercher.",
    },
    {
      h: "Étape 5. Préparez l’entretien avec l’acheteur",
      figure: {
        kind: "contrast",
        title: "Les questions pour l’acheteur",
        bad: "Mauvaise question",
        good: "Bonne question",
        rows: [
          [
            "Combien paieriez-vous ?",
            "Combien payez-vous aujourd’hui pour quelque chose de semblable ?",
          ],
          ["Un abonnement vous intéresserait-il ?", "Quel outil avez-vous acheté en dernier ?"],
          ["L’utiliserez-vous ?", "Qui a décidé, et qui aurait pu bloquer ?"],
        ],
      },
      p: [
        "Pourquoi : un acheteur promettra poliment n’importe quoi. Les achats passés et les budgets disent la vérité. C’est la même règle du Mom Test qu’au M1, mais pour celui qui paie.",
      ],
      list: [
        "Comment résolvez-vous ce problème aujourd’hui, et combien cela coûte-t-il ?",
        "Quel outil semblable avez-vous acheté en dernier ?",
        "Qui a pris la décision, et qui aurait pu la bloquer ?",
        "Sur quel budget avez-vous payé, et combien de temps l’achat a-t-il pris ?",
        "Qu’avez-vous vérifié avant de le connecter ?",
      ],
      rule: "Le but des premiers entretiens n’est pas de vendre, mais de comprendre comment on achète ici. Une vente sans cette compréhension échouera au moment de l’achat.",
    },
  ],
  terms: [
    [
      "Start-up",
      "Une organisation temporaire à la recherche d’un modèle économique reproductible et qui passe à l’échelle",
    ],
    [
      "Acheteur",
      "La personne qui prend la décision et paie ; ce n’est pas forcément l’utilisateur",
    ],
    [
      "TAM / SAM / SOM",
      "Le marché total / le marché adressable / le marché atteignable",
    ],
    ["Estimation ascendante", "Nombre de clients × prix × fréquence, avec des sources"],
    ["Proposition de valeur", "Quel bénéfice le produit apporte, et à qui"],
    ["Lean Canvas", "Un modèle économique sur une page"],
    ["Freemium", "Une version de base gratuite, une version étendue payante"],
  ],
  templates: [
    {
      name: "Proposition de valeur",
      body: "Pour [segment] qui a [problème], [produit] apporte [bénéfice en chiffres], contrairement à [alternative].",
    },
    {
      name: "Estimation du marché",
      body: "TAM : [tous les clients] × [prix] × [fréquence] = [total]\nSAM : [clients accessibles] × [prix] × [fréquence] = [total]\nSOM : [part réaliste en 1 à 3 ans] × [prix] × [fréquence] = [total]\nSource de chaque chiffre : [lien ou entretien, date]",
    },
    {
      name: "Questions pour l’acheteur",
      body: "1. Comment résolvez-vous ce problème aujourd’hui, et combien cela coûte-t-il ?\n2. Quel outil semblable avez-vous acheté en dernier ?\n3. Qui a pris la décision, et qui aurait pu la bloquer ?\n4. Sur quel budget avez-vous payé ?\n5. Combien de temps l’achat a-t-il pris ?\n6. Qu’avez-vous vérifié avant de le connecter ?\n7. À qui d’autre devrais-je parler ?",
    },
    {
      name: "Prompt : critique du modèle économique",
      body: "Voici un Lean Canvas : [canvas]. Voici les données des entretiens : [données anonymisées].\nMarque les blocs que les données ne confirment pas. Trouve où l’utilisateur et l’acheteur sont confondus, où le prix n’est pas relié au bénéfice et quels chiffres doivent être vérifiés. N’invente pas de données. Ne fais pas d’éloges ; énumère uniquement les problèmes.",
    },
  ],
  practice: {
    title: "Canvas et marché",
    minutes: 60,
    steps: [
      "Étape 1. Distinguez l’utilisateur, l’acheteur et le prescripteur. Notez ce qui compte pour chacun. (10 min)",
      "Étape 2. Choisissez le premier segment selon trois signes : douleur, budget, accès. (5 min)",
      "Étape 3. Remplissez le Lean Canvas en vous appuyant sur les données du M1 et du M3. Marquez ce qui est confirmé. (20 min)",
      "Étape 4. Estimez TAM, SAM et SOM de façon ascendante, avec les sources des chiffres. (15 min)",
      "Étape 5. Préparez des questions pour l’acheteur sur le budget et le processus d’achat. (10 min)",
    ],
    deliverable:
      "Lean Canvas + une estimation du marché avec sources + des questions pour l’acheteur.",
  },
  homework: [
    "Étape 5. Menez 3 entretiens avec des acheteurs sur le budget et le processus d’achat.",
    "Étape 3. Mettez à jour le Canvas : marquez ce qui a été confirmé et ce qui ne l’a pas été, et recalculez le marché.",
  ],
  checklist: [
    "L’utilisateur et l’acheteur sont nommés séparément.",
    "Un seul premier segment est choisi, et on comprend pourquoi.",
    "Le prix est relié au bénéfice en chiffres.",
    "Le marché est estimé de façon ascendante, et chaque chiffre a une source.",
    "Le Canvas indique ce que confirment les données.",
    "3 entretiens avec des acheteurs ont été menés.",
  ],
  mistakes: [
    "Estimer le marché comme « 1 % d’un grand chiffre ». Ce n’est pas un calcul, c’est un espoir.",
    "N’interroger que les utilisateurs. Celui qui paie est souvent quelqu’un d’autre.",
    "Commencer avec tous les segments à la fois.",
    "Fixer un prix sans lien avec le bénéfice du client.",
    "Donner un accès gratuit sans calculer combien coûte chaque requête au modèle.",
  ],
  quiz: [
    {
      q: "Quelle est la bonne façon d’estimer un marché ?",
      options: [
        "1 % du marché mondial de l’IA",
        "Reprendre un chiffre d’un communiqué de presse",
        "Clients × prix × fréquence",
      ],
      correct: 2,
      why: "Une estimation ascendante est vérifiable, et elle est honnête.",
    },
    {
      q: "60 entreprises paient chacune 15 000 ₸ par mois. Quel est le revenu annuel ?",
      options: ["10,8 M ₸", "162 M ₸", "900 000 ₸"],
      correct: 0,
      why: "60 × 15 000 × 12 = 10 800 000 ₸. Vérifiez vos calculs : il est facile de se tromper d’un ordre de grandeur.",
    },
    {
      q: "Les étudiants utilisent le service, et l’université paie. Qui interrogez-vous ?",
      options: [
        "Seulement les étudiants",
        "Les étudiants et ceux qui décident à l’université",
        "Seulement le recteur",
      ],
      correct: 1,
      why: "L’utilisateur et l’acheteur jugent le produit différemment, et tous deux influent sur la vente.",
    },
    {
      q: "Quelle question pour un acheteur est la meilleure ?",
      options: [
        "Combien paieriez-vous pour un tel service ?",
        "Un tel abonnement vous intéresserait-il ?",
        "Comment avez-vous acheté un outil semblable la dernière fois ?",
      ],
      correct: 2,
      why: "Le comportement passé est plus fiable que les promesses. C’est la même règle du Mom Test qu’au M1.",
    },
    {
      q: "Le bénéfice pour le client est de 65 000 ₸ par mois. Quel prix est raisonnable ?",
      options: [
        "Nettement inférieur au bénéfice, par exemple 25 000 ₸",
        "Égal au bénéfice : 65 000 ₸",
        "Supérieur au bénéfice : cela donne plus de valeur au produit",
      ],
      correct: 0,
      why: "Payer doit être avantageux pour le client, compte tenu des tracas et du risque de changer d’outil.",
    },
    {
      q: "Qu’est-ce qui rend une offre gratuite dangereuse pour un produit d’IA ?",
      options: [
        "Rien : un logiciel se copie gratuitement",
        "Chaque requête gratuite au modèle coûte de l’argent",
        "La loi sur l’IA l’interdit",
      ],
      correct: 1,
      why: "Contrairement à un logiciel ordinaire, un produit d’IA a un coût pour chaque requête.",
    },
  ],
};
