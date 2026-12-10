import type { Lesson } from "../types";

export const lesson5: Lesson = {
  id: "m2-l5",
  num: 8,
  title: "Phase 5. Contexte, tâches, délégation",
  hours: 2,
  goal: "Apprendre à décomposer un objectif et à donner à l’agent le contexte qu’il ne peut pas deviner.",
  outcome:
    "Un backlog MoSCoW, AGENTS.md et un journal de délégation (10 points, semaines 5–6).",
  theory: [
    {
      h: "Pourquoi cette leçon : il est facile de travailler plus lentement avec un agent que sans",
      figure: {
        kind: "bars",
        title: "Des développeurs expérimentés avec des outils d’IA",
        caption: "METR, 2025 : 16 développeurs, 246 tâches dans leurs propres projets.",
        groups: [
          {
            label: "Vitesse de travail",
            bars: [
              { label: "Accélération attendue", value: 24 },
              { label: "Accélération ressentie après le travail", value: 20 },
              { label: "Ralentissement réel", value: 19, accent: true },
            ],
          },
        ],
      },
      p: [
        "À la leçon 7, l’agent a fait sa première petite tâche. Désormais les tâches seront nombreuses, et la compétence clé ne sera pas de programmer mais de formuler des tâches : quoi déléguer, dans quel ordre, avec quel contexte et comment réceptionner le résultat.",
        "Sans cela, l’agent passe son temps à deviner, et vous le vôtre à refaire. À la fin de la leçon, vous aurez un backlog, AGENTS.md et un journal de délégation : c’est 10 points, à rendre aux semaines 5–6.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "« Construis toute l’application »",
            "Le résultat ne peut être ni vérifié ni annulé par morceaux",
            "Un backlog de petites tâches",
          ],
          [
            "« Tout est important »",
            "Must enfle, et on n’arrive jamais à tester l’hypothèse",
            "MoSCoW",
          ],
          [
            "« L’agent s’en souvient »",
            "Les règles se perdent dans une longue session",
            "AGENTS.md",
          ],
          [
            "Croire « c’est fait » sur parole",
            "Un achèvement illusoire",
            "Une Definition of Done et une vérification",
          ],
          [
            "« Je le noterai plus tard »",
            "Aucune preuve de votre contribution",
            "Noter juste après la tâche",
          ],
        ],
      },
      rule: "Vous confiez à l’agent une tâche, pas la responsabilité : c’est vous qui décidez, vérifiez et acceptez.",
      example:
        "Dans une étude de METR (2025), des développeurs expérimentés ont travaillé sur des tâches de leurs propres projets avec et sans outils d’IA. Avant le travail, ils s’attendaient à être 24 % plus rapides ; après, ils pensaient l’avoir été de 20 %, mais la mesure a montré qu’ils avaient été 19 % plus lents : le temps est parti en explications, en attente et en vérifications. Se sentir rapide n’est pas être rapide.",
    },
    {
      h: "Ce que sont un backlog, AGENTS.md, une Definition of Done et un journal de délégation",
      figure: {
        kind: "formula",
        title: "La boucle de délégation",
        parts: [
          { label: "Tâche", value: "Tirée du backlog" },
          { label: "Plan", value: "Avant le code" },
          { label: "Réalisation", value: "Dans une branche" },
          { label: "Vérification", value: "Selon la DoD" },
          { label: "Retour", value: "Ce qu’il faut corriger" },
          { label: "Version", value: "Commit et journal" },
        ],
      },
      p: [
        "L’agent écrit le code, mais la responsabilité reste la vôtre. Vous décidez quoi faire, vérifiez le résultat et l’acceptez. C’est comme encadrer un stagiaire très rapide : il fait de son mieux, ne connaît pas le contexte et se trompe parfois avec assurance.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Backlog",
            "Une liste ordonnée de petites tâches vérifiables",
            "L’agent reçoit les tâches une par une",
          ],
          [
            "MoSCoW",
            "Must, Should, Could, Won’t",
            "Montre ce sans quoi on ne peut pas tester l’hypothèse",
          ],
          [
            "Definition of Done",
            "Un critère d’achèvement commun à toutes les tâches",
            "« C’est fait » veut dire la même chose à chaque fois",
          ],
          [
            "Fenêtre de contexte",
            "La quantité de texte que le modèle prend en compte à la fois",
            "Explique pourquoi l’agent oublie",
          ],
          [
            "AGENTS.md",
            "Un fichier de règles du projet pour l’agent",
            "Les règles ne se perdent pas d’une session à l’autre",
          ],
          [
            "Few-shot",
            "1 ou 2 exemples de bonne réponse dans la requête",
            "Le modèle respecte mieux le format",
          ],
          [
            "Achèvement illusoire",
            "« C’est fait », mais le résultat ne fonctionne pas",
            "La défaillance la plus fréquente",
          ],
          [
            "Journal de délégation",
            "Ce qui a été demandé, ce qui est revenu, ce qui a été corrigé",
            "Prouve votre contribution ; 10 points",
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
          { title: "Objectif → tâches", result: "Un backlog de 10 à 15 tâches", tag: "15 min" },
          { title: "Priorités", result: "MoSCoW et DoD", tag: "5 min" },
          { title: "Contexte", result: "AGENTS.md", tag: "15 min" },
          { title: "La première tâche Must", result: "Une PR acceptée", tag: "25 min" },
          { title: "Journal", result: "La première entrée", tag: "10 min" },
        ],
      },
      p: [
        "Dans cette leçon, vous devenez celui ou celle qui formule les tâches de l’agent : vous décomposez l’objectif, donnez le contexte et réceptionnez le travail. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Décomposez le MVP en petites tâches vérifiables",
            "15 minutes",
            "Un backlog",
          ],
          [
            "2",
            "Fixez les priorités et écrivez le critère d’achèvement",
            "5 minutes",
            "MoSCoW et une Definition of Done",
          ],
          ["3", "Notez les règles du projet pour l’agent", "15 minutes", "AGENTS.md"],
          [
            "4",
            "Faites passer la première tâche Must par la boucle de délégation",
            "25 minutes",
            "Une PR acceptée",
          ],
          [
            "5",
            "Consignez la tâche dans le journal",
            "10 minutes",
            "Un journal avec la première entrée",
          ],
        ],
      },
      rule: "À la maison, vous terminerez 2 autres tâches Must et rendrez le backlog, AGENTS.md et le journal : 10 points, semaines 5–6.",
    },
    {
      h: "Étape 1. Décomposez l’objectif en petites tâches",
      figure: {
        kind: "chain",
        title: "De l’objectif à une tâche pour l’agent",
        start: "L’objectif du prototype",
        end: "10 minutes pour vérifier",
        items: [
          "Epics : chargement, analyse, tableau",
          "Tâche : une page de chargement de fichiers .txt jusqu’à 1 Mo",
        ],
      },
      p: [
        "Pourquoi : l’agent fera mal une grosse tâche, et vous ne pourrez pas la vérifier. Une petite se vérifie en 10 minutes et s’annule sans perdre le reste.",
        "Objectif → grandes parties (epics) → petites tâches vérifiables (le backlog). L’agent fera mal une grosse tâche, et vous ne pourrez pas la vérifier.",
      ],
      table: {
        head: ["Mauvais", "Bon"],
        rows: [
          [
            "Construire une application d’analyse des solutions",
            "Ajouter une page de chargement d’un fichier .txt jusqu’à 1 Mo et afficher son texte",
          ],
          [
            "Améliorer l’interface",
            "Afficher l’analyse sous forme de tableau : étape, citation, cause, étape suivante",
          ],
          [
            "Brancher l’IA",
            "Envoyer au modèle une solution et une erreur typique, et afficher la réponse",
          ],
        ],
      },
      rule: "Une tâche = une PR = vérifiée en 10 minutes.",
    },
    {
      h: "Étape 2. Fixez les priorités et un critère d’achèvement",
      figure: {
        kind: "equation",
        title: "Le backlog du cas fil rouge",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "5", label: "Must" },
          { value: "3", label: "Should" },
          { value: "2", label: "Could" },
          { value: "2", label: "Won’t" },
          { value: "12", label: "tâches dans le backlog" },
        ],
      },
      p: [
        "Pourquoi : il n’y aura pas de temps pour tout. Les priorités protègent l’essentiel : d’abord ce sans quoi on ne peut pas tester l’hypothèse du M1.",
        "MoSCoW fixe les priorités. Une Definition of Done est un critère d’achèvement commun à toutes les tâches : par exemple, le scénario a été déroulé à la main, il n’y a ni clés ni données réelles, et le journal est à jour.",
      ],
      table: {
        head: ["Catégorie", "Signification", "Dans le cas fil rouge"],
        rows: [
          [
            "Must",
            "Sans cela, l’hypothèse ne peut pas être testée",
            "Chargement, analyse selon la carte des erreurs, un tableau avec les causes",
          ],
          [
            "Should",
            "Important, mais on peut s’en passer",
            "Exporter le tableau dans un fichier",
          ],
          ["Could", "Un plus agréable", "Surligner la citation dans le texte de la solution"],
          [
            "Won’t (pour l’instant)",
            "On ne le fait pas, délibérément",
            "Rôles d’utilisateurs, intégration avec d’autres systèmes",
          ],
        ],
      },
      list: [
        "Le scénario a été déroulé à la main à l’adresse.",
        "Seuls les fichiers nécessaires ont changé.",
        "Il n’y a ni clés ni données réelles.",
        "Le journal de délégation a été mis à jour.",
      ],
      rule: "Notez Won’t explicitement : on voit ainsi ce à quoi vous avez renoncé délibérément.",
    },
    {
      h: "Étape 3. Donnez du contexte à l’agent : AGENTS.md",
      figure: {
        kind: "contrast",
        title: "Sans contexte et avec AGENTS.md",
        bad: "Sans contexte",
        good: "Avec AGENTS.md",
        rows: [
          [
            "L’agent devine la pile technique et les commandes",
            "La pile et les commandes sont notées",
          ],
          ["Ajoute des bibliothèques sans raison", "Une interdiction dans les règles"],
          ["Les règles du chat se perdent", "Les règles dans un fichier, lues à chaque fois"],
          [
            "« C’est fait » veut dire autre chose à chaque fois",
            "Une Definition of Done à un seul endroit",
          ],
        ],
      },
      p: [
        "Pourquoi : l’agent ne sait que ce que vous lui avez donné. Le contexte qu’il ne peut pas deviner est le principal levier de qualité.",
        "L’agent ne sait que ce que vous lui avez donné et ce qui se trouve dans le dépôt. La fenêtre de contexte est limitée : dans une longue session, les premiers détails se perdent. Il vaut donc mieux commencer une nouvelle tâche dans une nouvelle session et garder les règles permanentes dans un fichier.",
        "AGENTS.md est un fichier de règles à la racine du projet. Codex et les autres agents le lisent avant de travailler : la pile technique, la structure, les commandes, les interdictions, le style.",
      ],
      rule: "Si vous dites quelque chose à l’agent une deuxième fois, notez-le dans AGENTS.md.",
    },
    {
      h: "Étape 3. Rédigez une requête en six blocs",
      figure: {
        kind: "formula",
        title: "Une requête en six blocs",
        parts: [
          { label: "Rôle", value: "Dans quel rôle il agit" },
          { label: "Objectif", value: "Ce qu’il faut obtenir" },
          { label: "Contexte", value: "Ce qu’il faut savoir" },
          { label: "Contraintes", value: "Ce qui est interdit" },
          { label: "Format", value: "Comment le présenter" },
          { label: "Critère", value: "Quand c’est terminé" },
        ],
      },
      p: [
        "Pourquoi : cette requête est destinée au modèle à l’intérieur de votre prototype. Ce que l’utilisateur verra en dépend.",
      ],
      table: {
        head: ["Bloc", "Question", "Dans le cas fil rouge"],
        rows: [
          [
            "Rôle",
            "Dans quel rôle le modèle agit-il ?",
            "Un professeur de mathématiques expérimenté qui analyse une solution",
          ],
          [
            "Objectif",
            "Que faut-il produire ?",
            "Trouver l’étape fautive, sa cause et la prochaine étape d’apprentissage",
          ],
          [
            "Contexte",
            "Que doit-il savoir ?",
            "La carte des erreurs typiques et le texte de la solution",
          ],
          [
            "Contraintes",
            "Qu’est-ce qui est interdit ?",
            "Ne pas inventer de causes, ne pas conseiller hors de la carte des erreurs",
          ],
          [
            "Format du résultat",
            "Comment présenter la réponse ?",
            "Un tableau : étape, citation, cause, étape suivante",
          ],
          [
            "Critère d’achèvement",
            "Comment savoir que c’est terminé ?",
            "Toutes les étapes sont vérifiées, et chaque erreur a une citation",
          ],
        ],
      },
      example:
        "Renforts : le few-shot, 1 ou 2 exemples de bonne réponse directement dans la requête ; une réponse structurée, un tableau ou du JSON, pour que le résultat puisse être vérifié automatiquement.",
    },
    {
      h: "Étape 3. Branchez les extensions avec prudence",
      figure: {
        kind: "outcomes",
        title: "Faut-il brancher une extension",
        items: [
          {
            title: "Brancher",
            text: "Nécessaire à la tâche, accès en lecture seule",
            tone: "go",
          },
          {
            title: "Réfléchir",
            text: "Donne un accès en écriture ou aux données",
            tone: "change",
          },
          {
            title: "Ne pas brancher",
            text: "« Au cas où » ou un auteur inconnu",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : une extension donne à l’agent de nouvelles données et de nouvelles actions, donc de nouveaux risques de la leçon 6.",
        "Les skills sont des savoir-faire de l’agent ; MCP est un protocole ouvert pour connecter des données et des actions ; les plugins sont des extensions prêtes à l’emploi. Chaque extension est un nouvel accès : ne branchez que ce qui est nécessaire.",
      ],
    },
    {
      h: "Étape 4. Parcourez la boucle de délégation",
      figure: {
        kind: "route",
        title: "Qui fait quoi dans la boucle",
        items: [
          { title: "Tâche", result: "Une tâche du backlog", tag: "Vous" },
          { title: "Plan", result: "Ce qu’il va modifier, avant le code", tag: "Agent" },
          { title: "Réalisation", result: "Des modifications dans une branche", tag: "Agent" },
          { title: "Vérification", result: "Selon la Definition of Done", tag: "Vous" },
          { title: "Version", result: "Fusion et entrée au journal", tag: "Vous" },
        ],
      },
      p: [
        "Pourquoi : la boucle empêche d’accepter un travail sur parole. Chaque tour se termine par une vérification et une entrée, donc les erreurs sont repérées tout de suite, et non une semaine plus tard.",
        "Demandez d’abord à l’agent de décrire un plan : quels fichiers il va modifier et comment. Une erreur dans un plan coûte moins cher à corriger qu’une erreur dans le code. Viennent ensuite la réalisation dans une branche, la vérification selon la Definition of Done et le retour : ce qu’il faut corriger. Le tour se termine par une version : une fusion et une entrée au journal.",
      ],
      rule: "Acceptez le travail selon le critère d’achèvement, pas selon les mots de l’agent.",
      example:
        "Dans le cas, la première tâche Must était « Ajouter le chargement de fichiers .txt ». L’agent a décrit un plan de 3 modifications, et le plan a été accepté. La vérification a montré que le formulaire acceptait un fichier de n’importe quelle taille. Retour : « Limite la taille à 1 Mo et affiche une erreur compréhensible ». Le deuxième tour a passé la vérification, la PR a été acceptée et l’entrée est allée au journal.",
    },
    {
      h: "Étape 4. Reconnaissez les défaillances de la délégation",
      figure: {
        kind: "cards",
        title: "Cinq défaillances et comment les reconnaître",
        items: [
          {
            title: "Dérive de l’objectif",
            text: "Résout une autre tâche",
            note: "Revenir au critère",
          },
          {
            title: "Achèvement illusoire",
            text: "« C’est fait », mais ça ne marche pas",
            note: "Vérifier soi-même",
          },
          {
            title: "Perte de contexte",
            text: "Oublie les décisions",
            note: "Nouvelle session, AGENTS.md",
          },
          {
            title: "Dépendances superflues",
            text: "De nouvelles bibliothèques sans raison",
            note: "Une interdiction et le diff",
          },
          {
            title: "Cascade de corrections",
            text: "Une correction casse trois endroits",
            note: "Revert et une tâche plus petite",
          },
        ],
      },
      p: [
        "Pourquoi : tout le monde rencontre les mêmes défaillances. Quand vous reconnaissez une défaillance à ses signes, vous perdez quelques minutes, et non une heure à discuter avec l’agent.",
      ],
      table: {
        head: ["Défaillance", "À quoi elle ressemble", "Que faire"],
        rows: [
          [
            "Dérive de l’objectif",
            "L’agent résout une autre tâche",
            "Revenir au critère d’achèvement, annuler le superflu",
          ],
          [
            "Achèvement illusoire",
            "« C’est fait », mais ça ne marche pas",
            "Vérifier soi-même, demander les étapes de vérification",
          ],
          [
            "Perte de contexte",
            "Oublie les décisions dans une longue session",
            "Une nouvelle session et une entrée dans AGENTS.md",
          ],
          [
            "Dépendances superflues",
            "A ajouté des bibliothèques sans raison",
            "Une interdiction dans AGENTS.md, la vérification du diff",
          ],
          [
            "Cascade de corrections",
            "Une correction casse trois endroits",
            "Revert et une tâche plus petite",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Tenez un journal de délégation",
      figure: {
        kind: "formula",
        title: "Une ligne du journal",
        parts: [
          { label: "Date", value: "12 mars" },
          { label: "Demandé", value: "Chargement de fichier" },
          { label: "Reçu", value: "Taille quelconque" },
          { label: "Corrigé", value: "Une limite de 1 Mo" },
          { label: "Accepté", value: "Oui" },
          { label: "Commit", value: "a1b2c3" },
        ],
      },
      p: [
        "Pourquoi : dans un mois, vous ne vous rappellerez plus ce que vous avez décidé vous-même et ce qu’a fait l’agent. Le journal s’en souvient pour vous et prouve votre qualité d’auteur à la soutenance.",
        "Le journal montre votre contribution : ce que vous avez décidé, ce qu’a fait l’agent, ce que vous avez vérifié et modifié. Il vaut 10 points et prouve votre qualité d’auteur : selon l’article 23 de la loi sur l’IA, un résultat n’est protégé que si une personne y a apporté une contribution créative.",
      ],
      rule: "Écrivez les entrées juste après la tâche. Un journal écrit après coup perd des détails et sa valeur de preuve.",
      example:
        "12 mars | Ajouter le chargement de fichiers | Le formulaire fonctionne mais accepte n’importe quelle taille | Demandé une limite de 1 Mo | Oui | a1b2c3",
    },
  ],
  terms: [
    ["Backlog", "Une liste ordonnée de petites tâches vérifiables"],
    ["MoSCoW", "Must / Should / Could / Won’t"],
    ["Definition of Done", "Un critère d’achèvement commun"],
    ["Fenêtre de contexte", "Le nombre de jetons que le modèle prend en compte dans une requête"],
    ["AGENTS.md", "Les règles du projet pour l’agent"],
    ["Few-shot", "Des exemples de bonnes réponses dans la requête"],
    [
      "Achèvement illusoire",
      "L’agent annonce que tout est fait, mais le résultat ne fonctionne pas",
    ],
    [
      "Journal de délégation",
      "Un registre des tâches : ce qui a été demandé, ce qui est revenu, ce qui a été corrigé",
    ],
    ["MCP", "Un protocole pour connecter des données et des actions à un agent"],
  ],
  templates: [
    {
      name: "AGENTS.md",
      body: "Objectif : [ce que fait le prototype et pour qui]\nPile technique : [technologies]\nStructure : [où se trouve quoi]\nCommandes : [lancement, tests]\nInterdictions : ne pas travailler dans la branche principale ; ne pas ajouter de bibliothèques sans accord ; ne pas stocker de clés ni de données réelles\nStyle : [langue de l’interface, design]\nTerminé : [Definition of Done]\nÀ la fin de chaque tâche, écris ce que tu as modifié et comment le vérifier.",
    },
    {
      name: "Requête en six blocs",
      body: "Rôle, objectif, contexte, contraintes, format du résultat, critère d’achèvement",
    },
    {
      name: "Boucle de délégation",
      body: "Tâche → plan → réalisation → vérification → retour → version",
    },
    {
      name: "Journal de délégation",
      body: "Date | Ce qui a été demandé | Ce qui est revenu | Ce qui a été corrigé | Accepté (oui/non) | Commit",
    },
  ],
  practice: {
    title: "Backlog et AGENTS.md",
    minutes: 70,
    steps: [
      "Étape 1. Décomposez le MVP en 10 à 15 petites tâches, chacune vérifiable en 10 minutes. (15 min)",
      "Étape 2. Marquez MoSCoW et écrivez une Definition of Done de 4 à 6 points. (5 min)",
      "Étape 3. Créez AGENTS.md selon le modèle. (15 min)",
      "Étape 4. Faites passer la première tâche Must par la boucle de délégation : tâche → plan → réalisation → vérification. (25 min)",
      "Étape 5. Consignez-la dans le journal de délégation. (10 min)",
    ],
    deliverable: "Un backlog + AGENTS.md + un journal de délégation avec la première entrée.",
  },
  homework: [
    "Étape 4. Terminez 2 autres tâches Must. Le journal doit compter au moins 3 entrées, dont au moins une avec une défaillance et une correction.",
    "Étape 5. Rendez le backlog, AGENTS.md et le journal. À rendre aux semaines 5–6.",
  ],
  checklist: [
    "Chaque tâche du backlog se vérifie en 10 minutes.",
    "Must ne contient que ce sans quoi l’hypothèse ne peut pas être testée.",
    "Won’t est noté explicitement.",
    "AGENTS.md contient les interdictions, les commandes et le critère d’achèvement.",
    "Le journal compte au moins 3 entrées avec des commits, dont une avec une défaillance et une correction.",
  ],
  mistakes: [
    "Donner à l’agent la tâche « construis toute l’application ». Le résultat ne peut être ni vérifié ni annulé par morceaux.",
    "Tout mettre en Must. Il n’y a alors plus de priorités.",
    "Garder les règles seulement dans sa tête ou dans le chat. L’agent les perdra.",
    "Accepter le travail sur la parole de l’agent plutôt que selon le critère d’achèvement.",
    "Remplir le journal après coup : les détails et la valeur de preuve se perdent.",
  ],
  quiz: [
    {
      q: "L’agent a écrit « tout est fait », mais le formulaire ne s’envoie pas. C’est…",
      options: [
        "Une dérive de l’objectif",
        "Une cascade de corrections",
        "Un achèvement illusoire",
      ],
      correct: 2,
      why: "Le critère d’achèvement doit être vérifié par vous, pas d’après les mots de l’agent.",
    },
    {
      q: "Quelle tâche convient à l’agent ?",
      options: [
        "Construire une application d’analyse des solutions",
        "Ajouter une page de chargement d’un fichier .txt jusqu’à 1 Mo et afficher son texte",
        "Améliorer l’interface pour qu’elle soit jolie",
      ],
      correct: 1,
      why: "La tâche est petite, et son résultat se vérifie en quelques minutes.",
    },
    {
      q: "Dans une longue session, l’agent a oublié votre décision d’architecture. Qu’est-ce qui aidera ?",
      options: [
        "Noter la décision dans AGENTS.md et commencer une nouvelle session",
        "La répéter dans chaque message",
        "Passer à un modèle plus cher",
      ],
      correct: 0,
      why: "La fenêtre de contexte est limitée, et l’agent lit le fichier de règles à chaque fois qu’il travaille.",
    },
    {
      q: "Que signifie Won’t dans MoSCoW ?",
      options: [
        "Ce qui ne sera jamais nécessaire",
        "Des tâches de mauvaise qualité",
        "Ce que l’on ne fait délibérément pas maintenant",
      ],
      correct: 2,
      why: "Un renoncement explicite protège le MVP contre l’élargissement du périmètre. La décision peut être revue plus tard.",
    },
    {
      q: "La correction d’une erreur a cassé 3 autres endroits. Que faites-vous ?",
      options: [
        "Demander à l’agent de continuer à corriger dans la même tâche",
        "Faire un revert et formuler une tâche plus petite",
        "Accepter et régler ça plus tard",
      ],
      correct: 1,
      why: "Une cascade de corrections se soigne en revenant à une version qui fonctionne, pas par de nouvelles corrections par-dessus.",
    },
    {
      q: "À quoi sert le journal de délégation, en plus de la note ?",
      options: [
        "Il montre votre contribution : ce que vous avez décidé et ce que vous avez vérifié",
        "Il accélère le modèle",
        "Il remplace le README",
      ],
      correct: 0,
      why: "À la soutenance, on vous demandera ce que vous avez fait et ce qu’a fait l’agent. Le journal confirme aussi votre contribution créative.",
    },
  ],
};
