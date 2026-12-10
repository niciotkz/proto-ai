import type { Lesson } from "../types";

// Version française de la leçon 3 (src/content/m1.ts). Même structure, mêmes nombres et mêmes réponses au quiz.
export const lesson3: Lesson = {
  id: "m1-l3",
  num: 3,
  title: "Nouveauté, droits et hypothèse",
  hours: 2,
  goal: "Formuler une nouveauté vérifiable et une hypothèse avec une valeur de référence et un critère d’échec.",
  outcome:
    "Une déclaration de nouveauté, une hypothèse, un tableau d’indicateurs — un Passeport du problème complet (10 points).",
  theory: [
    {
      h: "Pourquoi cette leçon : distinguer les preuves des belles paroles",
      figure: {
        kind: "bars",
        title: "100 études de psychologie ont été répétées",
        caption:
          "Open Science Collaboration, Science, 2015. Part des études avec un résultat statistiquement significatif.",
        groups: [
          {
            label: "Résultat significatif",
            bars: [
              { label: "Dans les études originales", value: 97 },
              { label: "Dans les réplications", value: 36, accent: true },
            ],
          },
        ],
      },
      p: [
        "Vous avez déjà un problème et une carte des analogues. Il faut maintenant répondre à trois questions : en quoi vous différez vraiment, à qui appartient le résultat, et comment vous saurez que la solution a fonctionné. Sans chiffres écrits à l’avance, presque n’importe quel résultat peut être présenté comme un succès.",
        "Ce n’est pas seulement un problème de start-up. Le projet Open Science Collaboration (Science, 2015) a répété 100 études de psychologie : les études originales avaient un résultat statistiquement significatif dans 97 % des cas, les réplications dans seulement 36 %. Les raisons varient, mais la leçon est la même : un résultat impressionnant n’est pas encore une preuve.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "« Nous sommes uniques »",
            "La différence ne peut être ni montrée ni vérifiée",
            "Trois vérifications de la nouveauté",
          ],
          [
            "On pense aux droits à la fin",
            "Avant la soutenance ou un contrat, on découvre que le code ou les données ne peuvent pas être utilisés",
            "3 lignes sur les droits",
          ],
          [
            "Pas de point de départ",
            "« C’est plus rapide », mais personne ne sait comment c’était avant",
            "Une mesure de référence",
          ],
          [
            "Une chose s’améliore aux dépens d’une autre",
            "Le chiffre monte pendant que la qualité baisse",
            "Indicateur principal et indicateurs garde-fous",
          ],
          [
            "La conclusion a été ajustée au résultat",
            "L’hypothèse est reformulée après l’expérience",
            "Un critère d’échec écrit à l’avance",
          ],
        ],
      },
      rule: "Un chiffre écrit avant l’expérience est plus honnête qu’un chiffre expliqué après.",
      example:
        "Wells Fargo : des objectifs de vente très durs ont été imposés aux employés, qui ont commencé à ouvrir des comptes en secret, sans le consentement des clients. En 2016, les régulateurs américains ont infligé à la banque une amende de 185 millions de dollars. Plus de 2 millions de comptes et de cartes ont pu être ouverts sans autorisation ; environ 5 300 employés ont été licenciés. Le chiffre des ventes augmentait pendant que les clients en pâtissaient : voilà ce qui arrive quand un seul chiffre compte.",
    },
    {
      h: "Ce que sont la nouveauté, les droits, la valeur de référence et l’hypothèse",
      figure: {
        kind: "formula",
        title: "De quoi se compose la preuve",
        parts: [
          { label: "Nouveauté", value: "En quoi vous différez" },
          { label: "Droits", value: "Ce que vous pouvez utiliser" },
          { label: "Valeur de référence", value: "Comment c’est aujourd’hui" },
          { label: "Hypothèse", value: "Ce qui va changer et pourquoi" },
          { label: "Critère d’échec", value: "Quand nous reconnaissons une erreur" },
          { label: "Passeport du problème", value: "Tout dans un document" },
        ],
      },
      p: [
        "Cette leçon introduit plusieurs notions nouvelles. Toutes répondent à une même question : comment prouver que votre solution est différente et qu’elle aide vraiment.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Nouveauté du cours",
            "Une différence justifiée par rapport aux analogues trouvés",
            "Montre pourquoi les gens devraient changer leur façon habituelle de faire",
          ],
          [
            "Droits sur le résultat",
            "À qui appartiennent le code et les données, et ce qui peut être utilisé",
            "Écarte les risques avant une publication ou un contrat",
          ],
          ["Indicateur", "Une grandeur mesurable", "Transforme « mieux » en chiffre"],
          [
            "Valeur de référence",
            "La valeur de l’indicateur avant votre solution",
            "Donne un point de départ",
          ],
          [
            "Hypothèse",
            "Une affirmation vérifiable : ce qui va changer et pourquoi",
            "Transforme un espoir en expérience",
          ],
          [
            "Critère d’échec",
            "Le seuil à partir duquel vous reconnaissez vous être trompé",
            "Vous empêche d’ajuster la conclusion",
          ],
          [
            "Passeport du problème",
            "Le document final du module, 1 à 2 pages",
            "Rassemble les preuves ; 10 points",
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
          { title: "En quoi vous différez", result: "Déclaration de nouveauté", tag: "20 min" },
          { title: "À qui appartient le résultat", result: "3 lignes sur les droits", tag: "5 min" },
          {
            title: "Comment le travail se fait aujourd’hui",
            result: "Mesure de référence",
            tag: "15 min",
          },
          {
            title: "Chiffres et condition d’échec",
            result: "Hypothèse et indicateurs",
            tag: "10 min",
          },
          { title: "Tout dans un document", result: "Brouillon du Passeport", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous transformez l’espace blanc en une promesse vérifiable et rassemblez le document final du module. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Trouver et écrire en quoi vous différez",
            "20 minutes",
            "Une déclaration de nouveauté",
          ],
          [
            "2",
            "Établir à qui appartient le résultat et ce qui peut être utilisé",
            "5 minutes",
            "3 lignes sur les droits",
          ],
          [
            "3",
            "Préparer la mesure de la façon dont le travail se fait aujourd’hui",
            "15 minutes",
            "Une mesure de référence préparée",
          ],
          [
            "4",
            "Écrire une hypothèse chiffrée et la condition dans laquelle elle est fausse",
            "10 minutes",
            "Une hypothèse et un tableau d’indicateurs",
          ],
          [
            "5",
            "Rassembler le tout dans un document",
            "10 minutes",
            "Un brouillon du Passeport du problème",
          ],
        ],
      },
      rule: "À la maison, vous ferez la mesure, affinerez les chiffres et rendrez le Passeport : 10 points, semaine 2.",
    },
    {
      h: "Étape 1. Comprenez ce qui compte comme nouveauté",
      figure: {
        kind: "venn",
        title: "La nouveauté est là où trois vérifications sont réussies",
        center: "Nouveauté",
        items: [
          { title: "Différence", text: "La matrice montre quels analogues ne le font pas" },
          { title: "Importance", text: "Au moins 2 répondants l’ont jugée importante" },
          {
            title: "Vérifiabilité",
            text: "Elle peut être mesurée ou montrée lors de l’expérimentation du M3",
          },
        ],
      },
      p: [
        "Pourquoi : les mots « unique » et « innovant » ne prouvent rien. La nouveauté explique pourquoi une personne devrait changer sa façon habituelle de faire.",
        "Ce n’est pas une découverte mondiale, mais une différence justifiée et vérifiable par rapport aux analogues. Elle doit réussir 3 vérifications :",
      ],
      list: [
        "Différence : votre matrice montre quels analogues ne font pas cela.",
        "Importance : au moins 2 répondants l’ont jugée importante.",
        "Vérifiabilité : elle peut être mesurée ou montrée lors de l’expérimentation du M3.",
      ],
      table: {
        head: ["Ce n’est pas de la nouveauté", "Pourquoi"],
        rows: [
          ["« Nous utilisons un réseau de neurones »", "C’est un moyen, et presque tout le monde l’utilise"],
          [
            "« Une interface pratique »",
            "On ne sait pas ce qui est plus pratique exactement, ni de combien",
          ],
          [
            "« Le premier au monde »",
            "Impossible à prouver : vous ne connaissez que ce que vous avez trouvé",
          ],
          [
            "« Plus précis que les analogues »",
            "Sans chiffres ni base de comparaison, ce ne sont que des mots",
          ],
        ],
      },
    },
    {
      h: "Étape 1. Choisissez le type de nouveauté",
      figure: {
        kind: "contrast",
        title: "Un type de nouveauté au lieu de grands mots",
        bad: "Sonne fort",
        good: "Type de nouveauté dans le cas",
        rows: [
          [
            "« Nous utilisons un réseau de neurones »",
            "Nouvelle méthode : un agent critique revérifie la cause de l’erreur",
          ],
          [
            "« Le premier au monde »",
            "Nouvelle contrainte : le modèle ne reçoit ni noms ni classes",
          ],
          [
            "« Plus précis que les analogues »",
            "Nouvelle qualité : moins d’oublis, une mesure est nécessaire",
          ],
          [
            "« Tout-en-un »",
            "Nouvelle combinaison : analyse pas à pas + carte des erreurs + anonymisation",
          ],
        ],
      },
      p: [
        "Pourquoi : le type montre en quoi consiste exactement la différence et suggère comment la vérifier. Une nouvelle combinaison ne se vérifie pas comme une nouvelle qualité.",
        "En général, 1 ou 2 types suffisent. Choisissez ceux qui découlent de votre espace blanc, pas ceux qui sonnent le plus fort.",
      ],
      table: {
        head: ["Type", "En quoi consiste la différence", "Exemple"],
        rows: [
          [
            "Nouveau domaine",
            "Une méthode connue dans un secteur où elle n’est pas utilisée",
            "Analyse pas à pas du raisonnement — pour les problèmes de physique et de chimie",
          ],
          [
            "Nouvelle combinaison",
            "Un ensemble que les analogues n’ont pas",
            "Analyse pas à pas du raisonnement + carte des erreurs + anonymisation",
          ],
          [
            "Nouveau segment",
            "Un groupe non servi : langue, région, taille",
            "Des solutions en russe et en kazakh pour les écoles sans méthodologue",
          ],
          [
            "Nouvelle méthode",
            "Une autre façon de traiter",
            "Un agent trouve l’erreur, un agent critique revérifie sa cause",
          ],
          [
            "Nouvelle qualité",
            "Nettement meilleur sur un critère mesurable",
            "Moins d’oublis dans le même temps ; une mesure est nécessaire",
          ],
          [
            "Nouvelle contrainte",
            "Fonctionne là où les analogues ne peuvent pas",
            "Le modèle ne reçoit ni les noms ni les classes des élèves",
          ],
        ],
      },
    },
    {
      h: "Étape 1. Rédigez la déclaration de nouveauté",
      figure: {
        kind: "formula",
        title: "La formule de la déclaration de nouveauté",
        parts: [
          { label: "De qui nous différons", value: "Correction manuelle et chats IA" },
          {
            label: "Notre solution",
            value: "Trouve la cause grâce à la carte des erreurs, sans noms",
          },
          { label: "Ce que cela apporte", value: "La correction prend moins de temps" },
          { label: "Ce qui le confirme", value: "Matrice, journal, mesure dans le M3" },
        ],
      },
      p: [
        "Pourquoi : la déclaration vous oblige à relier la différence à un effet et à des preuves. Si vous ne parvenez pas à les relier, il n’y a pas encore de nouveauté.",
        "Pour l’instant, la nouveauté est seulement affirmée. La preuve comporte trois parties, et la dernière n’apparaît que dans le M3.",
      ],
      list: [
        "Le journal de recherche montre que vous avez cherché honnêtement.",
        "La matrice montre la différence avec les analogues trouvés.",
        "La mesure lors de l’expérimentation montre que la différence a un effet.",
      ],
      rule: "Écrivez « parmi les analogues trouvés », pas « dans le monde entier ».",
      example:
        "« Contrairement à la correction manuelle et aux chats IA généralistes, notre solution identifie la cause d’une erreur grâce à la carte des erreurs typiques et n’envoie au modèle que du texte anonymisé, sans noms ni classes, ce qui permet de réduire le temps de correction sans divulguer les données des élèves ; c’est ce que confirment une matrice de 6 analogues et un journal de recherche, et une mesure lors de l’expérimentation le vérifiera. »",
    },
    {
      h: "Étape 2. Réglez la question des droits",
      figure: {
        kind: "contrast",
        title: "Les droits : ce qui est risqué et que faire",
        bad: "Risque",
        good: "Que faire maintenant",
        rows: [
          [
            "Règles et prompts dans un dépôt public",
            "Garder le savoir-faire dans un dépôt privé",
          ],
          [
            "Une bibliothèque GPL dans un produit fermé",
            "Une liste des composants avec leurs licences",
          ],
          [
            "Parlé d’une invention avant le dépôt",
            "D’abord une consultation, ensuite une présentation",
          ],
          ["On ne sait pas qui a fait quoi", "L’historique Git et un journal du travail avec l’IA"],
        ],
      },
      p: [
        "Pourquoi : le code, les données et le résultat du travail avec l’IA peuvent ne pas vous appartenir ou être soumis à des conditions. Il coûte moins cher de découvrir ces limites maintenant qu’après une publication ou avant un contrat.",
        "La question des droits se règle plus facilement maintenant qu’à la soutenance ou avant le premier contrat. Voici les normes du Kazakhstan en vigueur en novembre 2026 : les lois « Sur le droit d’auteur et les droits voisins », « Sur l’intelligence artificielle » et la Loi sur les brevets. C’est un repère, pas un conseil juridique.",
      ],
      table: {
        head: ["Quoi", "Comment ça marche", "Que faire"],
        rows: [
          [
            "Idée et méthode",
            "Le droit d’auteur ne les couvre pas (loi sur le droit d’auteur, art. 6)",
            "Protégez la réalisation, les données et l’expérience, pas l’idée",
          ],
          [
            "Programme et base de données",
            "Le droit naît à leur création ; aucun enregistrement n’est nécessaire (ibid., art. 7, 9). On peut les inscrire au registre d’État de façon volontaire",
            "Conservez l’historique Git : il montre qui a créé le code et quand",
          ],
          [
            "Résultat du travail avec l’IA",
            "Protégé seulement si une personne a apporté une contribution créative ; les prompts créatifs sont aussi protégés (loi sur l’IA, art. 23). La pratique est encore en formation",
            "Tenez un journal : ce que vous avez décidé, ce que l’agent a généré, ce que vous avez vérifié et modifié",
          ],
          [
            "Œuvre de service",
            "Si elle relève de vos fonctions ou d’une commande de l’employeur, les droits patrimoniaux appartiennent à l’employeur, sauf disposition contraire du contrat (loi sur le droit d’auteur, art. 14)",
            "Vérifiez le contrat de travail et convenez par écrit si nécessaire",
          ],
          [
            "Brevet",
            "Les programmes et algorithmes en tant que tels ne sont pas des inventions. Après une divulgation publique, il reste 6 mois pour déposer une demande de brevet d’invention (Loi sur les brevets, art. 6)",
            "Vous pensez à un brevet ? D’abord une consultation, ensuite une présentation",
          ],
          [
            "Savoir-faire",
            "Protégé tant qu’il reste secret",
            "Ne mettez pas les règles, les prompts et les données qui font votre valeur dans un dépôt public",
          ],
          [
            "Composants tiers",
            "MIT et Apache-2.0 permettent presque tout tant que les mentions sont conservées ; GPL et AGPL peuvent exiger d’ouvrir votre code. Les données et les API ont leurs propres conditions",
            "Listez les bibliothèques, les données et les services avec leurs licences et conditions",
          ],
        ],
      },
      rule: "3 lignes suffisent dans le Passeport : à qui appartiennent les droits, quels composants tiers vous utilisez et à quelles conditions, quelles données vous prenez et si vous avez le droit de les utiliser.",
    },
    {
      h: "Étape 3. Mesurez la situation actuelle (valeur de référence)",
      figure: {
        kind: "equation",
        title: "La valeur de référence dans le cas",
        caption: "2 professeurs × 3 lots ; écart de 35 à 51 minutes.",
        ops: ["÷", "≈"],
        items: [
          { value: "257 min", label: "somme de 6 mesures" },
          { value: "6", label: "mesures" },
          { value: "43 min", label: "par lot en moyenne" },
        ],
      },
      p: [
        "Pourquoi : sans point de départ, impossible de dire si la situation s’est améliorée. Un indicateur est une grandeur mesurable, par exemple des minutes par lot de copies.",
        "La valeur de référence est la valeur de l’indicateur avant votre solution. Sans elle, l’effet ne peut pas être prouvé. Les chiffres des entretiens ne conviennent pas : ce sont des estimations selon les dires des gens, à vérifier par une mesure.",
      ],
      list: [
        "Préparez 3 tâches identiques sur des données synthétiques ou anonymisées. Pour mesurer la qualité, placez des erreurs à l’avance et faites un corrigé.",
        "Demandez à au moins 2 personnes de faire les tâches à leur façon habituelle. Mêmes conditions pour tous ; pas d’indices.",
        "Chronométrez chaque tâche et comparez le résultat au corrigé.",
        "Notez toutes les valeurs, la moyenne, l’écart (min–max) et le nombre de participants.",
      ],
      rule: "2 personnes donnent un repère, pas une preuve. Indiquez la taille de l’échantillon. Lors de l’expérimentation du M3, il y aura 10 à 20 participants.",
      example:
        "2 professeurs × 3 lots = 6 mesures : 38, 42, 47, 35, 44, 51 minutes. Moyenne 43 minutes, écart de 35 à 51. Les copies contiennent 30 erreurs de raisonnement placées à l’avance ; la cause a été manquée dans 4 cas (13 %). Les entretiens parlaient d’environ 40 minutes : la mesure a affiné l’estimation et montré l’écart.",
    },
    {
      h: "Étape 4. Rédigez l’hypothèse : 5 parties obligatoires",
      figure: {
        kind: "formula",
        title: "Les 5 parties d’une hypothèse",
        parts: [
          { label: "Solution et public", value: "Un agent pour les professeurs de mathématiques" },
          { label: "Indicateur", value: "Temps par lot de copies" },
          { label: "Référence et cible", value: "43 → 26 minutes" },
          { label: "Mécanisme", value: "L’agent signale les erreurs à l’avance" },
          { label: "Critère d’échec", value: "> 34 minutes ou > 13 % d’oublis" },
        ],
      },
      p: [
        "Pourquoi : une hypothèse transforme un espoir en test. Le philosophe Karl Popper soutenait qu’une affirmation scientifique est une affirmation réfutable : c’est pourquoi une hypothèse comporte une condition dans laquelle vous reconnaissez une erreur.",
        "Une hypothèse est une affirmation qui peut être réfutée. Ici, nous nommons déjà la solution : le Problem Statement décrivait le problème, l’hypothèse décrit votre façon de le résoudre. « L’agent fera gagner du temps » n’est pas une hypothèse : il n’y a ni valeur de référence, ni cible, ni condition dans laquelle vous reconnaîtriez une erreur.",
      ],
      table: {
        head: ["Partie", "Question", "Dans le cas fil rouge"],
        rows: [
          [
            "Solution et public",
            "Quoi et pour qui ?",
            "Un agent de correction des solutions pour les professeurs de mathématiques",
          ],
          ["Indicateur", "Qu’est-ce qui va changer ?", "Le temps de correction d’un lot de copies"],
          [
            "Référence et cible",
            "De quelle valeur à quelle valeur ?",
            "De 43 à 26 minutes, avec des oublis ne dépassant pas 13 %",
          ],
          [
            "Mécanisme",
            "Pourquoi cela va-t-il marcher ?",
            "L’agent signale à l’avance l’étape, la cause de l’erreur et l’exercice suivant ; le professeur ne fait que vérifier",
          ],
          [
            "Critère d’échec",
            "Qu’est-ce qui montrera que vous aviez tort ?",
            "Un temps supérieur à 34 minutes ou des oublis supérieurs à 13 %",
          ],
        ],
      },
      example:
        "« Nous pensons qu’un agent de correction des solutions pour les professeurs de mathématiques fera passer la correction d’un lot de copies de 43 à 26 minutes avec un taux d’oublis ne dépassant pas 13 %, parce qu’il signale à l’avance l’étape, la cause de l’erreur et l’exercice suivant, et que le professeur n’a plus qu’à vérifier. L’hypothèse est fausse si le temps moyen reste supérieur à 34 minutes ou si les oublis dépassent 13 %. »",
    },
    {
      h: "Étape 4. Choisissez les indicateurs : un principal et des garde-fous",
      figure: {
        kind: "cards",
        title: "Un indicateur principal et des garde-fous",
        items: [
          {
            title: "Principal : le temps",
            text: "La raison d’être du projet",
            note: "43 → ≤ 26 min",
          },
          { title: "Garde-fou : la qualité", text: "Ne doit pas se dégrader", note: "Oublis ≤ 13 %" },
          {
            title: "Garde-fou : la sécurité",
            text: "Ne doit pas se dégrader",
            note: "0 nom et 0 classe dans les requêtes",
          },
        ],
      },
      p: [
        "Pourquoi : les personnes et les systèmes améliorent ce qui est mesuré. Les indicateurs garde-fous vous empêchent d’acheter le succès au prix de la qualité ou de la sécurité.",
        "Un chiffre s’améliore facilement aux dépens d’un autre : le temps a baissé, mais les oublis ont augmenté. Choisissez donc un indicateur principal, la raison d’être du projet, et 1 ou 2 garde-fous qui ne doivent pas se dégrader. Ajoutez l’adoption et le coût s’ils comptent pour votre projet.",
      ],
      table: {
        head: ["Type", "Indicateur dans le cas", "Référence", "Cible", "Comment mesurer"],
        rows: [
          [
            "Efficacité (principal)",
            "Temps par lot de copies",
            "43 min (35–51)",
            "≤ 26 min",
            "Un chronomètre sur des copies synthétiques",
          ],
          [
            "Qualité (garde-fou)",
            "Causes d’erreurs manquées",
            "13 % (4 sur 30)",
            "≤ 13 %",
            "Vérification avec le corrigé des erreurs placées",
          ],
          [
            "Sécurité (garde-fou)",
            "Noms et classes dans les requêtes au modèle",
            "—",
            "0 cas",
            "Contrôles ponctuels du journal des requêtes",
          ],
          [
            "Adoption",
            "Part des participants qui ont réutilisé l’assistant sans rappel",
            "—",
            "≥ 60 %",
            "Journal d’utilisation après l’expérimentation",
          ],
          [
            "Coût",
            "Coût de correction d’un lot",
            "≈ 3 600 ₸",
            "≤ 2 300 ₸",
            "Minutes × un tarif de 5 000 ₸ de l’heure + la facture de l’API",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Calculez la cible et le critère d’échec",
      figure: {
        kind: "outcomes",
        title: "Ce que montrera l’expérimentation",
        caption:
          "Cible : 43 − 17 = 26 minutes (l’agent supprime 60 % des 28 minutes de recherche). Seuil de 34 minutes : une économie de moins de 20 % ne sera pas rentable.",
        items: [
          { title: "Hypothèse confirmée", text: "≤ 26 minutes et oublis ≤ 13 %", tone: "go" },
          {
            title: "Effet partiel",
            text: "27 à 34 minutes : expliquez l’écart",
            tone: "change",
          },
          {
            title: "Hypothèse rejetée",
            text: "> 34 minutes ou oublis > 13 % : un résultat honnête",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : une cible tirée du chapeau ne vérifie rien, et un seuil inventé après l’expérience justifiera n’importe quel résultat.",
        "La cible se calcule à partir du mécanisme, elle ne se tire pas du chapeau. Dans le cas, trouver l’étape fautive et sa cause prend 28 des 43 minutes. Si l’agent supprime environ 60 % de cette partie, soit 17 minutes, il en reste 26.",
        "Le critère d’échec est le seuil au-delà duquel la solution ne vaut pas la peine d’être adoptée. Écrivez-le avant l’expérience et notez la date, par exemple avec un commit Git : après l’expérience, n’importe quel résultat s’explique facilement comme un succès. Dans le cas, une économie de moins de 20 % ne paiera pas la revérification du résultat, d’où un seuil de 34 minutes.",
      ],
      table: {
        head: ["Résultat de l’expérimentation", "Conclusion"],
        rows: [
          ["≤ 26 minutes et oublis ≤ 13 %", "Hypothèse confirmée"],
          [
            "27 à 34 minutes et oublis ≤ 13 %",
            "Effet partiel : la cible n’est pas atteinte, mais l’hypothèse n’est pas rejetée. Expliquez l’écart",
          ],
          [
            "> 34 minutes ou oublis > 13 %",
            "Hypothèse rejetée. C’est un résultat honnête : décrivez-le, ainsi que ses raisons",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Le Passeport du problème : ce que vous rendez",
      figure: {
        kind: "equation",
        title: "Passeport du problème : 10 points",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "3", label: "Problème et preuves" },
          { value: "3", label: "Analogues" },
          { value: "2", label: "Nouveauté et droits" },
          { value: "2", label: "Hypothèse et indicateurs" },
          { value: "10", label: "points, semaine 2" },
        ],
      },
      p: [
        "Pourquoi : le Passeport rassemble les preuves dans un seul document. L’enseignant lui attribue 10 points, et c’est sur lui que vous construisez l’agent dans le M2 et testez l’hypothèse dans le M3.",
        "1 à 2 pages qui réunissent tout le travail des trois leçons. Les comptes rendus d’entretien et le journal de recherche sont joints à part. À rendre en semaine 2.",
      ],
      table: {
        head: ["Section", "Contenu", "Points"],
        rows: [
          [
            "Problème et preuves",
            "Problem Statement, fiche, au moins 3 entretiens avec citations, cause profonde",
            "3",
          ],
          [
            "Analogues",
            "Une matrice d’au moins 5 analogues de 3 types, le journal de recherche, l’espace blanc avec citations",
            "3",
          ],
          [
            "Nouveauté et droits",
            "Déclaration de nouveauté, 3 vérifications, 3 lignes sur les droits",
            "2",
          ],
          [
            "Hypothèse et indicateurs",
            "Hypothèse, référence mesurée, cible calculée, critère d’échec, tableau d’indicateurs",
            "2",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Exemple : le Passeport du cas fil rouge",
      figure: {
        kind: "stages",
        title: "À quoi sert ensuite le Passeport",
        here: "Vous êtes ici",
        current: 2,
        items: [
          { title: "Leçon 1", text: "Problème et entretiens" },
          { title: "Leçon 2", text: "Analogues et espace blanc" },
          { title: "Leçon 3", text: "Nouveauté et hypothèse" },
          { title: "M2", text: "Nous construisons l’agent" },
          { title: "M3", text: "Nous testons l’hypothèse" },
        ],
      },
      p: [
        "Voici à quoi ressemble le résultat en bref. Dans votre Passeport, les tableaux de la fiche, de la matrice et des indicateurs figurent en entier.",
      ],
      table: {
        head: ["Section", "Contenu"],
        rows: [
          [
            "Problème",
            "En corrigeant des solutions écrites, un professeur de mathématiques cherche à la main où le raisonnement de chaque élève s’est cassé, passe environ 40 minutes par lot de 10 copies et, dans environ 1 cas sur 10, manque la cause d’une erreur",
          ],
          [
            "Preuves",
            "3 entretiens. Pertes : 8 heures par semaine et par professeur. Causes : la carte des erreurs n’est pas écrite ; la vérification automatique voit la réponse, pas le raisonnement",
          ],
          [
            "Analogues",
            "6 analogues de 4 types, le journal de recherche en annexe. Espace blanc : une analyse rapide des causes d’erreurs grâce à la carte des erreurs, sans envoyer les noms des élèves à l’extérieur",
          ],
          [
            "Nouveauté",
            "Une nouvelle combinaison et une nouvelle contrainte : analyse pas à pas du raisonnement + carte des erreurs + anonymisation",
          ],
          [
            "Droits",
            "Les droits appartiennent à l’auteur ; ce n’est pas une œuvre de service. Bibliothèques sous MIT et Apache-2.0, un modèle via une API, conditions vérifiées. Les données sont synthétiques",
          ],
          [
            "Hypothèse",
            "De 43 à 26 minutes, oublis ne dépassant pas 13 %. Fausse si le temps dépasse 34 minutes ou si les oublis dépassent 13 %",
          ],
          [
            "Indicateurs",
            "Principal : le temps. Garde-fous : les oublis ; les noms et classes dans les requêtes. Référence : 6 mesures, 2 participants",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Nouveauté (du cours)", "Une différence justifiée et vérifiable par rapport aux analogues"],
    [
      "Objets de PI",
      "Programme, base de données, invention, modèle d’utilité, savoir-faire ; une idée n’est pas protégée",
    ],
    [
      "Œuvre de service",
      "Créée dans le cadre des fonctions ou d’une commande de l’employeur ; les droits patrimoniaux appartiennent à l’employeur, sauf disposition contraire du contrat",
    ],
    [
      "Hypothèse",
      "Public, action, effet, façon de mesurer et condition dans laquelle elle est fausse",
    ],
    ["Valeur de référence", "La valeur de l’indicateur avant l’adoption, obtenue par une mesure"],
    ["Indicateur principal", "La grandeur pour laquelle le projet existe"],
    [
      "Indicateur garde-fou",
      "Une grandeur qui ne doit pas se dégrader au profit de l’indicateur principal",
    ],
    ["Critère d’échec", "Un seuil écrit à l’avance à partir duquel l’hypothèse est rejetée"],
    [
      "Passeport du problème",
      "Un document de 1 à 2 pages : problème, preuves, analogues, nouveauté, droits, hypothèse, indicateurs",
    ],
  ],
  templates: [
    {
      name: "Déclaration de nouveauté",
      body: "Contrairement à [analogues], notre solution [différence], ce qui permet [effet], comme le confirme [comparaison, test, expérimentation]",
    },
    {
      name: "Hypothèse",
      body: "Nous pensons que [agent] pour [utilisateurs] fera passer [indicateur] de [référence] à [cible], parce que [mécanisme]. L’hypothèse est fausse si [critère d’échec]",
    },
    {
      name: "Tableau d’indicateurs",
      body: "Type | Indicateur | Référence (n, moyenne, écart) | Cible | Critère d’échec | Comment et quand mesurer",
    },
    {
      name: "Passeport du problème",
      body: "1. Problème : [Problem Statement] + fiche\n2. Preuves : [N entretiens, citations, cause profonde]\n3. Analogues : [matrice, espace blanc] ; journal de recherche en annexe\n4. Nouveauté : [déclaration, type, comment nous la vérifierons]\n5. Droits : [à qui ils appartiennent, composants tiers, sources des données]\n6. Hypothèse : [formulation + critère d’échec, date de rédaction]\n7. Indicateurs : [tableau]",
    },
    {
      name: "Prompt : vérifier l’hypothèse",
      body: "Voici mon hypothèse : [hypothèse]. La valeur de référence a été mesurée ainsi : [méthode, n].\nTrouve les points faibles : qu’est-ce qui pourrait expliquer un tel effet, quel indicateur pourrait s’améliorer aux dépens d’un autre, si la cible est réaliste, si le critère d’échec est trop indulgent. Ne fais pas de compliments ; liste seulement les problèmes et comment les corriger.",
    },
  ],
  practice: {
    title: "Nouveauté, hypothèse et brouillon du Passeport",
    minutes: 60,
    steps: [
      "Étape 1. À partir de l’espace blanc, choisissez 1 ou 2 types de nouveauté et vérifiez-les : différence, importance, vérifiabilité. (10 min)",
      "Étape 1. Rédigez la déclaration de nouveauté à partir du modèle. Remplacez « mieux » et « unique » par une différence précise et une façon de la vérifier. (10 min)",
      "Étape 2. Écrivez 3 lignes sur les droits : à qui ils appartiennent, quels composants tiers vous prenez et à quelles conditions, quelles données vous utilisez. (5 min)",
      "Étape 3. Préparez la mesure de référence : 3 tâches, un corrigé, un chronomètre, des participants. Faites vous-même une tâche pour tester les consignes. (15 min)",
      "Étape 4. Rédigez l’hypothèse avec une cible et un critère d’échec, remplissez le tableau d’indicateurs : 1 principal et 1 ou 2 garde-fous. Tant que vous n’avez pas de mesure, signalez les chiffres comme provisoires. (10 min)",
      "Étape 5. Assemblez un brouillon du Passeport à partir du modèle et vérifiez l’hypothèse avec le prompt des modèles. (10 min)",
    ],
    deliverable:
      "Un brouillon du Passeport du problème : fiche, matrice, nouveauté, droits, hypothèse, indicateurs.",
  },
  homework: [
    "Étape 3. Faites la mesure de référence avec au moins 2 participants et notez toutes les valeurs.",
    "Étape 4. Affinez la cible et le critère d’échec d’après les résultats de la mesure et notez la date de leur rédaction.",
    "Étape 5. Parcourez la liste de contrôle et rendez le Passeport du problème. À rendre en semaine 2.",
  ],
  checklist: [
    "La déclaration de nouveauté réussit les 3 vérifications et parle des analogues trouvés, pas du monde entier.",
    "Les droits sur le résultat, les composants tiers et les sources des données sont indiqués.",
    "La valeur de référence est mesurée, pas tirée des entretiens : il y a les valeurs, une moyenne, un écart et le nombre de participants.",
    "La cible est calculée à partir du mécanisme.",
    "Le critère d’échec est écrit sous forme de chiffre, et la note porte une date.",
    "1 indicateur principal et 1 ou 2 garde-fous sont choisis.",
    "Le Passeport fait 1 à 2 pages ; les comptes rendus et le journal sont joints à part.",
  ],
  mistakes: [
    "Nouveauté = « nous avons de l’IA ». L’IA est un moyen, pas une différence par rapport aux analogues.",
    "Une cible sans valeur de référence : « nous réduirons de 50 % » à partir d’on ne sait quoi.",
    "Prendre la valeur de référence dans les entretiens au lieu d’une mesure.",
    "Inventer le critère d’échec après l’expérience.",
    "Ne garder que l’indicateur principal : il s’améliore facilement aux dépens de la qualité.",
    "Ne penser aux droits qu’avant la soutenance.",
  ],
  quiz: [
    {
      q: "Que protège le droit d’auteur ?",
      options: [
        "L’idée d’un service de correction des solutions",
        "Une méthode pour trouver la cause d’une erreur",
        "Le code source du programme",
      ],
      correct: 2,
      why: "Un programme est un objet du droit d’auteur. Le droit d’auteur ne couvre ni les idées ni les méthodes.",
    },
    {
      q: "Quelle déclaration de nouveauté réussit les trois vérifications ?",
      options: [
        "Parmi les 6 analogues trouvés, aucun n’identifie la cause d’une erreur grâce à la carte des erreurs sans envoyer les noms des élèves à l’extérieur ; nous le vérifierons par une mesure",
        "Notre service est le premier vérificateur intelligent au monde, fondé sur les réseaux de neurones les plus récents et meilleur que tous les autres",
        "Notre solution utilise le réseau de neurones le plus avancé, elle est donc nettement plus précise et plus pratique que tous les analogues connus",
      ],
      correct: 0,
      why: "Elle contient une différence avec les analogues trouvés et une façon de la vérifier. « Le premier au monde » et « le réseau de neurones le plus avancé » sont invérifiables.",
    },
    {
      q: "Un entretien a dit : « La correction prend une heure. » Pouvez-vous en faire la valeur de référence ?",
      options: [
        "Oui, si les trois l’ont dit",
        "Non : c’est une estimation selon leurs dires ; il faut une mesure",
        "Oui, si vous arrondissez à la baisse",
      ],
      correct: 1,
      why: "Les gens estiment souvent mal leur propre temps. Une valeur de référence s’obtient par une mesure sur des tâches identiques.",
    },
    {
      q: "Quand le critère d’échec est-il écrit ?",
      options: [
        "Après l’expérimentation, quand les données sont visibles",
        "À la soutenance, si quelqu’un le demande",
        "Avant l’expérience",
      ],
      correct: 2,
      why: "Sinon, on est tenté d’ajuster la conclusion aux données.",
    },
    {
      q: "Le temps a baissé de 40 %, mais les oublis ont doublé. Comment évaluez-vous le résultat ?",
      options: [
        "Hypothèse confirmée : l’indicateur principal est atteint",
        "Hypothèse rejetée : un indicateur garde-fou s’est dégradé",
        "Retirer l’indicateur des oublis du rapport",
      ],
      correct: 1,
      why: "C’est précisément à cela que sert un indicateur garde-fou : une vérification plus rapide mais plus fautive n’est pas un succès. Cacher des données est interdit.",
    },
    {
      q: "Vous écrivez un programme sur commande de votre employeur. À qui appartiennent par défaut les droits patrimoniaux ?",
      options: [
        "À l’employeur, sauf disposition contraire du contrat",
        "À vous, en tant qu’auteur",
        "Au développeur de l’agent IA",
      ],
      correct: 0,
      why: "C’est ce que prévoit l’article 14 de la loi sur le droit d’auteur. Les droits moraux restent à l’auteur.",
    },
    {
      q: "Qu’est-ce qui aide à montrer votre contribution à un code écrit avec un agent ?",
      options: [
        "Un nom de dépôt avec votre nom de famille",
        "Une mention « écrit sans IA » dans le README",
        "Un journal : ce que vous avez décidé, ce que l’agent a généré, ce que vous avez modifié",
      ],
      correct: 2,
      why: "Selon l’article 23 de la loi sur l’IA, le résultat n’est protégé que si une personne a apporté une contribution créative, et vous devez pouvoir la montrer. Une fausse mention enfreint la règle de déclaration honnête.",
    },
  ],
};
