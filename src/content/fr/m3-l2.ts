import type { Lesson } from "../types";

export const lesson2: Lesson = {
  id: "m3-l2",
  num: 14,
  title: "Analyse honnête et rapport",
  hours: 2,
  goal: "Analyser les données sans les ajuster à la conclusion et vérifier la déclaration de nouveauté.",
  outcome: "Le rapport d’expérimentation (15 points, semaine 14).",
  theory: [
    {
      h: "Pourquoi cette leçon : un résultat arrangé est pire qu’un mauvais résultat",
      figure: {
        kind: "contrast",
        title: "Arranger les données ou les analyser honnêtement",
        bad: "Données arrangées",
        good: "Analyse honnête",
        rows: [
          ["Écarter un participant gênant", "Exclure uniquement selon une règle du protocole"],
          ["Passer à un indicateur plus flatteur", "Garder l’indicateur principal du protocole"],
          ["Ne montrer que la moyenne", "La moyenne, l’étendue et combien ont progressé"],
          ["« Prouvé »", "« Une tendance a été observée (n = 12) »"],
        ],
      },
      p: [
        "Les données sont recueillies. C’est le moment le plus dangereux du projet : le résultat ne correspond presque jamais à ce que vous espériez, et vous êtes tenté de le « corriger ». Dans le cas, l’objectif était de 26 minutes, et le résultat est de 28.",
        "Cette leçon apprend à lire les données honnêtement : calculer, comparer avec le critère écrit avant l’expérimentation, expliquer les échecs et rédiger une conclusion qui ne dépasse pas les données. Un résultat partiel honnête vaut plus qu’un beau résultat arrangé.",
      ],
      rule: "Le verdict est rendu par une règle écrite avant les données, pas par votre humeur après.",
      example:
        "En 2018, le professeur Brian Wansink, connu pour ses recherches sur le comportement alimentaire, a quitté l’université Cornell. On a découvert que son laboratoire essayait une analyse après l’autre jusqu’à trouver un résultat « intéressant ». Plus d’une dizaine de ses articles ont été rétractés, alors qu’aucun chiffre n’y avait été inventé de toutes pièces : les données avaient simplement été tordues pour coller à la conclusion.",
    },
    {
      h: "Ce que sont l’étendue, le verdict et une formulation prudente",
      figure: {
        kind: "formula",
        title: "De quoi se compose le rapport",
        parts: [
          { label: "Tableau", value: "12 participants sous code" },
          { label: "Calculs", value: "43 → 28 minutes" },
          { label: "Verdict", value: "Effet partiel" },
          { label: "Raisons", value: "Thèmes des entretiens" },
          { label: "Nouveauté", value: "Vérifiée partie par partie" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : ce que les données ont réellement montré et jusqu’à quel point on peut s’y fier.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Étendue",
            "Le minimum et le maximum à côté de la moyenne",
            "Une moyenne sans étendue cache les échecs",
          ],
          ["Variation en %", "(avant − après) / avant × 100", "Une échelle comparable de l’effet"],
          [
            "Verdict",
            "Hypothèse confirmée, effet partiel ou hypothèse rejetée",
            "Une conclusion selon une règle écrite à l’avance",
          ],
          ["Indicateur garde-fou", "Ce qui ne doit pas se dégrader", "Un succès sans effets secondaires"],
          [
            "Constat exploratoire",
            "Un résultat en dehors du protocole",
            "Utile, mais à vérifier séparément",
          ],
          [
            "Formulation prudente",
            "« Une tendance a été observée » pour un petit échantillon",
            "Une conclusion qui ne dépasse pas les données",
          ],
          [
            "Limites",
            "Ce qui empêche de généraliser la conclusion",
            "Montrent jusqu’à quel point on peut s’y fier",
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
          { title: "Tableau des données", result: "Tous les participants sous code", tag: "10 min" },
          { title: "Calculs", result: "Moyenne, étendue, %", tag: "10 min" },
          { title: "Verdict", result: "Selon le critère d’échec", tag: "5 min" },
          { title: "Entretiens", result: "Thèmes et échecs", tag: "15 min" },
          { title: "Nouveauté et rapport", result: "Un rapport en cours", tag: "20 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous transformez les données recueillies en rapport d’expérimentation. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          ["1", "Rassemblez les données dans un tableau", "10 minutes", "Un tableau sous code"],
          [
            "2",
            "Calculez la moyenne, l’étendue, la variation et le nombre de participants qui ont progressé",
            "10 minutes",
            "Des calculs",
          ],
          [
            "3",
            "Comparez avec le critère d’échec et les indicateurs garde-fous",
            "5 minutes",
            "Un verdict",
          ],
          [
            "4",
            "Analysez les entretiens et les cas d’échec",
            "15 minutes",
            "Des thèmes avec des citations",
          ],
          [
            "5",
            "Vérifiez la nouveauté partie par partie et commencez le rapport",
            "20 minutes",
            "Un rapport en cours",
          ],
        ],
      },
      rule: "Le rapport est à rendre en semaine 14 et rapporte 15 points. Ses chiffres clés iront ensuite dans la diapositive « Preuves » et dans l’article du M4.",
    },
    {
      h: "Étape 1. Rassemblez les données dans un tableau",
      figure: {
        kind: "formula",
        title: "Une ligne du tableau = un participant",
        parts: [
          { label: "Code", value: "P1" },
          { label: "Ordre", value: "L’assistant d’abord" },
          { label: "Sans", value: "40 min" },
          { label: "Avec l’assistant", value: "27 min" },
          { label: "Différence", value: "13 min" },
        ],
      },
      p: [
        "Pourquoi : le tableau est la seule source de vérité pour tous les calculs. Chaque ligne est un participant sous code. Voici les données du cas du cours : temps par lot de copies, en minutes.",
      ],
      table: {
        head: ["Participant", "Sans l’assistant", "Avec l’assistant", "Différence"],
        rows: [
          ["P1", "40", "27", "13"],
          ["P2", "37", "25", "12"],
          ["P3", "50", "29", "21"],
          ["P4", "44", "27", "17"],
          ["P5", "35", "38", "−3"],
          ["P6", "48", "26", "22"],
          ["P7", "43", "30", "13"],
          ["P8", "39", "24", "15"],
          ["P9", "53", "33", "20"],
          ["P10", "36", "26", "10"],
          ["P11", "47", "27", "20"],
          ["P12", "44", "24", "20"],
          ["Moyenne", "43", "28", "15"],
        ],
      },
      rule: "Chaque participant reste dans le tableau. On ne peut exclure quelqu’un que selon une règle du protocole, et le participant exclu est mentionné avec la raison.",
    },
    {
      h: "Étape 1. N’arrangez pas les données",
      figure: {
        kind: "outcomes",
        title: "Que faire d’un participant gênant",
        items: [
          {
            title: "Garder",
            text: "P5 a été plus lent avec l’assistant : ce sont aussi des données",
            tone: "go",
          },
          {
            title: "Exclure selon une règle",
            text: "Seulement si le protocole le prévoit",
            tone: "change",
          },
          {
            title: "Supprimer discrètement",
            text: "C’est une falsification et une note perdue",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : falsifier des données enfreint l’éthique académique, et c’est le moyen le plus sûr de perdre sa note. Parfois, cela paraît anodin.",
      ],
      table: {
        head: ["Tentation", "La bonne façon de faire"],
        rows: [
          [
            "Retirer le participant qui a fait baisser le résultat",
            "Exclure uniquement selon une règle du protocole, et le dire",
          ],
          [
            "Remplacer l’indicateur principal par un indicateur plus flatteur",
            "Garder l’indicateur principal du protocole ; présenter le nouveau constat comme exploratoire",
          ],
          [
            "Ne montrer que la moyenne",
            "La moyenne, l’étendue et le nombre de participants qui ont progressé",
          ],
          [
            "Ne choisir que les citations flatteuses",
            "Inclure aussi les critiques et les cas d’échec",
          ],
          [
            "Demander à une IA d’« améliorer » les résultats",
            "L’IA aide à calculer et à trouver les points faibles, mais les données ne changent pas",
          ],
        ],
      },
    },
    {
      h: "Étape 2. Calculez la moyenne, l’étendue et le nombre de participants qui ont progressé",
      figure: {
        kind: "equation",
        title: "La variation dans le cas",
        items: [
          { value: "(43 − 28)", label: "minutes gagnées" },
          { value: "43", label: "divisé par « avant »" },
          { value: "35 %", label: "plus rapide en moyenne" },
        ],
        ops: ["÷", "="],
      },
      p: [
        "Pourquoi : la moyenne dit ce qui s’est passé dans l’ensemble, l’étendue à quel point cela a varié d’une personne à l’autre, et le nombre de participants qui ont progressé pour combien de personnes cela a vraiment fonctionné.",
      ],
      list: [
        "Moyenne : la somme des valeurs / le nombre de participants.",
        "Étendue : le minimum et le maximum. Une moyenne sans étendue cache les échecs.",
        "Variation en % : (avant − après) / avant × 100.",
        "Combien de participants ont amélioré leur résultat, et combien non.",
      ],
      rule: "Montrez la moyenne avec l’étendue et le nombre de participants qui ont progressé. Si vous préparez un article (M4), ajoutez un test statistique : pour des paires avant/après, on choisit en général le test t apparié ou le test de Wilcoxon.",
      example:
        "Sans l’assistant, 43 minutes (35–53) ; avec l’assistant, 28 minutes (24–38). Variation : (43 − 28) / 43 = 35 %. 11 participants sur 12 ont travaillé plus vite.",
    },
    {
      h: "Étape 2. Si vous comparez des classes : calculez la progression",
      figure: {
        kind: "equation",
        title: "La version du cas avec des élèves",
        items: [
          { value: "+17", label: "progression en 7A : 54 → 71 %" },
          { value: "+8", label: "progression en 7B : 52 → 60 %" },
          { value: "+9", label: "points en faveur du prototype" },
        ],
        ops: ["−", "="],
      },
      p: [
        "Pourquoi : les classes ne sont presque jamais égales au départ. Comparer les scores finaux n’est pas juste : la classe la plus forte gagnerait même sans le prototype. On compare la progression : de combien chaque classe a progressé entre le test initial et le test final.",
      ],
      table: {
        head: ["Classe", "Test initial", "Test final", "Progression"],
        rows: [
          ["7A, avec le prototype (n = 25)", "54 %", "71 %", "+17"],
          ["7B, sans le prototype (n = 24)", "52 %", "60 %", "+8"],
          ["Écart de progression", "", "", "+9 points"],
        ],
      },
      rule: "Une classe contre une classe, ce n’est pas une répartition au hasard. Dans la conclusion, écrivez « une progression plus forte a été observée dans une classe » et nommez les limites : élèves différents, horaires des cours, événements extérieurs.",
    },
    {
      h: "Étape 3. Comparez le résultat avec le critère d’échec",
      figure: {
        kind: "outcomes",
        title: "La règle du Passeport du problème",
        items: [
          {
            title: "Confirmée",
            text: "26 minutes ou moins, pas plus de 13 % d’oublis",
            tone: "go",
          },
          {
            title: "Effet partiel",
            text: "Entre 26 et 34 minutes ; dans le cas : 28",
            tone: "change",
          },
          { title: "Rejetée", text: "Plus de 34 minutes, ou plus de 13 % d’oublis", tone: "stop" },
        ],
      },
      p: [
        "Pourquoi : le verdict est fixé par la règle du protocole, pas par votre humeur. Les indicateurs garde-fous se vérifient au même titre que l’indicateur principal : un succès qui a cassé quelque chose n’est pas un succès.",
      ],
      table: {
        head: ["Indicateur", "Sans l’assistant", "Avec l’assistant", "Objectif", "Résultat"],
        rows: [
          [
            "Temps par lot (principal)",
            "43 min (35–53)",
            "28 min (24–38)",
            "≤ 26 min",
            "Objectif non atteint ; seuil de 34 minutes non dépassé",
          ],
          [
            "Causes d’erreurs manquées (garde-fou)",
            "13 % (8 sur 60)",
            "10 % (6 sur 60)",
            "≤ 13 %",
            "Respecté",
          ],
          ["Noms et classes dans les requêtes (garde-fou)", "—", "0 cas", "0 cas", "Respecté"],
          [
            "Réutilisation sans rappel",
            "—",
            "58 % (7 sur 12)",
            "≥ 60 %",
            "Légèrement sous l’objectif",
          ],
          [
            "Coût de la correction d’un lot",
            "≈ 3 600 ₸",
            "≈ 2 400 ₸",
            "≤ 2 300 ₸",
            "Légèrement au-dessus de l’objectif",
          ],
        ],
      },
      example:
        "Verdict selon la règle du M1 : effet partiel. L’objectif n’est pas atteint, mais l’hypothèse n’est pas rejetée, car le temps n’a pas dépassé 34 minutes et les oublis sont restés à 13 % ou moins.",
    },
    {
      h: "Étape 4. Analysez les entretiens et les échecs",
      figure: {
        kind: "bars",
        title: "Thèmes des entretiens dans le cas, % des participants",
        groups: [
          {
            label: "Sur les 12 professeurs, l’ont évoqué",
            bars: [
              { label: "Les citations accélèrent la vérification", value: 75, accent: true },
              { label: "Les fausses alertes agacent", value: 42 },
              { label: "Pas confiance dans le tableau", value: 25, accent: true },
            ],
          },
        ],
      },
      p: [
        "Pourquoi : les entretiens ne décorent pas le rapport, ils expliquent les chiffres. La procédure est simple : relever les citations → regrouper celles qui se ressemblent → nommer le thème → compter combien de personnes l’évoquent → trouver ceux qui pensent autrement.",
      ],
      table: {
        head: ["Thème", "Combien l’ont évoqué", "Citation"],
        rows: [
          [
            "Les citations accélèrent la vérification",
            "9 sur 12",
            "« Je ne cherche plus la ligne : je vois tout de suite où le raisonnement déraille »",
          ],
          [
            "Les fausses alertes agacent",
            "5 sur 12",
            "« Certains signalements, je les ai regardés pour rien »",
          ],
          [
            "Pas confiance dans le tableau",
            "3 sur 12",
            "« Je ne me suis pas fié au tableau et j’ai tout revérifié » (P5)",
          ],
        ],
      },
      rule: "Analysez les échecs à part. P5 a travaillé plus lentement avec l’assistant, et sa citation explique pourquoi les 26 minutes n’ont pas été atteintes : les professeurs relisent quand même les solutions.",
    },
    {
      h: "Étape 5. Vérifiez la déclaration de nouveauté partie par partie",
      figure: {
        kind: "matrix",
        title: "La déclaration de nouveauté du cas",
        head: ["Partie de la déclaration", "Prototype", "Chat IA généraliste"],
        rows: [
          { name: "La cause de l’erreur d’après la carte des erreurs", cells: ["+", "±"] },
          { name: "Seul un texte anonymisé sort", cells: ["+", "−"] },
          { name: "Réduit le temps de correction", cells: ["±", "?"] },
        ],
        legend:
          "+ confirmé · ± en partie · − non · ? non vérifié. Un chat IA généraliste a été lancé sur les mêmes copies : Recall de 63 % contre 90 %.",
      },
      p: [
        "Pourquoi : une déclaration de nouveauté se compose de parties, et chacune peut être confirmée séparément. Il est utile de lancer l’analogue le plus proche de la matrice des analogues sur les mêmes tâches.",
      ],
      table: {
        head: ["Partie de la déclaration", "Comment elle a été vérifiée", "Résultat"],
        rows: [
          [
            "Trouve la cause de l’erreur d’après la carte des erreurs",
            "Un chat IA généraliste sur les mêmes copies : Recall de 63 % contre 90 %",
            "Confirmée",
          ],
          [
            "N’envoie qu’un texte anonymisé",
            "Journal des requêtes : 0 cas avec des noms ou des classes",
            "Confirmée",
          ],
          [
            "Réduit le temps de correction",
            "De 43 à 28 minutes ; objectif de 26 minutes non atteint",
            "En partie",
          ],
        ],
      },
      rule: "N’écrivez pas « nouveauté confirmée » dans son ensemble si seule une partie a été confirmée. Dites exactement ce qui a été confirmé.",
    },
    {
      h: "Étape 5. Rédigez une conclusion qui ne dépasse pas les données",
      figure: {
        kind: "contrast",
        title: "Une formulation prudente",
        bad: "À éviter",
        good: "À écrire",
        rows: [
          [
            "Il est prouvé que l’assistant accélère le travail de 35 %",
            "On a observé une tendance à une baisse du temps de 35 % (n = 12)",
          ],
          [
            "Les professeurs sont satisfaits du prototype",
            "9 sur 12 ont souligné l’utilité des citations ; 3 ne se sont pas fiés au tableau",
          ],
          [
            "Le prototype est prêt à être déployé",
            "Un effet partiel sur une seule séance, avec des copies synthétiques",
          ],
        ],
      },
      p: [
        "Pourquoi : avec un échantillon de 10 à 20 personnes, on voit une tendance, pas une loi de la nature. Le jury et l’évaluateur d’un article vérifient avant tout si la conclusion dépasse les données.",
      ],
      example:
        "« On a observé une tendance à la baisse du temps de correction, de 43 à 28 minutes (n = 12 ; 11 participants ont travaillé plus vite). L’objectif de 26 minutes n’a pas été atteint ; le seuil d’échec n’a pas été dépassé. L’échantillon est petit, les données sont synthétiques, et il y a eu une seule séance. »",
    },
    {
      h: "Étape 5. Nommez les limites et l’étape suivante",
      figure: {
        kind: "cards",
        title: "Les limites du cas",
        items: [
          {
            title: "Échantillon",
            text: "12 professeurs de 3 écoles",
            note: "Une tendance, pas une loi",
          },
          { title: "Sélection", text: "12 des 15 invités sont venus", note: "Refus notés" },
          {
            title: "Brièveté",
            text: "Une seule séance",
            note: "Un effet de nouveauté est possible",
          },
          { title: "Données", text: "Des solutions synthétiques", note: "Pas une vraie classe" },
        ],
      },
      p: [
        "Pourquoi : les limites montrent jusqu’à quel point on peut se fier à la conclusion. Une limite nommée honnêtement renforce le travail au lieu de l’affaiblir : on la trouvera de toute façon, mais alors on l’utilisera contre vous.",
      ],
      table: {
        head: ["Résultat", "Et ensuite"],
        rows: [
          ["Hypothèse confirmée", "Vérifier avec plus de personnes et dans le travail réel"],
          [
            "Effet partiel",
            "Trouver la principale raison de l’écart, la corriger, recommencer",
          ],
          [
            "Hypothèse rejetée",
            "Comprendre ce qui ne va pas : le problème, le mécanisme ou la réalisation. C’est un résultat honnête",
          ],
        ],
      },
      example:
        "Dans le cas, la principale raison de l’écart est la méfiance. L’étape suivante : montrer quelles étapes de la solution ont été vérifiées et pourquoi, puis mesurer à nouveau.",
    },
    {
      h: "Indicateurs produit",
      p: [
        "Ils ne sont pas obligatoires pour le rapport, mais ils vous serviront dans le parcours start-up (M5) : ils montrent comment le prototype est utilisé après l’expérimentation.",
      ],
      table: {
        head: ["Indicateur", "Ce qu’il montre", "Dans le cas du cours"],
        rows: [
          ["KPI", "La principale mesure de succès du produit", "Lots corrigés par semaine"],
          [
            "Entonnoir",
            "À quelle étape les gens décrochent",
            "A ouvert → a chargé → a lu le tableau jusqu’au bout",
          ],
          ["Rétention", "Qui est revenu", "7 sur 12 une semaine plus tard"],
          [
            "Événements",
            "Quelles actions sont inscrites dans le journal",
            "Chargement, consultation d’une citation",
          ],
          [
            "Retours",
            "Ce que disent les utilisateurs eux-mêmes",
            "Un bouton « utile / pas utile » sous une analyse",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Analyse honnête", "Point de départ, moyennes et étendue, limites et échecs"],
    ["Étendue", "Le minimum et le maximum, ou l’écart type"],
    [
      "Verdict",
      "Hypothèse confirmée, effet partiel ou hypothèse rejetée, selon un critère écrit à l’avance",
    ],
    ["Formulation prudente", "« Une tendance a été observée » pour un petit échantillon"],
    [
      "Constat exploratoire",
      "Un résultat en dehors du protocole ; demande une vérification à part",
    ],
    ["Falsification", "Une violation de l’éthique : une note perdue"],
    [
      "Limites",
      "Ce qui empêche de généraliser la conclusion : échantillon, sélection, brièveté, données",
    ],
    [
      "Entonnoir",
      "Les étapes d’un utilisateur et la part de ceux qui passent à la suivante",
    ],
    ["Rétention", "La part des utilisateurs qui sont revenus"],
    ["Progression", "L’écart entre le résultat final et le résultat initial d’une classe"],
  ],
  templates: [
    {
      name: "Rapport d’expérimentation",
      body: "1. Objectif et hypothèse : [tirés du Passeport du problème, avec le critère d’échec]\n2. Méthode : [plan, participants, tâches, refus]\n3. Résultats : [tableau des données, moyenne, étendue, nombre de participants qui ont progressé]\n4. Analyse : [comparaison avec le critère, thèmes des entretiens, échecs]\n5. Vérification de la déclaration de nouveauté : [partie par partie]\n6. Limites : [échantillon, sélection, brièveté, données]\n7. Conclusions et étapes suivantes : [verdict, ce qu’il faut changer]",
    },
    {
      name: "Formules de tableur",
      body: 'Moyenne : =AVERAGE(B2:B13)\nMinimum et maximum : =MIN(B2:B13) et =MAX(B2:B13)\nVariation : =(B14-C14)/B14\nNombre de participants qui ont progressé : =COUNTIF(D2:D13,">0")\nDans Excel en français : MOYENNE, MIN, MAX, NB.SI, avec « ; » entre les arguments',
    },
    {
      name: "Vérification de la déclaration de nouveauté",
      body: "Partie de la déclaration | Comment elle a été vérifiée | Résultat | Confirmée : oui / en partie / non",
    },
    {
      name: "Prompt : vérification des conclusions",
      body: "Voici les données anonymisées de l’expérimentation : [tableau]. Voici le critère d’échec : [critère]. Voici mes conclusions : [conclusions].\nRecalcule les moyennes et les pourcentages. Indique où une conclusion dépasse les données, ce qui pourrait expliquer autrement le résultat et quelles formulations il faut adoucir. N’ajoute aucune donnée qui ne figure pas ici.",
    },
  ],
  practice: {
    title: "Analyse et rapport",
    minutes: 60,
    steps: [
      "Étape 1. Rassemblez les données dans un tableau : participant × indicateur × sans / avec le prototype. (10 min)",
      "Étape 2. Calculez les moyennes, l’étendue, la variation en % et le nombre de participants qui ont progressé. (10 min)",
      "Étape 3. Comparez avec le critère d’échec et notez le verdict : hypothèse confirmée, effet partiel ou hypothèse rejetée. (5 min)",
      "Étape 4. Analysez les entretiens : thèmes, 3 citations sur les raisons, et les cas d’échec à part. (15 min)",
      "Étape 5. Vérifiez la déclaration de nouveauté partie par partie : la différence est-elle confirmée ? (5 min)",
      "Étape 5. Commencez le rapport à partir du modèle : méthode, résultats, verdict. (15 min)",
    ],
    deliverable:
      "Un tableau des données avec les calculs, un verdict, les thèmes des entretiens et un rapport en cours.",
  },
  homework: [
    "Étape 5. Terminez le rapport de 2 à 4 pages. À rendre en semaine 14.",
    "Étape 5. Reportez les résultats clés dans la diapositive « Preuves » pour la soutenance.",
  ],
  checklist: [
    "Tous les participants sont dans le tableau sous code, et les exclus éventuels sont mentionnés avec la raison.",
    "L’étendue et le nombre de participants qui ont progressé figurent à côté de la moyenne.",
    "Le verdict découle du critère d’échec écrit avant l’expérimentation.",
    "Les indicateurs garde-fous sont vérifiés au même titre que l’indicateur principal.",
    "Les cas d’échec et les critiques sont analysés à part.",
    "La déclaration de nouveauté est vérifiée partie par partie.",
    "Les formulations ne dépassent pas les données, et les limites sont nommées.",
  ],
  mistakes: [
    "Ne montrer que la moyenne. Les échecs disparaissent, alors que ce sont eux qui expliquent le plus.",
    "Retirer un participant gênant sans règle dans le protocole.",
    "Écrire « prouvé » avec un échantillon de 10 à 20 personnes.",
    "Ne choisir que les citations flatteuses.",
    "Déclarer un succès sur l’indicateur principal sans regarder les indicateurs garde-fous.",
    "Écrire « nouveauté confirmée » sans vérifier chaque partie de la déclaration.",
  ],
  quiz: [
    {
      q: "12 participants, et le temps a baissé de 30 %. Comment l’écrire ?",
      options: [
        "Une réduction de 30 % est prouvée",
        "L’agent rend toujours le travail 1,5 fois plus rapide",
        "On a observé une tendance à une baisse du temps d’environ 30 %",
      ],
      correct: 2,
      why: "Un petit échantillon ne permet pas de généraliser.",
    },
    {
      q: "La moyenne était de 40 minutes et elle est passée à 30. Quelle est la variation ?",
      options: ["25 %", "10 %", "33 %"],
      correct: 0,
      why: "(40 − 30) / 40 = 25 %. On divise par la valeur « avant ».",
    },
    {
      q: "L’objectif est de 26 minutes, le seuil d’échec de 34, le résultat de 28, et les oublis restent dans les limites. Quel est le verdict ?",
      options: [
        "L’hypothèse est confirmée",
        "L’hypothèse est rejetée",
        "Effet partiel : l’objectif n’est pas atteint, mais l’hypothèse n’est pas rejetée",
      ],
      correct: 2,
      why: "Le résultat se situe entre l’objectif et le seuil. C’est exactement la règle écrite à l’avance.",
    },
    {
      q: "Un participant a travaillé plus lentement avec le prototype. Que faites-vous ?",
      options: [
        "L’exclure : il gâche la moyenne",
        "Le garder dans les données et comprendre pourquoi",
        "Le compter dans la moyenne sans le mentionner",
      ],
      correct: 1,
      why: "Ce sont souvent les échecs qui expliquent le mieux un résultat. On ne peut exclure quelqu’un que selon une règle du protocole.",
    },
    {
      q: "Pourquoi des entretiens si vous avez déjà des chiffres ?",
      options: [
        "Les chiffres montrent ce qui s’est passé, et les entretiens expliquent pourquoi",
        "Pour recueillir des éloges pour le rapport",
        "Pour remplacer les mesures du temps",
      ],
      correct: 0,
      why: "Sans les raisons, on ne sait ni quoi corriger, ni si l’on peut se fier au chiffre.",
    },
    {
      q: "Dans les données, vous avez remarqué un effet intéressant qui ne figurait pas dans le protocole. Comment le décrire ?",
      options: [
        "Comme le résultat principal du travail",
        "Pas du tout : ce serait enfreindre le protocole",
        "Comme un constat exploratoire qu’il faut vérifier séparément",
      ],
      correct: 2,
      why: "Le constat est utile, mais on ne peut pas le faire passer pour une vérification annoncée à l’avance.",
    },
    {
      q: "Que doit contenir la section des limites ?",
      options: [
        "Seulement ce qui dépend d’autres personnes",
        "La taille de l’échantillon, la sélection des participants, la brièveté, l’effet de nouveauté",
        "Rien : cela affaiblirait le travail",
      ],
      correct: 1,
      why: "Des limites nommées montrent jusqu’à quel point on peut se fier à la conclusion.",
    },
  ],
};
