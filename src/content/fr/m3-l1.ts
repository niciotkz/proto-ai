import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m3-l1",
  num: 13,
  title: "Concevoir l’expérimentation",
  hours: 2,
  goal: "Planifier une expérience honnête avant le premier essai.",
  outcome: "Un protocole d’expérimentation et un formulaire de consentement éclairé.",
  theory: [
    {
      h: "Pourquoi cette leçon : de bons tests ne prouvent pas encore l’utilité",
      figure: {
        kind: "stages",
        title: "Où vous en êtes sur le chemin du projet",
        here: "Vous êtes ici",
        current: 2,
        items: [
          { title: "Passeport du problème", text: "M1 : hypothèse et critère d’échec" },
          { title: "Tests", text: "Leçon 10 : le système fonctionne" },
          { title: "Expérimentation", text: "M3 : aide-t-il les gens" },
          { title: "Soutenance et article", text: "M4 : ce qui a été prouvé" },
        ],
      },
      p: [
        "À la leçon 10, vous avez vérifié que l’agent trouve les erreurs sur le jeu de référence. Mais ce sont des personnes qui ont besoin du travail, pas un jeu d’exemples. Un système peut tout trouver alors que les professeurs ne lui font pas confiance et revérifient chaque solution depuis le début. Il n’y a alors aucun bénéfice, même si les tests sont au vert.",
        "L’expérimentation répond à cette question avec 10 à 20 vrais participants. Cette leçon explique comment la planifier avant le premier essai pour qu’on puisse se fier au résultat, même s’il n’est pas celui que vous espériez.",
      ],
      table: {
        head: ["Ce que l’on compare", "Tests", "Expérimentation"],
        rows: [
          ["Question", "Le système fonctionne-t-il ?", "Est-il utile aux gens ?"],
          ["Qui participe", "Vous et l’agent de codage", "10 à 20 personnes du groupe cible"],
          [
            "Matériel",
            "Un jeu de référence avec un corrigé",
            "Des tâches réalistes dans des conditions proches du travail réel",
          ],
          [
            "Résultat dans le cas",
            "Recall de 90 % sur le jeu",
            "Les professeurs passent moins de temps sur un lot de copies",
          ],
        ],
      },
      rule: "De bons tests ne prouvent pas l’utilité. Seule une vérification auprès de personnes, planifiée à l’avance, la prouve.",
      example:
        "En 1924–1932, des chercheurs de l’usine Hawthorne, aux États-Unis, ont étudié l’effet de l’éclairage sur le travail. La productivité augmentait après presque chaque changement, même quand on baissait la lumière : les ouvriers savaient qu’on les observait. Depuis, l’« effet Hawthorne » rappelle que sans un plan rigoureux, on ne mesure pas le prototype mais le simple fait de l’expérience.",
    },
    {
      h: "Ce que sont une expérimentation, un protocole et un essai à blanc",
      figure: {
        kind: "formula",
        title: "De quoi se compose un protocole",
        parts: [
          { label: "Hypothèse", value: "43 → 26 minutes" },
          { label: "Plan", value: "Avant / après, ordre contrebalancé" },
          { label: "Participants", value: "12 professeurs" },
          { label: "Tâches", value: "2 lots équivalents" },
          { label: "Consentement", value: "5 points" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : comment organiser une expérience pour que le résultat dépende du prototype, et non du hasard ou de vos espoirs.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Expérimentation",
            "Vérifier l’utilité auprès de vraies personnes",
            "La réponse à la question principale du cours",
          ],
          [
            "Plan d’expérimentation",
            "Comment la comparaison « sans » et « avec » est organisée",
            "Pour avoir un point de comparaison",
          ],
          [
            "Contrebalancement",
            "La moitié commence avec le prototype, l’autre moitié sans",
            "Neutralise l’effet d’apprentissage",
          ],
          [
            "Biais",
            "Tout ce qui, en dehors du prototype, modifie le résultat",
            "Savoir contre quoi se protéger",
          ],
          [
            "Règles d’exclusion",
            "Quand les données d’un participant ne comptent pas",
            "On ne peut pas écarter après coup un participant gênant",
          ],
          [
            "Consentement éclairé",
            "La personne comprend à quoi elle consent",
            "L’éthique et la loi sur les données personnelles",
          ],
          [
            "Essai à blanc",
            "Un essai avec 1 personne",
            "Trouver les failles du protocole avant l’arrivée des participants",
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
          { title: "Hypothèse et plan", result: "Un plan justifié", tag: "10 min" },
          { title: "Participants", result: "Des critères et une liste", tag: "10 min" },
          { title: "Tâches et mesures", result: "Des lots et un tableau", tag: "25 min" },
          { title: "Consentement", result: "Un formulaire en 5 points", tag: "5 min" },
          { title: "Essai à blanc et gel", result: "Un protocole daté", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous rédigez le protocole et le testez sur une personne. L’expérimentation elle-même a lieu après la leçon, avant la leçon 14. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Reprenez l’hypothèse du M1 et choisissez un plan",
            "10 minutes",
            "Un plan justifié",
          ],
          [
            "2",
            "Décidez qui inviter et combien de personnes",
            "10 minutes",
            "Des critères de sélection et une liste",
          ],
          [
            "3",
            "Préparez des tâches équivalentes et décidez quoi mesurer",
            "25 minutes",
            "Des lots, des consignes, un tableau",
          ],
          ["4", "Rédigez un formulaire de consentement", "5 minutes", "Un formulaire en 5 points"],
          ["5", "Faites un essai à blanc et figez le protocole", "10 minutes", "Un protocole daté"],
        ],
      },
      rule: "Le protocole s’écrit avant les données. Tout ce qui est décidé après le premier participant revient déjà à ajuster le plan aux résultats.",
    },
    {
      h: "Étape 1. Reprenez l’hypothèse du M1 sans la modifier",
      figure: {
        kind: "formula",
        title: "Ce que l’on vérifie dans le cas",
        parts: [
          { label: "Aujourd’hui", value: "43 min par lot" },
          { label: "Objectif", value: "26 min avec l’assistant" },
          { label: "Garde-fou", value: "Oublis ≤ 13 %" },
          { label: "Échec", value: "Plus de 34 min" },
        ],
      },
      p: [
        "Pourquoi : l’expérimentation n’invente rien de nouveau. Elle vérifie ce que vous avez écrit dans le Passeport du problème : l’hypothèse, l’indicateur principal et les indicateurs garde-fous, le critère d’échec.",
        "On ne peut pas les modifier par commodité : c’est justement pour cela qu’ils ont été écrits à l’avance. Si l’hypothèse vous paraît maintenant mauvaise, c’est une conclusion pour le rapport, pas une raison de la réécrire avant la vérification.",
      ],
      table: {
        head: ["Ce que l’on reprend", "Dans le cas"],
        rows: [
          [
            "Hypothèse",
            "Avec l’assistant, un professeur corrige un lot de 10 copies en 26 minutes au lieu de 43",
          ],
          ["Indicateur principal", "Temps par lot, en minutes"],
          [
            "Indicateurs garde-fous",
            "Causes d’erreurs manquées : pas plus de 13 % ; 0 nom et 0 classe dans les requêtes",
          ],
          ["Critère d’échec", "Un temps de plus de 34 minutes, ou plus de 13 % d’oublis"],
        ],
      },
      rule: "Recopiez l’hypothèse et le critère d’échec mot pour mot. Toute retouche en fait une autre hypothèse.",
    },
    {
      h: "Étape 1. Choisissez le plan d’expérimentation",
      figure: {
        kind: "matrix",
        title: "Quel plan convient à 10–20 personnes",
        head: ["Plan", "Peu de personnes", "Conclusion sur la cause", "Conditions réelles"],
        rows: [
          { name: "Avant / après, ordre contrebalancé", cells: ["+", "±", "±"] },
          { name: "Deux groupes", cells: ["−", "+", "±"] },
          { name: "Comparaison côte à côte", cells: ["+", "±", "−"] },
          { name: "Expérimentation par observation", cells: ["+", "−", "+"] },
        ],
        legend: "+ convient, ± en partie, − ne convient pas",
      },
      p: [
        "Pourquoi : le plan décide à quoi vous comparez. Sans comparaison, « 28 minutes » ne veut rien dire : peut-être que les professeurs auraient mis ce temps de toute façon.",
      ],
      table: {
        head: ["Plan", "Comment ça marche", "Force", "Faiblesse"],
        rows: [
          [
            "Avant / après",
            "Les mêmes personnes travaillent sans le prototype et avec",
            "Chacun est comparé à lui-même ; 10 à 20 personnes suffisent",
            "Effet d’apprentissage : la deuxième fois est plus rapide, même sans le prototype",
          ],
          [
            "Deux groupes",
            "Un groupe témoin et un groupe expérimental, répartis au hasard",
            "La conclusion la plus convaincante sur la cause",
            "Il faut plus de monde : avec 10 à 20 personnes, chaque groupe est petit",
          ],
          [
            "Comparaison côte à côte",
            "Une tâche faite de deux façons, résultats comparés par un expert",
            "Rapide, pratique pour juger la qualité",
            "Montre mal ce qui se passera dans le travail quotidien",
          ],
          [
            "Expérimentation par observation",
            "Une utilisation réelle avec un journal des actions",
            "Conditions réelles ; le comportement est visible",
            "Pas de comparaison : la cause est difficile à prouver",
          ],
        ],
      },
      rule: "Pour 10 à 20 participants, un plan avant/après avec ordre contrebalancé convient en général : la moitié commence avec le prototype, l’autre moitié sans.",
      example:
        "Dans le cas, il y a 12 professeurs et 2 lots synthétiques de copies équivalents. Chaque professeur corrige un lot avec l’assistant et l’autre sans. Le lot et la façon de faire qui viennent en premier alternent.",
    },
    {
      h: "Étape 2. Recrutez des participants du groupe cible",
      figure: {
        kind: "funnel",
        title: "Invitez plus de personnes qu’il n’en faut",
        items: [
          { value: 15, label: "Invités" },
          { value: 13, label: "Ont accepté" },
          { value: 12, label: "Sont venus et ont terminé" },
        ],
      },
      p: [
        "Pourquoi : une conclusion ne vaut que pour les personnes sur lesquelles elle a été vérifiée. Si ce sont vos amis et des enthousiastes qui viennent, vous apprendrez que vos amis aiment le prototype.",
        "Il vous faut 10 à 20 personnes qui font elles-mêmes ce travail. Les critères de sélection s’écrivent avant les invitations, et les refus au fur et à mesure : ils iront dans la section des limites.",
      ],
      list: [
        "Notez les critères de sélection à l’avance : par exemple, au moins 1 an d’expérience dans l’enseignement des mathématiques.",
        "Invitez environ 20 % de personnes de plus qu’il n’en faut : certaines ne viendront pas.",
        "Ne prenez pas les personnes qui ont aidé à construire le prototype : elles connaissent déjà la réponse.",
        "Notez qui a refusé et pourquoi.",
      ],
      rule: "Plus les participants ressemblent aux futurs utilisateurs, plus la conclusion a de valeur. Cherchez-les là où travaille le groupe cible, pas dans le chat de votre groupe.",
      example:
        "Dans le cas, 15 professeurs de mathématiques de trois écoles ont été invités, 13 ont accepté, et 12 sont venus et ont terminé les deux tâches. Les refus sont notés : deux n’avaient pas le temps, un est tombé malade.",
    },
    {
      h: "Étape 2. Une expérimentation dans une école publique : avec qui se mettre d’accord",
      figure: {
        kind: "route",
        title: "L’ordre des accords dans une école",
        items: [
          { title: "Université", result: "Une lettre d’introduction", tag: "Encadrant" },
          {
            title: "Directeur de l’école",
            result: "Accord et dates",
            tag: "Le directeur adjoint pilote",
          },
          { title: "Professeurs", result: "Consentement volontaire", tag: "Chacun décide" },
          { title: "Parents", result: "Consentement écrit", tag: "Pour les élèves" },
          { title: "Élèves", result: "Une explication claire", tag: "Peuvent refuser" },
        ],
      },
      p: [
        "Pourquoi : on n’entre pas simplement dans une école publique avec un prototype. Le directeur répond de l’enseignement, les parents des enfants, et chaque professeur a un programme qu’on ne peut pas bousculer. Des accords pris à l’avance protègent à la fois l’école et votre résultat.",
        "Une courte expérimentation se convient en général avec le directeur sur la base d’une lettre de l’université. Le statut officiel d’établissement expérimental est nécessaire pour de longs programmes menés à titre expérimental, pas pour une ou deux séances. Renseignez-vous à l’avance sur la procédure auprès de votre université et du service local de l’éducation.",
      ],
      table: {
        head: ["Qui", "Ce qu’il faut", "Document"],
        rows: [
          [
            "Université",
            "Confirmer qu’il s’agit d’un projet d’études",
            "Une lettre d’introduction signée par l’encadrant",
          ],
          [
            "Directeur",
            "Donner son autorisation et choisir les classes et les créneaux sans perturber l’emploi du temps",
            "L’accord du directeur ou une mention dans le plan de l’école",
          ],
          [
            "Professeurs",
            "Accepter de participer et comprendre que c’est le prototype qui est évalué, pas eux",
            "Un formulaire de consentement pour les professeurs",
          ],
          [
            "Parents",
            "Autoriser l’enfant à participer et le traitement de ses données anonymisées",
            "Le consentement écrit du représentant légal",
          ],
          [
            "Élèves",
            "Comprendre ce qui se passe et savoir qu’ils peuvent refuser",
            "Une courte explication en classe",
          ],
        ],
      },
      rule: "Les données personnelles sont traitées avec le consentement de la personne ou de son représentant légal (loi du Kazakhstan « Sur les données personnelles et leur protection »). Pour un élève de moins de 18 ans, ce sont les parents qui consentent, et ce consentement peut être retiré à tout moment.",
      example:
        "Dans le cas, les participants sont des professeurs : une lettre de l’université, l’accord du directeur et le consentement de 12 professeurs ont donc suffi. Si l’agent donnait des exercices directement aux élèves, il faudrait aussi le consentement des parents de chaque classe.",
    },
    {
      h: "Étape 3. Rendez les tâches équivalentes et protégez le résultat des biais",
      figure: {
        kind: "contrast",
        title: "Ce qui fausse le résultat et comment s’en protéger",
        bad: "Biais",
        good: "Protection",
        rows: [
          ["La deuxième fois est plus rapide d’elle-même", "Contrebalancer l’ordre"],
          ["Un lot est plus difficile que l’autre", "Même longueur et même nombre d’erreurs"],
          ["Les gens aiment parce que c’est nouveau", "Mesurer le comportement, pas l’opinion"],
          ["Le chercheur souffle des indices", "Une seule consigne écrite"],
        ],
      },
      p: [
        "Pourquoi : un biais, c’est tout ce qui, en dehors du prototype, modifie le résultat. Il ne se voit pas dans les chiffres : on s’en protège donc à l’avance, dans le protocole.",
      ],
      table: {
        head: ["Biais", "Ce qui se passe", "Comment s’en protéger"],
        rows: [
          [
            "Effet d’apprentissage",
            "La deuxième fois est plus rapide indépendamment du prototype",
            "Contrebalancer l’ordre, utiliser des tâches équivalentes",
          ],
          [
            "Effet de nouveauté",
            "Les gens aiment parce que c’est nouveau",
            "Mesurer le comportement, pas seulement l’opinion ; voir si les gens reviennent",
          ],
          [
            "Effet d’observation",
            "Observés, les gens font plus d’efforts",
            "Les mêmes conditions dans les deux variantes",
          ],
          [
            "Biais de sélection",
            "Des connaissances et des enthousiastes sont venus",
            "Écrire les critères de sélection à l’avance et noter les refus",
          ],
          [
            "Influence du chercheur",
            "Indices, coups de pouce, sympathie pour le prototype",
            "Une seule consigne écrite ; aucune aide pendant la tâche",
          ],
          [
            "Tâches inégales",
            "Un lot est plus difficile que l’autre",
            "Même longueur et même nombre d’erreurs, contrebalancement",
          ],
        ],
      },
      example:
        "Dans le cas, chaque lot contient 10 solutions synthétiques avec 5 erreurs de raisonnement placées, des mêmes types : transfert d’un terme, signe, racines, fractions, ordre des opérations. Il y a une seule consigne écrite ; pendant la tâche, le chercheur se tait.",
    },
    {
      h: "Étape 3. Si les participants sont des élèves : choisissez et appariez les classes",
      figure: {
        kind: "cards",
        title: "Comment choisir une paire de classes",
        items: [
          {
            title: "Un même niveau",
            text: "7A et 7B, le même programme",
            note: "Les thèmes et les heures coïncident",
          },
          {
            title: "Un même professeur",
            text: "Ou des professeurs d’expérience comparable",
            note: "Sinon, vous comparez les professeurs",
          },
          {
            title: "Test initial",
            text: "Un court test avant le début",
            note: "Les classes doivent être proches",
          },
          {
            title: "N’exclure personne",
            text: "La classe témoin reçoit le prototype ensuite",
            note: "C’est éthique",
          },
        ],
      },
      p: [
        "Pourquoi : si ce sont des élèves qui utilisent le prototype, vous ne comparez plus une personne à elle-même mais des classes entre elles. Dans une école, on ne peut pas répartir les enfants au hasard : on prend donc des classes existantes et on vérifie avant le début qu’elles sont semblables.",
        "La classe expérimentale travaille avec le prototype ; la classe témoin apprend comme d’habitude. Les deux passent le même test initial et le même test final. Il vaut mieux tirer au sort la classe qui sera expérimentale que de choisir la « forte ».",
      ],
      table: {
        head: ["Ce qu’il faut apparier", "Comment", "Ce qui arrive sinon"],
        rows: [
          [
            "Niveau de la classe",
            "Un test initial sur le thème avant le début",
            "Le gain viendra de la classe la plus forte, pas du prototype",
          ],
          ["Professeurs", "Un même professeur dans les deux classes", "Vous comparerez les professeurs"],
          [
            "Thèmes et temps",
            "Les mêmes thèmes, heures et devoirs",
            "Une classe aura simplement travaillé davantage",
          ],
          [
            "Test",
            "Les mêmes exercices et critères ; correction sans savoir de quelle classe il s’agit",
            "Le correcteur favorisera sans le vouloir l’une des classes",
          ],
          [
            "Période",
            "2 à 4 semaines, sans vacances ni olympiades au milieu",
            "Un événement extérieur engloutira le résultat",
          ],
        ],
      },
      example:
        "Une version du cas avec des élèves : la 7A (25 élèves) travaille avec les indices de l’agent sur les équations du premier degré, la 7B (24 élèves) apprend comme d’habitude. Le professeur est le même ; le test initial donne 54 % et 52 % : les classes sont proches. Après 2 semaines, les deux passent le même test final.",
    },
    {
      h: "Étape 3. Décidez quoi mesurer et avec quoi",
      figure: {
        kind: "timeline",
        title: "La séance d’un participant",
        unit: "min",
        items: [
          { from: 0, to: 5, label: "Consentement et consignes" },
          { from: 5, to: 50, label: "Lot 1" },
          { from: 50, to: 55, label: "Pause" },
          { from: 55, to: 100, label: "Lot 2" },
          { from: 100, to: 110, label: "Questionnaire et entretien" },
        ],
      },
      p: [
        "Pourquoi : il faut à la fois des chiffres et des mots. Les indicateurs montrent ce qui s’est passé, et un court entretien explique pourquoi. Prenez les indicateurs dans le tableau du Passeport du problème.",
      ],
      table: {
        head: ["Ce qu’il faut mesurer", "Avec quoi", "Quand"],
        rows: [
          [
            "Temps (indicateur principal)",
            "Un chronomètre ; début et fin notés dans le tableau",
            "À chaque tâche",
          ],
          [
            "Qualité (garde-fou)",
            "Comparaison du résultat avec le corrigé des erreurs placées",
            "Après chaque tâche",
          ],
          [
            "Note de facilité d’utilisation de 1 à 5",
            "Une question du questionnaire",
            "Après les deux tâches",
          ],
          [
            "Raisons",
            "Un entretien de 5 minutes sur ce qui vient de se passer",
            "Juste après les tâches",
          ],
          ["Retour", "Le journal d’utilisation", "Une semaine plus tard"],
        ],
      },
      rule: "Posez des questions sur ce que la personne vient de faire, pas sur l’avenir. « Où n’avez-vous pas fait confiance au tableau ? » vaut mieux que « L’utiliserez-vous ? ».",
    },
    {
      h: "Étape 4. Obtenez un consentement éclairé",
      figure: {
        kind: "cards",
        title: "Les cinq points du formulaire de consentement",
        items: [
          {
            title: "Objectif",
            text: "Nous testons le prototype, pas la personne",
            note: "Aucune note",
          },
          {
            title: "Tâche",
            text: "Quoi faire et combien de temps cela prend",
            note: "Environ 110 minutes",
          },
          {
            title: "Volontariat",
            text: "On peut partir à tout moment",
            note: "Sans explication",
          },
          {
            title: "Données",
            text: "Ce que nous notons et comment nous l’anonymisons",
            note: "Codes P1, P2…",
          },
          {
            title: "Contact",
            text: "À qui s’adresser en cas de question",
            note: "Nom et coordonnées",
          },
        ],
      },
      p: [
        "Pourquoi : un participant doit comprendre à quoi il consent. C’est une exigence de l’éthique de la recherche et de la loi sur les données personnelles, et aussi une condition de réponses honnêtes : une personne qui craint d’être jugée travaille autrement.",
        "Si le projet passe par une université, vérifiez à l’avance s’il faut l’accord d’un comité d’éthique.",
      ],
      rule: "Utilisez uniquement des matériaux synthétiques ou légalement anonymisés. Désignez les participants par des codes comme P1, P2, et gardez la clé des codes à part, ou ne la gardez pas du tout.",
      example:
        "Dans le cas, les professeurs corrigent des solutions fictives, et seuls des codes vont dans le tableau. La phrase « nous testons le prototype, pas vous » vient en premier : sans elle, certains professeurs chercheraient à se montrer sous leur meilleur jour au lieu de travailler comme d’habitude.",
    },
    {
      h: "Étape 4. Les données des élèves sans noms complets",
      figure: {
        kind: "chain",
        title: "Le chemin des données d’un élève",
        start: "La liste de la classe reste chez le professeur",
        end: "Le tableau est supprimé après le rapport",
        items: [
          "Le professeur distribue des codes : 7A-01, 7A-02…",
          "L’élève signe sa copie uniquement avec le code",
          "Le tableau et l’IA reçoivent le code, le score et la classe",
          "La liste « code — nom » reste à l’école",
        ],
      },
      p: [
        "Pourquoi : le chercheur n’a pas besoin de savoir qui est 7A-14, seulement comment son résultat a évolué. Moins vous détenez de données personnelles, moins vous risquez d’en perdre ou d’en divulguer.",
      ],
      list: [
        "N’exportez pas de données du carnet de notes électronique : il contient des noms complets, des notes et des coordonnées.",
        "Ne photographiez pas de cahiers portant des noms. S’il vous faut un scan, cachez le nom avant de le faire.",
        "C’est le professeur qui garde la liste « code — nom » à l’école, pas vous.",
        "Seuls le code, la classe et les scores vont au modèle et dans le rapport. Pas de photos, de voix ni d’informations de santé.",
        "Un élève sans consentement parental apprend avec tout le monde, mais sa copie n’entre pas dans les données.",
      ],
      rule: "Si l’on peut reconnaître un enfant précis dans le tableau — par son nom, une combinaison rare de détails ou une photo —, il n’est pas anonymisé. Corrigez cela avant l’analyse.",
    },
    {
      h: "Étape 5. Faites un essai à blanc et figez le protocole",
      figure: {
        kind: "chain",
        title: "Ce que l’essai à blanc a montré dans le cas",
        start: "Un essai à blanc avec 1 professeur",
        end: "Le protocole est figé",
        items: [
          "On ne savait pas s’il fallait écrire la cause de l’erreur",
          "Un exemple ajouté à la consigne",
          "Quelqu’un a oublié d’arrêter le chronomètre",
          "Une deuxième personne note désormais le temps",
        ],
      },
      p: [
        "Pourquoi : un essai à blanc est une répétition avec 1 personne. Il montre en général que la consigne est floue, que la tâche est trop longue ou que le chronomètre est peu pratique. Mieux vaut le découvrir avec la première personne qu’avec la cinquième. Les données de l’essai à blanc n’entrent pas dans les résultats.",
        "Les règles d’exclusion s’écrivent aussi ici : quand les données d’un participant ne comptent pas. Par exemple, s’il n’a pas terminé la tâche parce que la connexion a été coupée.",
      ],
      rule: "Figez le protocole avec une date — par exemple, par un commit dans Git — avant le premier vrai participant. Ensuite, l’hypothèse et le critère d’échec ne changent plus.",
    },
  ],
  terms: [
    ["Expérimentation", "La vérification de l’hypothèse d’utilité auprès de vraies personnes"],
    ["Groupe témoin", "Les participants qui travaillent sans le prototype"],
    [
      "Contrebalancement",
      "La moitié des participants commence avec le prototype, l’autre moitié sans",
    ],
    [
      "Effet d’apprentissage",
      "La deuxième tentative va plus vite indépendamment du prototype",
    ],
    ["Effet de nouveauté", "Les gens aiment une nouveauté simplement parce qu’elle est nouvelle"],
    [
      "Effet Hawthorne",
      "Les gens travaillent autrement quand ils savent qu’on les observe",
    ],
    [
      "Biais de sélection",
      "Les participants ne ressemblent pas au groupe cible — par exemple, ce sont vos connaissances",
    ],
    ["Protocole d’expérimentation", "Le plan de l’expérience, établi avant l’essai"],
    [
      "Règles d’exclusion",
      "Des conditions écrites à l’avance pour les cas où les données d’un participant ne comptent pas",
    ],
    ["Essai à blanc", "Un essai avec 1 personne pour tester le protocole"],
    [
      "Consentement éclairé",
      "Participation volontaire, droit de partir, anonymisation",
    ],
    [
      "Représentant légal",
      "Un parent ou un tuteur ; il consent pour un élève de moins de 18 ans",
    ],
    ["Classe témoin", "Une classe du même niveau qui apprend sans le prototype"],
    ["Test initial", "Un test avant le début pour s’assurer que les classes sont semblables"],
  ],
  templates: [
    {
      name: "Protocole d’expérimentation",
      body: "Hypothèse et critère d’échec : [inchangés, tirés du Passeport du problème]\nPlan : [lequel et pourquoi]\nParticipants : [combien, critères de sélection, où vous les avez cherchés]\nTâches : [lesquelles, et en quoi elles sont équivalentes]\nOrdre : [qui commence par quoi]\nIndicateurs : [ce que nous mesurons, avec quoi, quand]\nRègles d’exclusion : [quand les données ne comptent pas]\nÉthique : [consentement, anonymisation, conservation]\nDate de gel : [date, commit]",
    },
    {
      name: "Formulaire de consentement",
      body: "1. Objectif : nous testons le prototype [nom], pas vous.\n2. Ce que vous ferez : [tâches], environ [N] minutes.\n3. La participation est volontaire : vous pouvez refuser ou partir à tout moment, sans donner de raison et sans conséquences.\n4. Données : nous notons [temps, réponses, citations]. Les matériaux sont fictifs ; les résultats sont anonymisés et publiés uniquement sous forme agrégée.\n5. Contact : [qui et comment].\nConsentement : [date, signature ou case cochée]",
    },
    {
      name: "Tableau des données",
      body: "Code du participant | Ordre | Temps sans | Temps avec | Oublis sans | Oublis avec | Note 1–5 | Remarques",
    },
    {
      name: "Dossier pour l’école",
      body: "1. Une lettre de l’université : qui vous êtes, le thème, les dates, ce qui est demandé à l’école, le contact de l’encadrant.\n2. L’accord du directeur : classes, dates, cours, professeurs participants.\n3. Le consentement des professeurs : objectif, tâche, durée, volontariat.\n4. Le consentement des parents : ce que fera l’enfant, quelles données nous notons sans noms complets, le droit de refuser et de retirer son consentement, le contact.\n5. Les codes des élèves : la liste « code — nom » est gardée par le professeur à l’école.",
    },
    {
      name: "Consentement des parents",
      body: "Chers parents ! Un étudiant de [université] teste l’assistant d’apprentissage [nom] en [classe] du [date] au [date].\nCe que fera votre enfant : [tâches], pendant les cours habituels, sans charge supplémentaire.\nDonnées : uniquement un code, la classe et les scores aux tests. Nous ne recevons ni noms complets, ni photos, ni notes du carnet.\nLa participation est volontaire : vous pouvez refuser ou retirer votre consentement à tout moment, et cela n’a aucun effet sur les notes.\nContact : [nom, téléphone ou e-mail].\n[ ] J’accepte   [ ] Je n’accepte pas   Signature, date : ____",
    },
    {
      name: "Court entretien (5 minutes)",
      body: "1. Montrez-moi où le prototype vous a aidé cette fois-ci.\n2. Où vous a-t-il gêné, ou à quel moment ne lui avez-vous pas fait confiance ?\n3. Qu’avez-vous revérifié à la main, et pourquoi ?\n4. Qu’avez-vous fait différemment d’habitude ?",
    },
    {
      name: "Prompt : points faibles du protocole",
      body: "Voici le protocole d’expérimentation : [protocole].\nTrouve ce qui pourrait fausser le résultat : l’effet d’apprentissage, la sélection des participants, les indices, des tâches inégales. Propose des corrections précises. Ne fais pas d’éloges ; énumère uniquement les problèmes.",
    },
  ],
  practice: {
    title: "Protocole",
    minutes: 60,
    steps: [
      "Étape 1. Recopiez sans les modifier l’hypothèse et le critère d’échec du Passeport. Choisissez un plan et expliquez pourquoi il convient. (10 min)",
      "Étape 2. Définissez 10 à 20 participants : critères de sélection, où les chercher, une réserve. (10 min)",
      "Étape 3. Préparez 2 ou 3 tâches réalistes équivalentes et une consigne écrite. (15 min)",
      "Étape 3. Décrivez ce que vous mesurez et comment (temps, erreurs, note de 1 à 5), et préparez le tableau des données. (10 min)",
      "Étape 4. Rédigez un formulaire de consentement en 5 points. (5 min)",
      "Étape 5. Faites un essai à blanc avec 1 personne et corrigez le protocole. (10 min)",
    ],
    deliverable: "Protocole d’expérimentation + formulaire de consentement + notes de l’essai à blanc.",
  },
  homework: [
    "Étape 5. Figez le protocole avec une date avant le premier participant.",
    "Étape 5. Menez l’expérimentation et recueillez les données avant la leçon 14 : toute l’analyse repose sur elles.",
  ],
  checklist: [
    "L’hypothèse et le critère d’échec correspondent au Passeport du problème.",
    "Le choix du plan est justifié, et l’ordre des tâches est contrebalancé.",
    "Les critères de sélection et les règles d’exclusion sont écrits à l’avance.",
    "Les tâches sont équivalentes et ne contiennent aucune donnée réelle.",
    "Pour chaque indicateur, il est indiqué avec quoi et quand il est mesuré.",
    "Le formulaire de consentement contient les 5 points.",
    "L’essai à blanc est fait, et le protocole est figé avec une date.",
    "Si l’expérimentation a lieu dans une école : il y a l’accord du directeur, le consentement des parents et des codes à la place des noms complets.",
  ],
  mistakes: [
    "Modifier l’hypothèse ou le critère d’échec une fois qu’on voit où vont les données.",
    "N’inviter que des amis et des camarades de groupe : ils veulent vous aider.",
    "Faire travailler tout le monde d’abord à l’ancienne, puis avec le prototype : vous mesurez alors aussi l’effet d’apprentissage.",
    "Donner des indices au participant pendant la tâche.",
    "Sauter l’essai à blanc et découvrir au cinquième participant que la consigne est floue.",
    "Demander « Ça vous a plu ? » au lieu de mesurer le comportement.",
  ],
  quiz: [
    {
      q: "Comment répartir les participants entre les groupes ?",
      options: [
        "Les plus forts dans le groupe expérimental",
        "Selon le souhait des participants",
        "Au hasard",
      ],
      correct: 2,
      why: "La répartition au hasard réduit les biais systématiques.",
    },
    {
      q: "En quoi une expérimentation diffère-t-elle des tests ?",
      options: [
        "L’expérimentation vérifie l’utilité pour les gens ; les tests vérifient que le système fonctionne",
        "C’est la même chose avec un nombre d’exemples différent",
        "L’expérimentation n’est nécessaire que pour les startups",
      ],
      correct: 0,
      why: "Un système peut réussir tous les tests et pourtant ne pas aider les gens dans leur travail.",
    },
    {
      q: "Tout le monde travaille d’abord sans le prototype, puis avec. Le temps a diminué. Qu’est-ce qui a pu fausser le résultat ?",
      options: [
        "Le prix d’une requête au modèle",
        "L’effet d’apprentissage : la deuxième fois est plus rapide, même sans le prototype",
        "La taille du fichier du protocole",
      ],
      correct: 1,
      why: "Une partie du gain peut n’être que de l’expérience. C’est pourquoi on contrebalance l’ordre.",
    },
    {
      q: "La moitié des participants commence avec le prototype, l’autre moitié sans. Pourquoi ?",
      options: [
        "Pour mener l’expérimentation plus vite",
        "Pour que ce soit plus intéressant pour les participants",
        "Pour que l’effet d’apprentissage ne favorise pas une seule façon de faire",
      ],
      correct: 2,
      why: "Le contrebalancement donne aux deux façons de faire le même avantage de passer en second.",
    },
    {
      q: "Que faut-il dire à un participant avant le début ?",
      options: [
        "Que le prototype est excellent et que vous avez besoin de son soutien",
        "Que la participation est volontaire et qu’il peut partir à tout moment",
        "Que le résultat aura un effet sur sa réputation",
      ],
      correct: 1,
      why: "Le volontariat et le droit de partir sont la base du consentement éclairé.",
    },
    {
      q: "Pourquoi faire un essai à blanc avec une seule personne ?",
      options: [
        "Pour trouver les problèmes du protocole et les corriger avant l’essai principal",
        "Pour obtenir les premières données du rapport",
        "Pour remplacer l’expérimentation s’il n’y a pas de participants",
      ],
      correct: 0,
      why: "Un essai à blanc teste le protocole : ses données n’entrent donc pas dans les résultats.",
    },
    {
      q: "Pendant l’expérimentation, il est apparu que l’objectif ne pourra pas être atteint. Pouvez-vous modifier le critère d’échec ?",
      options: [
        "Oui, si vous l’expliquez dans le rapport",
        "Non : il a été écrit à l’avance, et l’observation va dans les conclusions",
        "Oui, tant que personne ne le sait",
      ],
      correct: 1,
      why: "Un critère a de la valeur justement parce qu’il a été fixé avant les données. Le modifier annule la vérification.",
    },
  ],
};
