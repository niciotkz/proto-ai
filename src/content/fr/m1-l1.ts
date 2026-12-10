import type { Lesson } from "../types";

// Version française de la leçon 1 (src/content/m1.ts). Même structure, mêmes nombres et mêmes réponses au quiz.
export const lesson1: Lesson = {
  id: "m1-l1",
  num: 1,
  title: "Le problème professionnel et le CustDev",
  hours: 2,
  goal: "Trouver un problème réel et récurrent d’un spécialiste et le confirmer par des entretiens.",
  outcome:
    "Un tableau de sélection de 3 problèmes, un guide d’entretien et les comptes rendus de 3 entretiens, une chaîne de 5 pourquoi, un énoncé JTBD et une décision écrite : continuer, reformuler ou abandonner.",
  theory: [
    {
      h: "Pourquoi cette leçon : pourquoi les projets n’aboutissent pas",
      figure: {
        kind: "bars",
        title: "Pourquoi les projets ferment",
        caption:
          "Sources : BLS (États-Unis) et CB Insights. Une entreprise pouvait citer plusieurs raisons.",
        groups: [
          {
            label: "Combien d’organisations ferment",
            bars: [
              { label: "La première année", value: 20 },
              { label: "En 5 ans", value: 50, accent: true },
              { label: "Encore actives après 10 ans", value: 35 },
            ],
          },
          {
            label: "Raisons citées de la fermeture",
            bars: [
              { label: "Plus d’argent (généralement la fin)", value: 70 },
              { label: "Mauvaise adéquation produit-marché", value: 43, accent: true },
              { label: "Pas de besoin du marché", value: 42, accent: true },
              { label: "Mauvais timing", value: 29 },
              { label: "Économie unitaire non rentable", value: 19 },
            ],
          },
        ],
      },
      p: [
        "La plupart des nouveaux projets ferment, et souvent pas à cause d’un mauvais code. Une équipe passe des mois à construire un produit, le lance et découvre que les gens n’en ont pas assez besoin pour l’utiliser ou le payer. C’est ce qu’on appelle l’absence de besoin du marché (no market need).",
        "Dans les études de CB Insights, une entreprise pouvait citer plusieurs raisons : la somme des pourcentages dépasse donc 100 %.",
      ],
      table: {
        head: ["Indicateur", "Valeur", "Source et à savoir"],
        rows: [
          [
            "Fermeture la première année",
            "Environ 20 %",
            "BLS, États-Unis : toutes les nouvelles organisations avec salariés, pas seulement les start-up",
          ],
          ["Fermeture en 5 ans", "Environ 50 %", "BLS, États-Unis : mêmes données"],
          [
            "Encore actives après 10 ans",
            "Environ 35 %",
            "BLS : 34,7 % des organisations créées en 2013 étaient encore actives en 2023",
          ],
          [
            "Raison : pas de besoin du marché",
            "42 %",
            "CB Insights, 101 analyses post-mortem de start-up ayant échoué ; la raison n° 1 dans cet échantillon",
          ],
          [
            "Raison : mauvaise adéquation produit-marché",
            "43 %",
            "CB Insights, 2026 : 431 entreprises financées par du capital-risque et ayant échoué ; la cause profonde la plus citée",
          ],
          [
            "Raison : plus d’argent",
            "70 %",
            "Même échantillon : généralement la fin, pas la cause profonde",
          ],
          ["Raison : mauvais timing", "29 %", "Même échantillon"],
          ["Raison : économie unitaire non rentable", "19 %", "Même échantillon"],
        ],
      },
      rule: "On cite souvent « 90 % des start-up meurent », mais ce chiffre n’a pas de source unique et fiable. Dans vos documents, indiquez toujours la source, le pays et l’échantillon.",
      example:
        "Quibi était un service de vidéos courtes pour smartphone. Il a levé 1,75 milliard de dollars, a été lancé en avril 2020 et a annoncé sa fermeture en octobre de la même année. Il a eu 2,6 millions d’installations le premier mois, et en juillet il comptait environ 72 000 abonnés payants (estimation de Sensor Tower). Les raisons étaient multiples, mais l’argent n’a pas pu sauver un produit que les gens ne voulaient pas payer.",
    },
    {
      h: "Ce qu’est le CustDev",
      figure: {
        kind: "stages",
        title: "Les 4 étapes du CustDev selon Steve Blank",
        here: "Vous êtes ici",
        current: 0,
        items: [
          { title: "Découverte client", text: "Les gens ont-ils ce problème ?" },
          { title: "Validation client", text: "Vont-ils l’utiliser ou payer ?" },
          { title: "Création de la clientèle", text: "Comment atteindre le marché plus large ?" },
          { title: "Construction de l’entreprise", text: "Comment devenir une organisation ?" },
        ],
      },
      p: [
        "Le CustDev (customer development, développement client) consiste à tester le problème et la demande auprès de vraies personnes avant d’investir du temps et de l’argent dans le développement. L’approche a été décrite par l’entrepreneur Steve Blank dans The Four Steps to the Epiphany (2005). Son conseil principal : sortez du bâtiment et parlez aux gens.",
        "Blank distingue quatre étapes. Dans cette leçon, vous travaillez sur la première.",
      ],
      list: [
        "Découverte client : les gens ont-ils ce problème ?",
        "Validation client : sont-ils prêts à utiliser une solution ou à la payer ?",
        "Création de la clientèle : comment atteindre le marché plus large ?",
        "Construction de l’entreprise : comment passer d’un projet à une organisation ?",
      ],
      table: {
        head: ["Question", "La méthode habituelle", "Le CustDev"],
        rows: [
          [
            "Par quoi on commence",
            "Par une idée et des fonctionnalités",
            "Par des personnes et leur problème",
          ],
          [
            "Quand on apprend la vérité",
            "Après le lancement, quand l’argent est dépensé",
            "Avant le développement, tant que changer coûte peu",
          ],
          [
            "Ce qui compte comme confirmation",
            "Les compliments et les prévisions",
            "Des cas récents, des chiffres et des tentatives de résoudre le problème",
          ],
          ["Ce que coûte une erreur", "Des mois de travail", "Quelques conversations"],
        ],
      },
      rule: "Le CustDev ne prouve pas qu’un produit va décoller. Il montre à moindre coût ce dont personne n’a besoin.",
    },
    {
      h: "Par où commencer : les 5 étapes de cette leçon",
      figure: {
        kind: "route",
        title: "Le parcours de la leçon",
        items: [
          { title: "3 problèmes chiffrés", result: "3 fiches", tag: "En classe" },
          { title: "Notation et choix", result: "Problème retenu", tag: "En classe" },
          { title: "Questions et invitations", result: "Guide d’entretien", tag: "En classe" },
          {
            title: "3 entretiens de 20 minutes",
            result: "3 comptes rendus",
            tag: "À la maison",
            home: true,
          },
          {
            title: "Cause et décision",
            result: "5 pourquoi, JTBD",
            tag: "À la maison",
            home: true,
          },
        ],
      },
      p: [
        "Dans cette leçon, vous ne construisez encore rien. Vous vérifiez si les gens ont un vrai problème qui mérite un projet. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Quand", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Trouver 3 problèmes et les écrire avec des chiffres",
            "En classe",
            "3 fiches selon la formule",
          ],
          [
            "2",
            "Les noter et en choisir un",
            "En classe",
            "Un tableau de sélection et le problème retenu",
          ],
          [
            "3",
            "Préparer les questions et inviter des personnes en entretien",
            "En classe",
            "Un guide et des invitations envoyées",
          ],
          ["4", "Mener 3 entretiens de 20 minutes", "À la maison", "3 comptes rendus"],
          [
            "5",
            "Trouver la cause et décider de la suite",
            "À la maison",
            "Une chaîne de 5 pourquoi, un JTBD et une décision",
          ],
        ],
      },
      rule: "Passez par toutes les étapes avant de penser à un agent. Pour l’instant, votre travail est d’apprendre la vérité sur le problème, pas de défendre l’idée.",
    },
    {
      h: "Étape 1. Écrivez un problème, pas une idée",
      figure: {
        kind: "formula",
        title: "La formule du problème, avec l’exemple du professeur",
        parts: [
          { label: "Qui", value: "Un professeur de mathématiques" },
          { label: "Situation", value: "Corrige les solutions à la main" },
          { label: "Ce qu’il perd", value: "Du temps" },
          { label: "Combien", value: "40 minutes pour 10 copies" },
          { label: "À quelle fréquence", value: "12 lots par semaine" },
        ],
      },
      p: [
        "Pourquoi : une idée ne se teste pas, mais un problème chiffré, si. Sans chiffres, vous ne saurez pas si la situation s’est améliorée.",
        "Un projet ne commence pas par la technologie, mais par la perte d’une personne précise. « Un agent pour les enseignants » est une idée : on ne sait pas qui en a besoin, ce qu’il corrige ni comment vérifier le résultat. Un problème s’écrit de façon à pouvoir être mesuré.",
      ],
      table: {
        head: ["Idée", "Problème"],
        rows: [
          [
            "Un agent pour les enseignants",
            "Un professeur de mathématiques corrige à la main les solutions écrites des élèves : 40 minutes par lot de 10 copies, 12 lots par semaine",
          ],
          [
            "Un chatbot pour les écoles",
            "Un professeur principal rassemble à la main les réponses des parents depuis trois groupes de discussion : 3 heures par semaine, certaines réponses se perdent",
          ],
          [
            "L’IA pour les RH",
            "Un recruteur lit à la main 100 candidatures par poste : 4 heures par poste, les bons candidats se perdent dans le flux",
          ],
        ],
      },
      rule: "Écrivez le problème selon la formule : qui → dans quelle situation → ce qu’il perd → combien → à quelle fréquence.",
      example:
        "Un professeur de mathématiques (qui) corrige à la main les solutions écrites des élèves (dans quelle situation) et perd du temps (ce qu’il perd) : 40 minutes par lot de 10 copies (combien), 12 lots par semaine (à quelle fréquence).",
    },
    {
      h: "Étape 1. Où trouver 3 problèmes",
      figure: {
        kind: "cards",
        title: "Quatre endroits où se cachent les problèmes",
        items: [
          {
            title: "Votre propre travail",
            text: "Ce que vous avez fait à la main la semaine dernière",
            note: "Un Excel bricolé est un signe de perte",
          },
          {
            title: "Un spécialiste",
            text: "Ce qui a pris le plus de temps",
            note: "Demandez-lui de vous montrer",
          },
          {
            title: "L’observation",
            text: "Une heure à côté d’une personne au travail",
            note: "Vous voyez les pertes auxquelles elle s’est habituée",
          },
          {
            title: "Discussions et offres d’emploi",
            text: "« À la main », « encore », les répétitions dans les annonces",
            note: "Un travail pour lequel on paie des gens",
          },
        ],
      },
      p: [
        "Pourquoi : la première idée semble souvent la meilleure uniquement parce que c’est la vôtre.",
        "Il en faut exactement 3 : avec une seule option, vous n’avez rien à comparer et vous défendrez la toute première idée.",
      ],
      table: {
        head: ["Source", "Que faire"],
        rows: [
          [
            "Votre propre travail",
            "Repensez à la semaine dernière : qu’avez-vous fait à la main, recopié d’un fichier à l’autre, revérifié derrière les autres ?",
          ],
          [
            "Un spécialiste que vous connaissez",
            "Demandez : « Qu’est-ce qui vous a pris le plus de temps la semaine dernière ? Montrez-moi à quoi ça ressemble »",
          ],
          [
            "L’observation",
            "Asseyez-vous une heure à côté de quelqu’un. Les gens s’habituent aux pertes et cessent d’en parler",
          ],
          [
            "Les discussions professionnelles",
            "Cherchez « à la main », « encore », « comment vous faites », « il existe un modèle ? »",
          ],
          [
            "Les offres d’emploi",
            "Une tâche répétée dans des dizaines d’annonces est un travail régulier pour lequel on paie des gens",
          ],
        ],
      },
      rule: "Cherchez les solutions de contournement : un Excel bricolé, une macro, un stagiaire affecté à cette tâche. La personne paie déjà en temps ou en argent, donc la perte est réelle.",
    },
    {
      h: "Étape 2. Notez chaque problème",
      figure: {
        kind: "formula",
        title: "Sélection : 6 critères, de 0 à 2 points chacun",
        caption: "Retenu à partir de 9 sur 12, sans zéro en « Données » ni en « Sécurité ».",
        parts: [
          { label: "Fréquence", value: "0–2" },
          { label: "Coût", value: "0–2" },
          { label: "Structure", value: "0–2" },
          { label: "Données", value: "0–2, pas 0" },
          { label: "Vérifiabilité", value: "0–2" },
          { label: "Sécurité", value: "0–2, pas 0" },
        ],
      },
      p: [
        "Pourquoi : même un vrai problème peut ne pas convenir à un projet de cours : il est trop rare, il n’y a pas de données, ou une erreur est dangereuse. La sélection écarte ces options avant que vous ne passiez du temps en entretiens.",
        "Donnez à chaque problème de 0 à 2 points sur 6 critères et faites la somme. Ainsi, vous choisissez selon des caractéristiques, et non selon votre attachement à l’idée.",
      ],
      table: {
        head: ["Critère", "0", "1", "2"],
        rows: [
          [
            "Fréquence",
            "Moins d’une fois par mois",
            "1 à 3 fois par mois",
            "Chaque semaine ou plus souvent",
          ],
          [
            "Coût",
            "Impossible à chiffrer",
            "Jusqu’à 2 heures par semaine ou des erreurs mineures",
            "2 heures par semaine ou plus, ou des erreurs qui coûtent de l’argent ou de la qualité",
          ],
          [
            "Structure",
            "L’entrée et le résultat changent à chaque fois",
            "L’entrée est claire, le résultat dépend d’une opinion",
            "L’entrée est claire, le résultat est vérifiable",
          ],
          [
            "Données",
            "Pas d’exemples, impossible de les simuler",
            "Seuls des exemples synthétiques sont possibles",
            "On peut obtenir des exemples réels anonymisés",
          ],
          [
            "Vérifiabilité",
            "On ne sait pas ce que « mieux » veut dire",
            "Seulement une mesure indirecte",
            "Un indicateur direct, mesurable dès maintenant",
          ],
          [
            "Sécurité",
            "Une erreur est irréversible : santé, droits, grosses sommes",
            "Une erreur coûte cher, mais c’est une personne qui décide",
            "Une erreur se voit et se corrige facilement",
          ],
        ],
      },
      rule: "Un problème est retenu s’il obtient 9 sur 12 ou plus et n’a aucun zéro en « Données » ni en « Sécurité ». Un zéro dans l’un des deux entraîne le rejet quel que soit le total : sans exemples, le projet ne peut pas être testé, et un agent de cours ne doit pas intervenir là où une erreur est irréversible.",
    },
    {
      h: "Étape 2. Exemple : comment le professeur a choisi un problème",
      figure: {
        kind: "scores",
        title: "Sélection des trois problèmes du professeur",
        max: 12,
        mark: 9,
        markLabel: "Seuil : 9 sur 12, sans zéro en données ni en sécurité",
        items: [
          {
            name: "Correction des solutions écrites",
            score: 10,
            verdict: "On le retient",
            pass: true,
          },
          { name: "Rapport trimestriel", score: 7, verdict: "Trop bas : il faut 9" },
          {
            name: "Prédiction de la note finale",
            score: 3,
            verdict: "Rejeté : zéro en données et en sécurité",
          },
        ],
      },
      p: [
        "Le professeur a écrit 3 problèmes et les a notés. La correction des solutions obtient 1 point en données et en sécurité : les vraies copies contiennent des données d’enfants, nous utilisons donc des copies synthétiques, et une erreur coûte cher, mais la décision reste au professeur.",
      ],
      table: {
        head: [
          "Critère",
          "Correction des solutions écrites",
          "Rapport trimestriel",
          "Prédiction de la note finale",
        ],
        rows: [
          ["Fréquence", "2", "0", "1"],
          ["Coût", "2", "1", "2"],
          ["Structure", "2", "2", "0"],
          ["Données", "1", "1", "0"],
          ["Vérifiabilité", "2", "1", "0"],
          ["Sécurité", "1", "2", "0"],
          [
            "Total",
            "10 — on le retient",
            "7 — trop bas, il faut 9",
            "3 — rejeté : zéro en données et en sécurité",
          ],
        ],
      },
      rule: "Si aucun problème n’atteint 9, cherchez de nouveaux candidats plutôt que de baisser le seuil. Si deux passent, prenez celui dont la perte coûte le plus.",
    },
    {
      h: "Étape 3. Interrogez sur le passé, pas sur l’idée",
      figure: {
        kind: "contrast",
        title: "Une question sur l’idée contre une question sur le passé",
        bad: "Obtient des réponses polies",
        good: "Obtient des faits",
        rows: [
          [
            "« Utiliseriez-vous un agent IA ? »",
            "« Comment avez-vous corrigé les copies la dernière fois ? »",
          ],
          [
            "« Est-ce que ça prend du temps, en général ? »",
            "« Combien de temps a pris la dernière correction ? »",
          ],
          ["« Combien paieriez-vous ? »", "« Qu’avez-vous essayé, et combien cela a-t-il coûté ? »"],
        ],
      },
      p: [
        "Pourquoi : les gens prédisent mal leur propre comportement futur, mais se souviennent bien de ce qu’ils ont fait la semaine dernière. C’est pourquoi le passé donne des faits, et les promesses non.",
        "Le principal danger d’un entretien, c’est la politesse. Parlez de votre idée, et on la félicitera, ce qui ne veut rien dire. The Mom Test (Rob Fitzpatrick) apprend à poser les questions de sorte que même votre mère, qui vous aime, vous et votre idée, dise la vérité.",
      ],
      list: [
        "Parlez de la vie de l’autre, pas de votre idée.",
        "Interrogez sur des cas passés précis, pas sur des opinions ou sur l’avenir.",
        "Écoutez plus que vous ne parlez.",
      ],
      table: {
        head: ["Mauvais", "Ce qui ne va pas", "Bon"],
        rows: [
          [
            "« Utiliseriez-vous un agent IA pour corriger les solutions ? »",
            "Vend l’idée ; la réponse sera polie",
            "« Racontez-moi comment vous avez corrigé les copies la dernière fois »",
          ],
          [
            "« La correction prend-elle généralement beaucoup de temps ? »",
            "Question orientée, et porte sur « généralement »",
            "« Combien de temps a pris la dernière correction ? »",
          ],
          [
            "« Combien paieriez-vous pour cela ? »",
            "Un futur hypothétique",
            "« Qu’avez-vous déjà essayé ? Combien cela a-t-il coûté ? »",
          ],
          [
            "« Est-ce un gros problème ? »",
            "Facile de dire « oui », mais aucun fait",
            "« Que s’est-il passé la dernière fois que vous avez laissé passer une erreur d’un élève ? »",
          ],
        ],
      },
      rule: "Vérifiez chaque question : elle porte sur le passé, n’emploie pas le conditionnel et ne mentionne pas votre idée.",
    },
    {
      h: "Étape 3. Écrivez un guide d’entretien de 20 minutes",
      figure: {
        kind: "timeline",
        title: "Un entretien de 20 minutes",
        unit: "min",
        items: [
          { from: 0, to: 2, label: "Présentation" },
          { from: 2, to: 10, label: "Dernier cas" },
          { from: 10, to: 15, label: "Coût" },
          { from: 15, to: 18, label: "Tentatives de solution" },
          { from: 18, to: 20, label: "Conclusion" },
        ],
      },
      p: [
        "Pourquoi : sans guide, la conversation dérive vers votre idée. L’ordre compte : d’abord un cas précis, puis le coût, puis les tentatives de résoudre le problème.",
        "Invitez ceux qui font le travail eux-mêmes, pas seulement leurs responsables. Le cours demande 3 entretiens. Pour être sûr du problème, il en faut 5 à 7 : arrêtez-vous quand deux conversations de suite n’apportent rien de nouveau. Construisez vos 7 questions à partir du tableau.",
      ],
      table: {
        head: ["Minutes", "Objectif", "Que dire"],
        rows: [
          [
            "0–2",
            "Présentation",
            "« J’étudie comment les [rôle] font [tâche]. Je ne vends rien. Puis-je noter des citations sans nom ni nom d’entreprise ? »",
          ],
          [
            "2–10",
            "Dernier cas",
            "« Racontez-moi la dernière fois que vous avez fait cela. Comment cela a-t-il commencé ? Quelles ont été les étapes ? Où avez-vous bloqué ? »",
          ],
          [
            "10–15",
            "Coût",
            "« Combien de temps cela a-t-il pris ? À quelle fréquence cela arrive-t-il ? Que se passe-t-il en cas d’erreur ? Qui d’autre est impliqué ? »",
          ],
          [
            "15–18",
            "Tentatives de solution",
            "« Qu’avez-vous déjà essayé ? Pourquoi avez-vous abandonné ? Payez-vous pour cela aujourd’hui ? »",
          ],
          [
            "18–20",
            "Conclusion",
            "« Que n’ai-je pas demandé et que j’aurais dû demander ? À qui d’autre devrais-je parler ? Puis-je voir un exemple sans données personnelles ni commerciales ? »",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Menez les entretiens et notez des faits",
      figure: {
        kind: "contrast",
        title: "Ce qui entre dans le compte rendu d’entretien",
        bad: "Supposition",
        good: "Fait",
        rows: [
          [
            "« Les professeurs trouvent ça peu pratique »",
            "« J’y passe presque une heure par lot » — selon ses dires",
          ],
          ["Un chiffre sans indication", "Temps au chronomètre — mesuré"],
          ["Une reformulation avec vos mots", "Une citation mot pour mot entre guillemets"],
          ["La copie d’un élève avec son nom", "Un exemple anonymisé"],
        ],
      },
      p: [
        "Pourquoi : la mémoire remplace vite ce que vous avez entendu par ce que vous vouliez entendre. Le compte rendu sépare les faits des suppositions, et les documents des leçons suivantes reposent dessus.",
        "Remplissez le modèle « Compte rendu d’entretien » selon ces règles. Si la personne glisse vers des opinions, ne discutez pas : le tableau montre comment la ramener à un cas précis.",
      ],
      list: [
        "Les citations sont notées mot pour mot entre guillemets, les conclusions sur une ligne à part. Mélangez-les, et dans une semaine vous ne distinguerez plus un fait de votre supposition.",
        "Indiquez la nature des chiffres : « selon ses dires » ou « mesuré ». Les gens estiment souvent mal leur propre temps : dans la leçon 3, vous vérifierez l’estimation par une mesure.",
        "Remplissez le compte rendu juste après la conversation, tant que vous vous souvenez des détails.",
        "Ne prenez ni noms, ni détails, ni documents contenant des données personnelles. Si vous avez besoin d’un exemple, demandez-en un anonymisé.",
      ],
      table: {
        head: ["La personne dit", "Vous répondez"],
        rows: [
          ["« Super idée ! »", "« Merci. Et comment l’avez-vous résolu la dernière fois ? »"],
          [
            "« D’habitude, je… », « toujours », « jamais »",
            "« Pensez au dernier cas. C’était quand ? »",
          ],
          [
            "« Je l’achèterais sans hésiter »",
            "« Qu’avez-vous déjà fait pour le résoudre ? Avez-vous payé pour cela ? »",
          ],
          [
            "« Il faudrait telle fonctionnalité »",
            "« Pourquoi en avez-vous besoin ? Comment faites-vous sans aujourd’hui ? »",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Trouvez la cause : les 5 pourquoi",
      figure: {
        kind: "chain",
        title: "De la plainte à la cause",
        start: "Symptôme : la correction prend 40 minutes",
        end: "Cause",
        items: [
          "Chaque solution est lue étape par étape à la main",
          "La vérification automatique ne voit qu’une réponse fausse",
          "La cause de l’erreur compte, et le corrigé ne distingue pas les causes",
          "La carte des erreurs typiques n’est écrite nulle part",
          "Personne n’en est responsable",
        ],
      },
      p: [
        "Pourquoi : si vous traitez le symptôme, l’agent automatisera la mauvaise chose. La cause montre ce qui doit vraiment changer, et parfois il s’avère que l’IA n’est pas du tout nécessaire.",
        "Une plainte est un symptôme. Continuez à demander « pourquoi ? » jusqu’à atteindre une cause sur laquelle vous pouvez agir. Cinq est un repère : parfois trois suffisent. Appuyez chaque réponse sur un fait. S’il y a plusieurs causes, faites des chaînes séparées.",
      ],
      table: {
        head: ["Question", "Réponse", "Comment nous le savons"],
        rows: [
          [
            "Pourquoi la correction prend-elle 40 minutes ?",
            "Chaque solution est lue étape par étape à la main, à côté d’une solution modèle",
            "Entretiens 1, 2, 3",
          ],
          [
            "Pourquoi à la main ?",
            "Les élèves résolvent à leur façon, et la vérification automatique ne signale qu’une réponse fausse sans montrer où le raisonnement s’est cassé",
            "Entretien 2, un exemple a été montré",
          ],
          [
            "Pourquoi ne pas simplement marquer les réponses fausses ?",
            "C’est la cause de l’erreur qui compte, pas seulement la réponse ; une vérification par corrigé ne les distingue pas",
            "Entretiens 1, 3",
          ],
          [
            "Pourquoi ne pas corriger seulement les copies faibles ?",
            "La carte des erreurs typiques n’est écrite nulle part ; elle est dans la tête d’un méthodologue expérimenté",
            "Entretien 3",
          ],
          [
            "Pourquoi la carte n’est-elle pas écrite ?",
            "Personne n’en est responsable",
            "Entretien 3",
          ],
        ],
      },
      rule: "Une chaîne qui se termine par « l’employé est négligent » n’est pas finie. Demandez pourquoi le processus le permet.",
      example:
        "Cette chaîne a deux causes profondes : la carte des erreurs typiques n’est pas écrite, et il n’existe pas d’outil qui analyse le raisonnement étape par étape. La première se résout sans aucune IA. De telles découvertes sont une partie normale et précieuse de la recherche.",
    },
    {
      h: "Étape 5. Formulez la tâche que la personne veut accomplir (JTBD)",
      figure: {
        kind: "formula",
        title: "Le JTBD du professeur du cas",
        caption:
          "Cette phrase ne contient aucune solution : ni agent, ni IA — seulement la situation, l’action et le résultat.",
        parts: [
          { label: "Quand", value: "Je reçois des solutions écrites" },
          {
            label: "Je veux",
            value: "Voir tout de suite où et pourquoi le raisonnement s’est cassé",
          },
          { label: "Pour", value: "Donner l’étape suivante le jour même" },
        ],
      },
      p: [
        "Pourquoi : les gens ont besoin d’un résultat, pas d’un outil. Formuler la tâche vous garde centré sur l’objectif de la personne, pas sur les fonctionnalités du produit.",
        "Le JTBD (jobs to be done, les tâches à accomplir) est une phrase sur ce que la personne cherche vraiment à obtenir. Votre solution n’y figure pas. La phrase suit le modèle : « Quand [situation], je veux [action], pour [résultat]. »",
      ],
      example:
        "Le JTBD du cas est : « Quand je reçois des solutions écrites, je veux voir tout de suite où et pourquoi le raisonnement de chaque élève s’est cassé, pour lui donner l’étape suivante le jour même et ne pas laisser passer une incompréhension. »",
    },
    {
      h: "Étape 5. Décidez de la suite",
      figure: {
        kind: "outcomes",
        title: "Trois décisions possibles",
        items: [
          {
            title: "Continuer",
            text: "2 sur 3 ont décrit le problème d’eux-mêmes, avec un cas récent et des chiffres",
            tone: "go",
          },
          {
            title: "Reformuler",
            text: "La perte est réelle, mais c’est une autre étape, un autre rôle ou une autre cause qui pose problème",
            tone: "change",
          },
          {
            title: "Abandonner",
            text: "Pas de cas, pas de chiffres : « peu pratique, mais supportable »",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : une recherche n’a de valeur que si elle peut changer le plan. Des conditions décrites à l’avance vous empêchent de plier la conclusion à votre idée préférée.",
      ],
      table: {
        head: ["Décision", "Ce que vous avez entendu"],
        rows: [
          [
            "Continuer",
            "Au moins 2 sur 3 ont décrit le problème d’eux-mêmes, se sont souvenus d’un cas récent, ont donné des chiffres et ont raconté comment ils le contournent aujourd’hui",
          ],
          [
            "Reformuler",
            "La perte est réelle mais différente : c’est une autre étape, un autre rôle ou une autre cause qui pose problème",
          ],
          [
            "Abandonner",
            "Pas de cas récent, pas de chiffres, personne n’a essayé de changer quoi que ce soit : « oui, c’est peu pratique, mais supportable »",
          ],
        ],
      },
      rule: "3 entretiens ne prouvent pas la demande. Ils vérifient que le problème n’est pas inventé. Abandonner est un bon résultat : vous ne passerez pas le cours sur un produit dont personne n’a besoin.",
    },
    {
      h: "Ce qui peut aussi aider",
      p: [
        "Ces méthodes sont facultatives dans la leçon 1. Utilisez-les si les entretiens n’ont pas donné une image claire.",
      ],
      table: {
        head: ["Méthode", "Quand", "Ce que vous obtenez"],
        rows: [
          [
            "Observation",
            "Le processus est difficile à décrire avec des mots",
            "Les vraies étapes et les pertes dont les gens ne parlent pas",
          ],
          [
            "Carte du processus actuel (as-is)",
            "Après 2 ou 3 entretiens",
            "Étapes, transmissions, attentes et erreurs : vous voyez exactement où se perd le temps",
          ],
          [
            "Questionnaire",
            "Seulement après les entretiens",
            "L’ampleur : combien de personnes y sont confrontées. Un questionnaire ne révèle pas les causes",
          ],
        ],
      },
      rule: "Un chat IA peut repérer les questions hypothétiques dans votre guide, mais il ne remplace pas de vraies personnes : les réponses d’un « répondant synthétique » ne comptent pas comme des entretiens. Ne collez les citations et les documents des répondants dans un chat qu’après les avoir anonymisés.",
    },
  ],
  terms: [
    [
      "CustDev",
      "Tester le problème et le besoin auprès de vraies personnes avant le développement",
    ],
    [
      "Problème professionnel",
      "Une perte récurrente de temps, d’argent ou de qualité pour un spécialiste précis",
    ],
    ["The Mom Test", "Interroger sur le comportement passé de la personne, pas sur votre idée"],
    [
      "Solution de contournement",
      "Un Excel bricolé, une macro ou un stagiaire au lieu d’un outil prêt à l’emploi ; signe d’une perte réelle",
    ],
    [
      "Critère d’arrêt",
      "Un zéro en « Données » ou en « Sécurité » exclut un candidat quel que soit le total",
    ],
    [
      "Carte du processus actuel (as-is)",
      "Comment le travail se fait aujourd’hui : étapes, transmissions, attentes, erreurs",
    ],
    [
      "5 pourquoi",
      "Demander « pourquoi ? » à la suite jusqu’à atteindre une cause sur laquelle on peut agir",
    ],
    ["JTBD", "La « tâche » pour laquelle une personne « embauche » une solution"],
    ["No market need", "Absence de besoin — une raison fréquente de fermeture des start-up"],
  ],
  templates: [
    { name: "JTBD", body: "Quand [situation], je veux [action], pour [résultat]" },
    {
      name: "Invitation à un entretien",
      body: "Bonjour [prénom] ! J’étudie comment les [rôle] font [tâche]. Je ne vends rien : j’ai besoin de votre expérience. Auriez-vous 20 minutes cette semaine ? Les questions portent uniquement sur votre façon de travailler aujourd’hui. Je ne noterai ni les noms ni le nom de l’entreprise.",
    },
    {
      name: "Compte rendu d’entretien",
      body: "Répondant : [rôle, expérience, sans nom]\nDate : [date]\nDernier cas : [quand, ce qui s’est passé]\nÉtapes : [comment il a procédé]\nTemps : [chiffre, selon ses dires]\nFréquence : [fois par semaine]\nCoût d’une erreur : [ce qui se passe]\nCe qu’il a essayé : [outils, pourquoi il a abandonné]\nCitations : [au moins 2, mot pour mot]\nMa conclusion : [séparée des faits]",
    },
    {
      name: "Prompt : vérifier les questions d’entretien",
      body: "Tu es un chercheur qui connaît The Mom Test. Vérifie mes questions d’entretien. Pour chacune, indique si elle porte sur l’expérience passée et si elle contient une formulation orientée, une hypothèse ou une mention de la solution. Réécris les mauvaises questions.\nQuestions : [liste]",
    },
  ],
  practice: {
    title: "Sélection des problèmes et préparation des entretiens",
    minutes: 60,
    steps: [
      "Étape 1. Écrivez 3 problèmes selon la formule : qui → dans quelle situation → ce qu’il perd → combien → à quelle fréquence. S’il n’y a pas de chiffre exact, mettez votre estimation et signalez-la. (10 min)",
      "Étape 2. Notez chaque problème sur 6 critères, calculez le total, appliquez le critère d’arrêt et choisissez un problème retenu avec 9 points ou plus. (15 min)",
      "Étape 3. Écrivez un guide de 7 questions. Vérifiez chacune : elle porte sur le passé, n’emploie pas le conditionnel et ne mentionne pas votre idée. (15 min)",
      "Étape 3. Faites un entretien d’essai de 8 minutes avec un partenaire : il note les mauvaises questions et les moments où vous parlez de l’idée. Corrigez le guide. Pas de partenaire ? Vérifiez les questions avec le prompt des modèles. (15 min)",
      "Étape 3. Envoyez des invitations à au moins 5 personnes qui font ce travail elles-mêmes : tout le monde ne répondra pas, et il vous faut 3 rencontres. (5 min)",
    ],
    deliverable: "Un tableau de sélection, un guide d’entretien et des invitations envoyées.",
  },
  homework: [
    "Étape 4. Avant la leçon 2, menez 3 entretiens de 20 minutes : la fiche du problème repose dessus. Remplissez le compte rendu juste après chaque conversation.",
    "Étape 5. Construisez une chaîne de 5 pourquoi pour la plainte la plus fréquente et appuyez chaque maillon sur un fait.",
    "Étape 5. Formulez la tâche de l’utilisateur au format JTBD.",
    "Étape 5. Prenez une décision : continuer, reformuler ou abandonner. Appuyez-la sur des citations.",
  ],
  checklist: [
    "Chacun des 3 problèmes est écrit selon la formule et contient un chiffre.",
    "Le problème retenu a 9 points ou plus et aucun zéro en « Données » ni en « Sécurité ».",
    "Les questions du guide n’emploient pas le conditionnel ni les mots « agent » ou « IA ».",
    "Les entretiens ont été menés avec des personnes qui font ce travail elles-mêmes.",
    "Chaque compte rendu contient le dernier cas, le temps, le coût d’une erreur et au moins 2 citations mot pour mot.",
    "La chaîne de 5 pourquoi se termine par une cause dans le processus, pas dans une personne.",
    "La décision est écrite et repose sur des faits issus des entretiens.",
  ],
  mistakes: [
    "Commencer par la technologie : « Je veux construire un agent GPT ». Écrivez d’abord la perte selon la formule.",
    "Présenter l’idée au début de la conversation. Ensuite, vous entendez de la politesse, pas des faits.",
    "Prendre les compliments et les « je l’achèterais » pour une confirmation. La confirmation, ce sont un cas récent, des chiffres et des tentatives de résoudre le problème.",
    "N’interroger que des amis ou que des responsables. Cherchez ceux qui font le travail eux-mêmes.",
    "Choisir un problème sans moyen d’obtenir des données. Il ne pourra être testé ni en tests ni lors de l’expérimentation.",
  ],
  quiz: [
    {
      q: "Quelle question respecte le Mom Test ?",
      options: [
        "Considérez-vous la correction manuelle des copies comme un gros problème ?",
        "Achèteriez-vous un service qui corrige les copies à votre place ?",
        "Comment avez-vous corrigé les copies la dernière fois, et combien de temps cela a-t-il pris ?",
      ],
      correct: 2,
      why: "Une question sur un cas passé précis donne un fait. Les autres options recueillent des opinions et des promesses.",
    },
    {
      q: "La personne interrogée dit : « Super idée, je l’utiliserais sans hésiter. » Que faites-vous ?",
      options: [
        "Je demande ce qu’elle a déjà fait pour résoudre cette tâche et si elle a payé pour cela",
        "Je note la réponse comme une confirmation de la demande",
        "J’en dis plus sur l’idée pour renforcer son intérêt",
      ],
      correct: 0,
      why: "Les compliments et les promesses ne sont pas des données. Revenez à ce que la personne a déjà fait.",
    },
    {
      q: "Un problème a obtenu 10 sur 12, mais il a 0 en « Sécurité ». Que faites-vous ?",
      options: [
        "Je le retiens : le total dépasse le seuil",
        "Je l’abandonne : c’est un critère d’arrêt",
        "Je le retiens et je change la note en 1",
      ],
      correct: 1,
      why: "Un zéro en sécurité signifie qu’une erreur est irréversible. Un total élevé ne compense pas cela.",
    },
    {
      q: "Après 3 entretiens, tout le monde convient que c’est « peu pratique », mais personne ne se souvient d’un cas récent ni n’a essayé de changer quoi que ce soit. Quelle est la décision ?",
      options: [
        "Abandonner ce problème ou chercher une autre perte",
        "Continuer : les trois sont d’accord",
        "Lancer un questionnaire et confirmer le résultat par un chiffre",
      ],
      correct: 0,
      why: "Pas de cas, pas de chiffres et pas de tentatives de solution : la perte n’est pas si importante. Un questionnaire n’y changera rien.",
    },
    {
      q: "La chaîne de 5 pourquoi s’est terminée par « l’employé est négligent ». Et ensuite ?",
      options: [
        "Je la note comme cause profonde",
        "J’arrête : cinq questions ont été posées",
        "Je demande pourquoi le processus permet une telle erreur",
      ],
      correct: 2,
      why: "Une cause située dans une personne se corrige rarement. Cherchez ce qui, dans le processus, laisse l’erreur se produire et passer inaperçue.",
    },
    {
      q: "Quand un questionnaire est-il approprié ?",
      options: [
        "Avant les entretiens, pour comprendre quoi demander",
        "Après les entretiens, pour estimer l’ampleur",
        "À la place des entretiens, car il y aura plus de réponses",
      ],
      correct: 1,
      why: "Un questionnaire montre combien de personnes sont confrontées au problème, mais ne révèle pas les causes. Ses questions viennent des entretiens.",
    },
  ],
};
