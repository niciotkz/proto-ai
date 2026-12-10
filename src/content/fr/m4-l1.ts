import type { Lesson } from "../types";

export const lesson1: Lesson = {
  id: "m4-l1",
  num: 15,
  title: "Du prototype à l’article de recherche",
  hours: 2,
  goal: "Transformer un résultat d’ingénierie en contribution scientifique et concevoir un article IMRaD.",
  outcome:
    "Une RQ, un protocole de recherche et un tableau de synthèse de la littérature, un plan d’ablation, un squelette IMRaD et une revue choisie.",
  theory: [
    {
      h: "Pourquoi cette leçon : un prototype qui fonctionne n’est pas encore un article",
      figure: {
        kind: "stages",
        title: "Où vous en êtes sur le chemin du projet",
        here: "Vous êtes ici",
        current: 3,
        items: [
          { title: "Problème", text: "M1 : passeport et hypothèse" },
          { title: "Prototype", text: "M2 : fonctionne et est publié" },
          { title: "Expérimentation", text: "M3 : l’utilité pour les gens" },
          { title: "Article", text: "M4 : un savoir nouveau pour les autres" },
        ],
      },
      p: [
        "Un prototype est utile à ceux qui l’utilisent. Un article est utile à des gens qui ne le verront jamais : il communique un savoir vérifiable, que l’on peut reproduire et sur lequel on peut bâtir. C’est pourquoi un évaluateur ne s’intéresse pas à « ce que vous avez fait », mais à « ce que l’on sait désormais, et pourquoi on peut s’y fier ».",
        "Vous avez déjà presque tout pour un article : le Passeport du problème, le protocole d’expérimentation daté, le tableau des données et le rapport. Cette leçon explique comment en tirer un manuscrit et choisir où le soumettre.",
      ],
      table: {
        head: ["Résultat d’ingénierie", "Contribution scientifique"],
        rows: [
          [
            "Nous avons construit un assistant pour les professeurs",
            "Corriger à l’aide d’une carte explicite des erreurs typiques réduit la part de causes manquées par rapport à une requête générique à un modèle",
          ],
          [
            "Le prototype accélère le travail",
            "Le temps de correction baisse sans hausse des oublis, mais les professeurs relisent quand même les solutions",
          ],
          [
            "Les utilisateurs ont aimé",
            "Trois raisons pour lesquelles les spécialistes se méfient du marquage automatique des textes ont été identifiées",
          ],
        ],
      },
      rule: "Une contribution est un savoir nouveau et vérifiable, pas la description d’un produit.",
      example:
        "En 2015, 270 chercheurs ont tenté de reproduire 100 expériences de psychologie publiées. Un résultat significatif n’a été obtenu que dans environ 36 % des cas (Open Science Collaboration, Science). Depuis, les revues exigent précisément ce dont parle cette leçon : une question posée à l’avance, des méthodes reproductibles et des limites honnêtes aux conclusions.",
    },
    {
      h: "Ce que sont une contribution, une RQ, une synthèse, une ablation et IMRaD",
      figure: {
        kind: "formula",
        title: "De quoi se compose un article",
        parts: [
          { label: "Lacune", value: "Ce que l’on ne sait pas" },
          { label: "RQ", value: "Une question avec une comparaison" },
          { label: "Méthodes", value: "Reproductibles" },
          { label: "Résultats", value: "Uniquement des faits" },
          { label: "Contribution", value: "Pas plus de trois" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : comment transformer le travail sur un prototype en un savoir qu’un autre chercheur peut vérifier.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Lacune",
            "Ce qui manque dans la littérature",
            "Justifie pourquoi l’article existe",
          ],
          [
            "RQ",
            "Une question de recherche avec une comparaison",
            "Fixe ce à quoi les données répondent",
          ],
          [
            "Synthèse",
            "Comparer les études par idées",
            "Montre la lacune au lieu de résumer des articles",
          ],
          [
            "Reproductibilité",
            "Une description qui permet de refaire le travail",
            "Sans elle, on ne se fie pas au résultat",
          ],
          [
            "Ablation",
            "Désactiver un composant pour voir sa contribution",
            "Prouve d’où vient l’effet",
          ],
          [
            "Menaces à la validité",
            "Ce qui a pu fausser le résultat",
            "Des limites honnêtes à la conclusion",
          ],
          [
            "IMRaD",
            "Introduction, Méthodes, Résultats et Discussion",
            "La structure standard d’un article",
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
          {
            title: "Contribution et RQ",
            result: "Lacune, question, type d’article",
            tag: "10 min",
          },
          { title: "Littérature", result: "5 sources et une synthèse", tag: "25 min" },
          { title: "Méthodes et ablation", result: "Un plan d’ablation", tag: "5 min" },
          { title: "Squelette IMRaD", result: "3 à 5 points par section", tag: "15 min" },
          { title: "Revue", result: "2 revues vérifiées", tag: "5 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous concevez l’article, et vous le terminez à la maison. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Formulez la contribution, la lacune et la RQ, et choisissez le type d’article",
            "10 minutes",
            "Une RQ selon le modèle",
          ],
          [
            "2",
            "Cherchez la littérature selon un protocole et remplissez le tableau de synthèse",
            "25 minutes",
            "5 sources et une synthèse",
          ],
          [
            "3",
            "Planifiez une ablation et nommez les menaces à la validité",
            "5 minutes",
            "Un plan d’ablation",
          ],
          [
            "4",
            "Assemblez un squelette IMRaD à partir des productions du cours",
            "15 minutes",
            "Un squelette d’article",
          ],
          ["5", "Choisissez une revue et vérifiez-la", "5 minutes", "2 revues"],
        ],
      },
      rule: "D’abord la question et les méthodes, ensuite le texte. Une belle introduction sans RQ claire est la première chose qu’un évaluateur rejettera.",
    },
    {
      h: "Étape 1. Formulez une contribution, pas un produit",
      figure: {
        kind: "contrast",
        title: "Produit et contribution",
        bad: "Description d’un produit",
        good: "Contribution scientifique",
        rows: [
          ["Nous avons construit une application", "Une carte explicite des erreurs réduit les oublis"],
          ["Le prototype accélère le travail", "Moins de temps sans hausse des oublis"],
          ["Les professeurs ont aimé", "3 raisons de se méfier du marquage"],
        ],
      },
      p: [
        "Pourquoi : un évaluateur lit d’abord la contribution. Si elle décrit une application, l’article ressemble à une publicité, pas à une recherche.",
        "Une contribution répond à la question « que sait-on maintenant que l’on ne savait pas avant ». Une bonne contribution est utile même à ceux qui ne verront jamais votre prototype. Ne formulez pas plus de trois contributions.",
      ],
      rule: "Le test : retirez le nom du prototype de la phrase. Si le sens reste, c’est une contribution. S’il disparaît, c’est la description d’un produit.",
    },
    {
      h: "Étape 1. Trouvez la lacune et posez la RQ",
      figure: {
        kind: "formula",
        title: "Le modèle de RQ, appliqué au cas",
        parts: [
          { label: "Intervention", value: "Une carte explicite des erreurs" },
          { label: "Indicateur", value: "Part de causes manquées" },
          { label: "Qui", value: "Des professeurs de mathématiques" },
          { label: "Conditions", value: "Des solutions en russe" },
          { label: "Référence", value: "Une requête générique à un modèle" },
        ],
      },
      p: [
        "Pourquoi : la question détermine ce que vous mesurez et ce que vous pouvez affirmer. Une question trop large ne peut pas être tranchée avec les données de 12 participants.",
      ],
      list: [
        "La lacune, c’est ce qui manque dans la littérature. Cherchez-la dans les sections Discussion et les limites des articles récents : les auteurs eux-mêmes y écrivent ce qui reste à étudier.",
        "La RQ est la question de recherche : précise, avec une comparaison, et à laquelle vos données peuvent répondre.",
        "La contribution est ce que l’article apporte. Pas plus de trois.",
      ],
      table: {
        head: ["Mauvaise RQ", "Ce qui ne va pas", "Mieux"],
        rows: [
          [
            "Peut-on utiliser l’IA dans l’éducation ?",
            "Beaucoup trop large, et la réponse est évidente",
            "Dans quelle mesure une carte explicite des erreurs typiques modifie-t-elle la part de causes manquées lors de la correction de solutions de mathématiques en russe, par rapport à une requête générique à un modèle ?",
          ],
          [
            "Quel modèle est le meilleur ?",
            "Meilleur pour quoi, et selon quel indicateur ?",
            "Comment l’anonymisation du texte influe-t-elle sur la Precision et le Recall lors de la correction de solutions ?",
          ],
        ],
      },
      rule: "Le HARKing — ajuster l’hypothèse au résultat — est inacceptable. Le protocole daté du M3 montre que la question et les critères sont venus avant les données.",
    },
    {
      h: "Étape 1. Choisissez le type d’article",
      figure: {
        kind: "cards",
        title: "Quel type d’article vous pouvez écrire",
        items: [
          {
            title: "Étude pilote",
            text: "Une première vérification sur un petit échantillon",
            note: "Votre option principale",
          },
          {
            title: "Étude de cas",
            text: "L’analyse d’une mise en œuvre",
            note: "Le contexte compte",
          },
          {
            title: "Méthodologique",
            text: "Une approche et sa première vérification",
            note: "Éducation, sciences humaines",
          },
          {
            title: "Revue de littérature",
            text: "Systématiser les travaux existants",
            note: "Peu de données propres",
          },
        ],
      },
      p: [
        "Pourquoi : le type d’article fixe ce que l’on attend de lui. Une étude pilote n’a pas à prouver un effet, mais elle doit montrer honnêtement ce qui mérite d’être vérifié ensuite.",
      ],
      table: {
        head: ["Type", "De quoi il s’agit", "Quand il convient"],
        rows: [
          [
            "Étude pilote",
            "Une première vérification sur un petit échantillon",
            "Une expérimentation avec 10 à 20 personnes : votre option principale",
          ],
          [
            "Étude de cas",
            "L’analyse détaillée d’une mise en œuvre",
            "Une seule équipe, quand le contexte compte",
          ],
          [
            "Article méthodologique",
            "La description d’une approche et de sa première vérification",
            "Une nouvelle façon de travailler, souvent en éducation et en sciences humaines",
          ],
          [
            "Revue de littérature",
            "Systématiser les travaux sur un thème",
            "Quand vous avez peu de données propres mais beaucoup de littérature",
          ],
        ],
      },
      rule: "Appelez le travail par son nom. 12 participants, c’est une étude pilote, pas une preuve d’efficacité.",
    },
    {
      h: "Étape 2. Cherchez la littérature selon un protocole",
      figure: {
        kind: "funnel",
        title: "Le protocole de recherche dans le cas",
        items: [
          { value: 120, label: "Trouvés par les requêtes" },
          { value: 34, label: "Pertinents d’après le titre" },
          { value: 12, label: "Pertinents d’après le résumé" },
          { value: 10, label: "Lus en entier" },
        ],
      },
      p: [
        "Pourquoi : le protocole montre à un évaluateur que vous n’avez pas choisi uniquement des articles commodes. Il vous permet aussi de refaire la recherche vous-même un mois plus tard.",
        "Tenez un protocole de recherche bibliographique, comme au M1 : où vous avez cherché, avec quelles requêtes, quand, et ce que vous avez trouvé. Cherchez dans Google Scholar, Semantic Scholar et OpenAlex, et pour les travaux en russe dans eLibrary et CyberLeninka. Notez les critères de sélection à l’avance : par exemple, des études empiriques des 5 dernières années sur un matériel comparable.",
      ],
      rule: "Ouvrez et lisez chaque source vous-même. L’IA invente des références et attribue à des articles les conclusions d’autres auteurs.",
    },
    {
      h: "Étape 2. Faites une synthèse plutôt qu’un résumé",
      figure: {
        kind: "matrix",
        title: "Ce qu’ont mesuré les études A, B et C, et ce qui manque",
        head: ["Source", "Temps", "Qualité", "Humains dans la boucle", "Carte des erreurs"],
        rows: [
          { name: "Article A", cells: ["+", "−", "+", "−"] },
          { name: "Article B", cells: ["−", "+", "−", "−"] },
          { name: "Article C", cells: ["−", "−", "+", "?"] },
        ],
        legend:
          "+ étudié · − non étudié · ? pas clair. Les sources sont fictives. La colonne vide « Carte des erreurs » est la lacune.",
      },
      p: [
        "Pourquoi : un résumé avance article par article : « A a fait ceci, B a fait cela ». Une synthèse avance idée par idée : ce que l’on sait, où les études divergent, ce que personne n’a vérifié. Pour cela, il faut un tableau.",
      ],
      table: {
        head: ["Source", "Méthode", "Résultat", "Limite", "Lien avec la RQ"],
        rows: [
          [
            "Article A",
            "Expérience, 40 professeurs",
            "30 % de temps en moins",
            "Textes en anglais ; oublis non mesurés",
            "Pas de données sur la qualité",
          ],
          [
            "Article B",
            "Comparaison de modèles sur un jeu de données",
            "Recall jusqu’à 85 %",
            "Aucun humain impliqué",
            "Pas de lien avec le travail réel",
          ],
          [
            "Article C",
            "Entretiens, 15 professeurs",
            "Méfiance envers les suggestions",
            "Aucune mesure",
            "Explique un écart possible",
          ],
        ],
      },
      example:
        "Les articles A et B montrent que les modèles accélèrent la vérification et trouvent beaucoup d’erreurs, mais ils mesurent soit le temps, soit la qualité, et ignorent la carte des erreurs d’une école donnée. L’effet d’une carte explicite sur les oublis dans le travail d’un professeur n’a pas été étudié.",
    },
    {
      h: "Étape 3. Rendez le résultat reproductible",
      figure: {
        kind: "formula",
        title: "Ce qu’il faut noter pour qu’on puisse refaire l’expérience",
        parts: [
          { label: "Modèle", value: "Nom et version" },
          { label: "Date", value: "Quand il a été lancé" },
          { label: "Prompt", value: "Texte complet" },
          { label: "Données", value: "Un jeu synthétique" },
          { label: "Comparaison", value: "Référence" },
        ],
      },
      p: [
        "Pourquoi : les modèles sont mis à jour en permanence. Sans le nom, la version et la date, votre expérience ne peut pas être refaite, pas même par vous dans six mois.",
      ],
      table: {
        head: ["Notion", "Ce que cela signifie", "Dans le cas du cours"],
        rows: [
          [
            "Reproductibilité",
            "Les données, la procédure et la comparaison sont décrites de façon à pouvoir refaire le travail",
            "Le protocole, les copies synthétiques, le prompt, le nom et la version du modèle, la date",
          ],
          [
            "Référence (baseline)",
            "Le point de comparaison",
            "La correction manuelle et une requête générique à un modèle",
          ],
          [
            "Ablation",
            "Désactiver un composant pour voir sa contribution",
            "Le prototype sans la carte des erreurs",
          ],
          [
            "Grille de codage",
            "Les règles de codage des entretiens",
            "Le thème « méfiance » : définition, exemple, quand ne pas l’appliquer",
          ],
        ],
      },
      rule: "Les modèles sont mis à jour en permanence. Sans le nom, la version et la date, l’expérience ne peut pas être refaite.",
    },
    {
      h: "Étape 3. Planifiez une ablation",
      figure: {
        kind: "bars",
        title: "Ablation dans le cas : Recall sur le jeu de référence, %",
        groups: [
          {
            label: "Configuration",
            bars: [
              { label: "Système complet", value: 90, accent: true },
              { label: "Sans la carte des erreurs", value: 67, accent: true },
              { label: "Sans l’anonymisation", value: 93 },
            ],
          },
        ],
      },
      p: [
        "Pourquoi : si un système composé de plusieurs blocs fonctionne, on ne sait pas quel bloc produit l’effet. Passez le même jeu de référence en désactivant les blocs un par un.",
      ],
      table: {
        head: ["Configuration", "Recall", "Precision", "Conclusion"],
        rows: [
          ["Système complet", "90 %", "84 %", "Le point de comparaison"],
          [
            "Sans la carte des erreurs",
            "67 %",
            "61 %",
            "La carte des erreurs apporte la contribution principale",
          ],
          [
            "Sans l’anonymisation",
            "93 %",
            "85 %",
            "L’anonymisation réduit à peine la qualité, mais elle protège les données",
          ],
        ],
      },
      rule: "Désactivez un seul composant à la fois et utilisez chaque fois le même jeu. Sinon, impossible de savoir quel bloc a fait la différence.",
    },
    {
      h: "Étape 3. Nommez vous-même les menaces à la validité, en premier",
      figure: {
        kind: "cards",
        title: "Quatre menaces à la validité dans le cas",
        items: [
          { title: "Interne", text: "Effet d’apprentissage", note: "Ordre contrebalancé" },
          {
            title: "Externe",
            text: "12 professeurs, données synthétiques",
            note: "Une conclusion pour ce groupe",
          },
          { title: "De construit", text: "Temps ≠ qualité", note: "Un indicateur garde-fou" },
          {
            title: "Statistique",
            text: "Un petit échantillon",
            note: "Un test et de la prudence",
          },
        ],
      },
      p: [
        "Pourquoi : les menaces à la validité sont ce qui a pu fausser le résultat. Si vous les nommez en premier, il est plus difficile pour un évaluateur de les trouver à votre place. Vous en avez déjà traité une bonne partie au M3.",
      ],
      table: {
        head: ["Type", "Question", "Dans le cas du cours", "Ce qui a été fait"],
        rows: [
          [
            "Interne",
            "L’effet vient-il bien du prototype lui-même ?",
            "Effet d’apprentissage",
            "Ordre contrebalancé",
          ],
          [
            "Externe",
            "Peut-on le transposer à d’autres ?",
            "12 professeurs, copies synthétiques",
            "La conclusion est limitée à ce groupe",
          ],
          [
            "De construit",
            "Mesure-t-on bien ce que l’on voulait mesurer ?",
            "Le temps n’est pas la qualité",
            "Un indicateur garde-fou pour les oublis",
          ],
          [
            "Statistique",
            "Y a-t-il assez de données pour la conclusion ?",
            "Un petit échantillon",
            "Un test statistique, des formulations prudentes",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Assemblez un squelette IMRaD à partir des productions du cours",
      figure: {
        kind: "route",
        title: "Un ordre de rédaction commode",
        items: [
          { title: "Méthodes", result: "Ce qui a été fait", tag: "Protocole du M3" },
          { title: "Résultats", result: "Uniquement des faits", tag: "Rapport du M3" },
          { title: "Discussion", result: "Sens et limites", tag: "Analyse, synthèse" },
          { title: "Introduction", result: "Lacune et RQ", tag: "Passeport du M1" },
          { title: "Résumé", result: "Tout en 200 mots", tag: "En dernier" },
        ],
      },
      p: [
        "Pourquoi : Introduction, Méthodes, Résultats et Discussion, c’est la structure standard d’un article empirique. Il est plus simple de ne pas écrire dans cet ordre : Méthodes → Résultats → Discussion → Introduction → résumé.",
      ],
      table: {
        head: ["Section", "À quelle question elle répond", "Ce qu’il faut reprendre du cours"],
        rows: [
          [
            "Introduction",
            "Pourquoi est-ce important, quelle est la lacune, quelle est la RQ ?",
            "Le Passeport du problème, le tableau de synthèse",
          ],
          [
            "Méthodes",
            "Qu’a-t-on fait, et peut-on le refaire ?",
            "Le protocole d’expérimentation, le schéma du prototype",
          ],
          [
            "Résultats",
            "Qu’est-ce qui en est ressorti ? Uniquement des faits",
            "Tableaux et indicateurs, thèmes des entretiens",
          ],
          [
            "Discussion",
            "Qu’est-ce que cela signifie, et où sont les limites de la conclusion ?",
            "L’analyse, les limites, la comparaison avec la littérature",
          ],
        ],
      },
      rule: "Une conclusion qui ne dépasse pas les données : d’abord les faits, ensuite l’interprétation.",
    },
    {
      h: "Étape 4. Utilisez l’IA honnêtement",
      figure: {
        kind: "contrast",
        title: "L’IA dans le travail sur un article",
        bad: "Interdit",
        good: "Autorisé",
        rows: [
          ["Mettre l’IA parmi les auteurs", "Chercher les points faibles de la logique"],
          ["Coller un texte sans le vérifier", "Améliorer le style de votre propre texte"],
          ["Reprendre des références sans les ouvrir", "Suggérer des requêtes de recherche"],
          ["« Améliorer » les données", "Aider à des calculs que vous vérifiez ensuite"],
        ],
      },
      p: [
        "Pourquoi : la position du COPE et de la plupart des éditeurs est que l’IA ne peut pas être auteur, car elle ne répond pas du travail, et que son utilisation doit être déclarée. Lisez les règles de la revue avant de soumettre : elles diffèrent.",
      ],
      table: {
        head: ["Autorisé", "Interdit"],
        rows: [
          ["Trouver les points faibles de la logique et de la structure", "Mettre l’IA parmi les auteurs"],
          [
            "Améliorer le style de votre texte ou le traduire, puis vérifier",
            "Coller un texte généré sans vérification ni déclaration",
          ],
          [
            "Suggérer des requêtes de recherche",
            "Reprendre des références et des citations sans ouvrir la source",
          ],
          [
            "Aider à des calculs que vous revérifierez",
            "Inventer ou « améliorer » des données",
          ],
        ],
      },
      rule: "À la fin de l’article figure une déclaration d’utilisation de l’IA : quel outil, pour quoi faire, et le fait que vous êtes responsable du texte.",
    },
    {
      h: "Étape 5. Choisissez une revue et vérifiez-la",
      figure: {
        kind: "outcomes",
        title: "Où soumettre votre premier article",
        items: [
          {
            title: "Une revue vérifiée",
            text: "Indexée dans Scopus ou WoS, ou sur la liste du Kazakhstan",
            tone: "go",
          },
          {
            title: "Une conférence ou un recueil universitaire",
            text: "Des retours et une première expérience",
            tone: "change",
          },
          {
            title: "Une invitation « en 3 jours »",
            text: "Le signe d’une revue prédatrice",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : payer une revue prédatrice, c’est de l’argent perdu et une tache sur votre CV. Une vérification prend 10 minutes.",
        "Les signes d’une revue prédatrice : publication payante sans véritable évaluation par les pairs, promesse de publier en quelques jours, invitations envoyées en masse par e-mail, un champ thématique qui couvre « tout », pas de contacts ni de comité de rédaction clairs. Les revues détournées sont un danger à part : des sites qui copient une vraie revue.",
      ],
      table: {
        head: ["Ce qu’il faut vérifier", "Où", "Comment"],
        rows: [
          [
            "Indexation",
            "Scopus Sources, Web of Science Master Journal List",
            "Trouvez la revue par son ISSN et allez sur son site par le lien de la liste",
          ],
          [
            "Reconnaissance au Kazakhstan",
            "La liste des publications reconnues par l’organe habilité dans le domaine de la science et de l’enseignement supérieur",
            "Vérifiez la liste en vigueur et les exigences de votre université",
          ],
          [
            "Accès ouvert",
            "DOAJ",
            "La revue figure dans le répertoire, et ses frais sont indiqués ouvertement",
          ],
          [
            "Fiabilité",
            "La liste de contrôle Think. Check. Submit.",
            "Répondez à ses questions avant de soumettre",
          ],
        ],
      },
      rule: "Votre première publication n’a pas à être dans Scopus. Une conférence ou un recueil universitaire vous apportent des retours et de l’expérience.",
      example:
        "En 2017, des chercheurs ont envoyé à 360 revues la candidature d’une scientifique fictive, « Anna O. Szust », pour une place au comité de rédaction. 48 revues l’ont acceptée, la plupart figurant sur des listes de revues prédatrices (Nature, 2017). Une revue prédatrice ne vérifie même pas ses rédacteurs, et encore moins ses articles.",
    },
    {
      h: "Étape 5. Soumettez l’article et répondez aux évaluateurs",
      figure: {
        kind: "chain",
        title: "Le chemin d’un manuscrit après la soumission",
        start: "Soumission",
        end: "Publication",
        items: [
          "Lettre d’accompagnement",
          "Évaluation par les pairs",
          "Lettre de réponse et corrections",
          "Décision du rédacteur",
        ],
      },
      p: [
        "Pourquoi : une évaluation n’est pas un verdict mais une liste de corrections. Presque tous les articles sont renvoyés pour révision, et ce qui compte, c’est une réponse polie et précise à chaque remarque.",
      ],
      list: [
        "Lettre d’accompagnement : ce que vous avez étudié, ce qui est nouveau, pourquoi cette revue.",
        "CRediT est un standard de 14 rôles d’auteur : par exemple, conceptualisation, méthodologie, rédaction. L’IA ne reçoit pas de rôle.",
        "Science ouverte : l’article, les données et le code se renvoient les uns aux autres et sont versionnés. Zenodo attribue un identifiant DOI permanent.",
        "Une lettre de réponse répond à chaque remarque de l’évaluateur et indique la correction. Si vous n’êtes pas d’accord, expliquez poliment pourquoi.",
      ],
    },
    {
      h: "Étape 5. Protéger le résultat avant la publication",
      figure: {
        kind: "stages",
        title: "L’ordre à suivre si le résultat deviendra un produit",
        here: "À décider maintenant",
        current: 0,
        items: [
          { title: "Protection", text: "Une demande de brevet ou un savoir-faire" },
          { title: "Publication", text: "Divulgation publique" },
          { title: "Commercialisation", text: "M5 : produit et subventions" },
        ],
      },
      p: [
        "Pourquoi : un article est une divulgation publique. Si vous prévoyez de commercialiser le résultat, réglez d’abord la question de la protection, et publiez ensuite.",
        "Après une divulgation publique, vous avez 6 mois pour déposer une demande de brevet d’invention (loi du Kazakhstan sur les brevets, art. 6). Les programmes et les algorithmes en tant que tels ne sont pas considérés comme des inventions : parlez-en à l’avance avec le service de valorisation de votre université. Les publications et les titres de protection fonctionnent ensemble : les deux attestent le niveau de maturité d’une technologie.",
      ],
      rule: "L’ordre : protection → publication → commercialisation. Les critères et les conditions au Kazakhstan sont traités à la leçon 18 (M5).",
    },
  ],
  terms: [
    ["Contribution scientifique", "Un savoir nouveau et vérifiable"],
    ["Lacune", "Ce qui manque dans la littérature existante"],
    ["RQ", "Question de recherche (research question)"],
    ["HARKing", "Une hypothèse formulée après les résultats : inacceptable"],
    ["Étude pilote", "Une première vérification sur un petit échantillon"],
    [
      "Synthèse de la littérature",
      "Comparer les études par idées plutôt que les résumer une par une",
    ],
    ["Reproductibilité", "Une description qui permet à quelqu’un d’autre de refaire le travail"],
    ["Ablation", "Vérifier la contribution d’un composant en le désactivant"],
    ["Menaces à la validité", "Ce qui a pu fausser le résultat"],
    ["Grille de codage", "Les règles de codage des entretiens"],
    ["IMRaD", "Introduction, Méthodes, Résultats et Discussion"],
    ["Revue prédatrice", "Publication payante sans véritable évaluation par les pairs"],
    ["Revue détournée", "Un site qui copie une vraie revue"],
    [
      "Lettre de réponse",
      "Une réponse à chaque remarque de l’évaluateur, qui indique la correction",
    ],
    ["CRediT", "Les rôles d’auteur"],
    ["COPE", "Comité d’éthique des publications (Committee on Publication Ethics)"],
  ],
  templates: [
    {
      name: "Formulation de la RQ",
      body: "Comment [intervention] modifie-t-elle [indicateur] chez [qui] dans [conditions] par rapport à [point de comparaison] ?",
    },
    {
      name: "Tableau de synthèse",
      body: "Source | Méthode | Résultat | Limite | Lien avec la RQ",
    },
    {
      name: "Protocole de recherche bibliographique",
      body: "Date | Base (Google Scholar, Semantic Scholar, OpenAlex, eLibrary, CyberLeninka) | Requête | Trouvés | Retenus d’après le titre | D’après le résumé | Lus\nCritères de sélection : [type d’études, années, langue, matériel]",
    },
    {
      name: "Squelette IMRaD",
      body: "Introduction : [importance ; ce que l’on sait ; la lacune ; RQ et contribution]\nMéthodes : [participants ; matériel ; plan ; prototype, modèle et version ; indicateurs ; éthique]\nRésultats : [tableaux ; résultat principal ; échecs ; thèmes des entretiens]\nDiscussion : [réponse à la RQ ; comparaison avec la littérature ; menaces à la validité ; et ensuite]\nÀ la fin : [déclaration sur l’IA ; disponibilité des données ; rôles des auteurs]",
    },
    {
      name: "Déclaration d’utilisation de l’IA",
      body: "Pour préparer ce travail, [outil, version] a été utilisé pour [objectif]. L’auteur a vérifié le résultat, apporté des corrections et assume l’entière responsabilité du contenu de la publication.",
    },
    {
      name: "Lettre de réponse",
      body: "Remarque de l’évaluateur : [citation]\nCe qui a été fait : [correction, ou justification de l’absence de modification]\nOù : [section, page]",
    },
    {
      name: "Prompt : un évaluateur exigeant",
      body: "Tu es un évaluateur exigeant pour une revue scientifique. Voici le squelette de l’article : [texte] et le tableau de synthèse : [tableau].\nTrouve où une conclusion dépasse les données, où la lacune n’est pas justifiée et quelles menaces à la validité ne sont pas nommées. Appuie-toi uniquement sur ce texte et n’invente pas de sources. Ne fais pas d’éloges ; énumère uniquement les problèmes.",
    },
  ],
  practice: {
    title: "Squelette de l’article",
    minutes: 60,
    steps: [
      "Étape 1. Formulez la contribution, la lacune et 1 RQ selon le modèle. (10 min)",
      "Étape 2. Trouvez les 5 premières sources (Google Scholar, Semantic Scholar) et tenez un protocole de recherche. (15 min)",
      "Étape 2. Remplissez pour elles le tableau de synthèse : source | méthode | résultat | limite | lien avec la RQ. (10 min)",
      "Étape 3. Planifiez une ablation : quel composant vous désactiverez et ce que vous comparerez. (5 min)",
      "Étape 4. Rédigez un squelette IMRaD avec 3 à 5 points par section. (15 min)",
      "Étape 5. Choisissez 2 revues et vérifiez-les dans Scopus ou Web of Science et contre les signes de pratiques prédatrices. (5 min)",
    ],
    deliverable:
      "RQ + protocole de recherche + un tableau de synthèse en cours + un plan d’ablation + un squelette IMRaD + une revue choisie.",
  },
  homework: [
    "Étape 2. Portez le nombre de sources à 10, ouvrez chacune vous-même et complétez le tableau de synthèse.",
    "Étape 3. Lancez l’ablation sur le jeu de référence et consignez le résultat dans un tableau.",
    "Étape 4. Rédigez un brouillon de la section Méthodes : l’essentiel figure déjà dans le protocole d’expérimentation.",
  ],
  checklist: [
    "La contribution est formulée comme un savoir nouveau, pas comme la description d’un produit.",
    "La RQ contient une comparaison, et vos données peuvent y répondre.",
    "Au moins 10 sources, chacune ouverte par vous personnellement.",
    "Le tableau de synthèse montre la lacune au lieu de résumer des articles.",
    "Le nom, la version et la date du modèle utilisé sont indiqués.",
    "Les menaces à la validité sont nommées, et la conclusion ne dépasse pas les données.",
    "La revue est vérifiée dans les listes et avec la liste de contrôle, et la déclaration sur l’IA est prête.",
    "Vous avez décidé si le résultat doit être protégé avant la publication.",
  ],
  mistakes: [
    "Décrire le produit au lieu de la contribution : « nous avons construit une application ».",
    "Résumer les articles un par un au lieu de faire une synthèse.",
    "Reprendre des références fournies par l’IA sans les ouvrir.",
    "Modifier la question pour l’ajuster au résultat et la faire passer pour la question initiale.",
    "Appeler une étude pilote avec 12 personnes une preuve d’efficacité.",
    "Ne pas indiquer la version du modèle : l’expérience devient irreproductible.",
    "Payer une revue sans l’avoir vérifiée dans les listes. Mieux vaut aller sur son site par le lien de Scopus : les revues détournées ressemblent aux vraies.",
  ],
  quiz: [
    {
      q: "À quoi sert une ablation ?",
      options: [
        "À accélérer le modèle",
        "À raccourcir l’article",
        "À montrer la contribution d’un composant précis",
      ],
      correct: 2,
      why: "Désactiver un composant montre que l’effet vient de ce composant.",
    },
    {
      q: "Laquelle de ces phrases est une contribution scientifique ?",
      options: [
        "Des règles explicites réduisent la part d’oublis par rapport à une requête générique",
        "Nous avons construit une application pratique pour les professeurs",
        "Le prototype est publié et fonctionne à une adresse",
      ],
      correct: 0,
      why: "Une contribution est un savoir nouveau et vérifiable. Le reste décrit un produit.",
    },
    {
      q: "Quelle question de recherche est la meilleure ?",
      options: [
        "Peut-on utiliser l’IA en droit ?",
        "Comment l’anonymisation du texte influe-t-elle sur le Recall lors de la correction de solutions ?",
        "Quel modèle est le meilleur en ce moment ?",
      ],
      correct: 1,
      why: "La question est précise, avec un indicateur clair, et les données peuvent y répondre.",
    },
    {
      q: "Une hypothèse a été formulée après les résultats et présentée comme l’hypothèse initiale. Comment cela s’appelle-t-il ?",
      options: ["Ablation", "Reproductibilité", "HARKing"],
      correct: 2,
      why: "C’est un ajustement inacceptable. Un protocole daté vous en protège, vous et le lecteur.",
    },
    {
      q: "Quelle section IMRaD explique pourquoi le résultat est tel qu’il est ?",
      options: ["Méthodes", "Discussion", "Résultats"],
      correct: 1,
      why: "Les Résultats ne contiennent que des faits. L’interprétation et les limites vont dans la Discussion.",
    },
    {
      q: "Peut-on mettre l’IA comme coauteur d’un article ?",
      options: [
        "Non : elle ne répond pas du travail, et son utilisation doit être déclarée",
        "Oui, si elle a écrit plus de la moitié du texte",
        "Oui, si la revue ne pose pas la question",
      ],
      correct: 0,
      why: "C’est la position du COPE et de la plupart des éditeurs. La responsabilité reste aux auteurs.",
    },
    {
      q: "Vous recevez une invitation par e-mail : publication en 3 jours, paiement d’avance. Que faites-vous ?",
      options: [
        "Payer tant que l’offre est valable",
        "Demander à une IA si la revue est fiable, puis soumettre",
        "Y voir un signe de pratique prédatrice et vérifier la revue dans les listes",
      ],
      correct: 2,
      why: "Une vraie évaluation par les pairs ne se fait pas en 3 jours, et la revue peut être un clone.",
    },
    {
      q: "Vous voulez un brevet et vous êtes sur le point de soumettre un article. Que faites-vous d’abord ?",
      options: [
        "Régler la question de la protection : après la publication, vous avez 6 mois pour déposer",
        "Publier : on peut obtenir un brevet à tout moment",
        "Cacher les résultats aux évaluateurs",
      ],
      correct: 0,
      why: "Un article est une divulgation publique. Le délai de grâce pour déposer une demande est limité à 6 mois.",
    },
  ],
};
