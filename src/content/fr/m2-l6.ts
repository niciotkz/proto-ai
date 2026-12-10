import type { Lesson } from "../types";

export const lesson6: Lesson = {
  id: "m2-l6",
  num: 9,
  title: "Phase 6. Architecture et MVP",
  hours: 2,
  goal: "Concevoir une architecture où le mécanisme de nouveauté est visible, et construire le MVP.",
  outcome:
    "Un schéma d’architecture, une estimation des coûts, un scénario de bout en bout qui fonctionne et un README. Soutenance intermédiaire : semaine 11 (15 points).",
  theory: [
    {
      h: "Pourquoi cette leçon : un MVP n’est pas une version réduite de tout ce que vous aviez prévu",
      figure: {
        kind: "stats",
        title: "Tout lancer d’un coup ou tester un seul scénario",
        caption:
          "Sources : rapports internes sur le lancement de HealthCare.gov (2013), récit du fondateur de Dropbox sur le MVP en vidéo.",
        items: [
          {
            value: "≈ 6",
            label:
              "personnes ont réussi à souscrire une assurance le premier jour sur un portail lancé d’un seul coup",
            source: "HealthCare.gov, 2013",
          },
          {
            value: "5 000 → 75 000",
            label: "la liste d’attente a grandi en une nuit après une vidéo de 3 minutes montrant un seul scénario",
            source: "Dropbox, 2007",
          },
        ],
      },
      p: [
        "Vous avez un backlog, AGENTS.md et une première expérience de délégation. Il est temps de construire ce pour quoi tout cela a été fait : un prototype sur lequel on peut tester l’hypothèse du M1. Il vous faut pour cela un schéma où la nouveauté est visible, une estimation des coûts et un scénario qui fonctionne du début à la fin.",
        "La soutenance intermédiaire a lieu la semaine 11 et vaut 15 points. On y montre non pas le nombre de fonctions, mais un parcours utilisateur qui fonctionne et le mécanisme de nouveauté sur le schéma.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "La nouveauté seulement en paroles",
            "Le schéma n’a aucun bloc qui la réalise",
            "Le mécanisme de nouveauté sur le schéma",
          ],
          [
            "Tout confié au modèle",
            "Cher, lent et imprévisible",
            "Du code partout où c’est possible",
          ],
          [
            "Un pattern complexe dès le départ",
            "Des agents là où une chaîne suffirait",
            "Les patterns, du simple au complexe",
          ],
          [
            "La facture de l’API surprend",
            "Le budget s’épuise pendant l’expérimentation",
            "Une estimation des coûts et des limites",
          ],
          [
            "Beaucoup de fonctions, aucune terminée",
            "Rien à montrer à la soutenance",
            "Un seul scénario de bout en bout",
          ],
        ],
      },
      rule: "D’abord le parcours de l’entrée au résultat avec un bouchon, puis le vrai modèle, puis tout le reste.",
      example:
        "En 2013, le portail américain d’assurance santé HealthCare.gov a été lancé d’un seul coup, et le premier jour, selon des rapports internes, environ 6 personnes ont réussi à y souscrire une assurance. En 2007, au lieu d’un produit, Dropbox a montré une vidéo de trois minutes d’un scénario de bout en bout, et la liste d’attente est passée en une nuit de 5 000 à 75 000 personnes : l’hypothèse a été testée avant que tout ne soit construit.",
    },
    {
      h: "Ce que sont un mécanisme de nouveauté, une architecture, un MVP et un scénario de bout en bout",
      figure: {
        kind: "formula",
        title: "Les trois couches d’une application et le modèle",
        parts: [
          { label: "Navigateur", value: "Affiche" },
          { label: "Serveur", value: "Décide et appelle le modèle" },
          { label: "Modèle", value: "Travaille avec le sens" },
          { label: "Base de données", value: "Conserve" },
        ],
      },
      p: [
        "L’architecture répond à la question : que deviennent les données de l’entrée au résultat, et qui répond de quoi : le code, le modèle ou une personne.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Mécanisme de nouveauté",
            "Le bloc du schéma qui réalise la déclaration de nouveauté du M1",
            "La nouveauté peut être montrée et testée",
          ],
          [
            "Schéma d’architecture",
            "5 à 8 blocs de l’entrée au résultat",
            "Montre où travaillent le code, le modèle et une personne",
          ],
          [
            "Frontend, backend, base de données",
            "Ce que voit le navigateur, ce que décide le serveur, ce qui est stocké",
            "Les frontières de sécurité",
          ],
          [
            "Pattern",
            "Une solution type : une chaîne, le RAG, un agent, un critique",
            "Ni réinventer ni compliquer",
          ],
          [
            "Limite de débit (rate limit)",
            "Une limite de requêtes et de jetons par période",
            "Le prototype ne se bloquera pas pendant l’expérimentation",
          ],
          [
            "MVP",
            "Un produit minimal pour tester l’hypothèse",
            "Tester vite l’essentiel",
          ],
          [
            "Bouchon (stub)",
            "Une réponse provisoire à la place du modèle",
            "Vérifier d’abord toute la chaîne",
          ],
          [
            "Wireframe",
            "Une maquette d’écran sans couleurs ni polices",
            "Trouver les étapes superflues avant le code",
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
          { title: "Schéma et nouveauté", result: "5 à 8 blocs par couche", tag: "15 min" },
          { title: "Pattern", result: "Pourquoi rien de plus simple", tag: "5 min" },
          { title: "Coût", result: "1 tâche et 1 000 par mois", tag: "10 min" },
          { title: "Écrans", result: "3 à 5 wireframes", tag: "10 min" },
          {
            title: "Scénario de bout en bout",
            result: "Un MVP avec un bouchon et un README",
            tag: "25 min",
          },
        ],
      },
      p: [
        "Dans cette leçon, vous concevez tout le prototype et construisez le premier parcours utilisateur qui fonctionne. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Dessinez le schéma par couches et faites ressortir le mécanisme de nouveauté",
            "15 minutes",
            "Un schéma d’architecture",
          ],
          [
            "2",
            "Choisissez le pattern le plus simple qui convient",
            "5 minutes",
            "Un pattern justifié",
          ],
          [
            "3",
            "Calculez le coût d’une tâche et d’un mois de travail",
            "10 minutes",
            "Une estimation des coûts",
          ],
          [
            "4",
            "Dessinez les écrans du scénario et vérifiez-les avec le cahier des charges",
            "10 minutes",
            "Des wireframes de 3 à 5 écrans",
          ],
          [
            "5",
            "Confiez à l’agent le scénario de bout en bout avec un bouchon et rédigez le README",
            "25 minutes",
            "Un parcours qui fonctionne à une adresse",
          ],
        ],
      },
      rule: "À la maison, vous remplacerez le bouchon par le modèle, publierez le MVP et préparerez la soutenance intermédiaire de la semaine 11.",
    },
    {
      h: "Étape 1. Montrez le mécanisme de nouveauté sur le schéma",
      figure: {
        kind: "venn",
        title: "Le mécanisme de nouveauté est à l’intersection de trois conditions",
        center: "Mécanisme de nouveauté",
        items: [
          { title: "Déclaré au M1", text: "La carte des erreurs et l’anonymisation" },
          { title: "Sur le schéma", text: "Un bloc séparé que l’on peut montrer du doigt" },
          { title: "Testable", text: "Un test montrera que le bloc fonctionne" },
        ],
      },
      p: [
        "Pourquoi : à la soutenance, on vous demandera où se trouve, dans le prototype, ce qui vous distingue des analogues. La réponse doit être un bloc du schéma, pas une phrase.",
        "Le schéma doit comporter un bloc précis qui réalise la déclaration de nouveauté du M1. Dans le cas, la carte des erreurs et l’anonymisation ont été déclarées : sur le schéma, ce sont donc des blocs séparés.",
      ],
      rule: "Si vous ne pouvez pas montrer le mécanisme de nouveauté sur le schéma, il n’y a pas de nouveauté dans le prototype.",
    },
    {
      h: "Étape 1. Dessinez un schéma de 5 à 8 blocs",
      figure: {
        kind: "chain",
        title: "Le parcours d’une solution dans le cas fil rouge",
        start: "Texte de la solution",
        end: "Journal",
        items: [
          "Anonymisation : code, nouveauté",
          "Découpage en étapes : code",
          "Diagnostic selon la carte des erreurs : modèle, nouveauté",
          "Vérification de la sortie : code",
          "Interface : le professeur décide",
        ],
      },
      p: [
        "Pourquoi : le schéma montre où le modèle est vraiment nécessaire. Chaque bloc confié au code est moins cher, plus rapide et plus prévisible.",
        "Le schéma explique ce que deviennent les données de l’entrée au résultat. Faites avec du code tout ce que du code ordinaire sait faire : c’est prévisible, gratuit et plus facile à vérifier. Laissez au modèle le travail sur le sens.",
      ],
      table: {
        head: ["Bloc dans le cas", "Ce qu’il fait", "Qui le fait"],
        rows: [
          ["1. Entrée", "Reçoit le texte de la solution", "Code"],
          [
            "2. Anonymisation (nouveauté)",
            "Remplace les noms, la classe et l’école par des étiquettes",
            "Code",
          ],
          ["3. Découpage", "Divise la solution en étapes", "Code"],
          [
            "4. Diagnostic selon la carte des erreurs (nouveauté)",
            "Trouve la cause de l’erreur et choisit l’étape suivante",
            "Modèle",
          ],
          [
            "5. Vérification de la sortie",
            "Y a-t-il une citation de la solution, le format est-il correct",
            "Code",
          ],
          [
            "6. Interface",
            "Affiche le tableau ; le professeur prend la décision",
            "Code et une personne",
          ],
          ["7. Journal", "Consigne ce qui a été vérifié et ce que cela a coûté", "Code"],
        ],
      },
    },
    {
      h: "Étape 1. Séparez les couches : interface, serveur, base de données",
      figure: {
        kind: "cards",
        title: "Ce que chaque couche ne doit pas faire",
        items: [
          {
            title: "Navigateur",
            text: "Écrans et formulaires",
            note: "Ni clés ni vérification des droits",
          },
          {
            title: "Serveur",
            text: "Logique et appel du modèle",
            note: "Ne pas faire confiance aux données du navigateur",
          },
          {
            title: "Base de données",
            text: "Utilisateurs, enregistrements, journal",
            note: "Pas de vraies données personnelles dans une base de test",
          },
          {
            title: "Connexion et rôles",
            text: "Qui vous êtes et ce que vous avez le droit de faire",
            note: "Ne pas écrire sa propre cryptographie",
          },
        ],
      },
      p: [
        "Pourquoi : l’agent écrira le code de n’importe quelle couche, mais si vous n’avez pas fixé les frontières, la clé finira dans le navigateur et la vérification des droits là où il est facile de la contourner.",
        "Un prototype que des gens utilisent a trois couches. L’agent écrira le code de n’importe laquelle, mais c’est vous qui fixez les frontières entre elles : ce que voit le navigateur, ce que décide le serveur et ce que stocke la base de données.",
      ],
      table: {
        head: ["Couche", "Ce qu’elle fait", "Un choix typique pour un MVP", "Ce qu’elle ne doit pas faire"],
        rows: [
          [
            "Interface (frontend)",
            "Écrans, formulaires, états de chargement et d’erreur",
            "React avec des composants prêts à l’emploi (Next.js, TanStack Start), Tailwind CSS",
            "Stocker des clés et vérifier les droits",
          ],
          [
            "Serveur (backend, API)",
            "Logique, appels au modèle avec la clé, vérification des droits",
            "Les fonctions serveur du framework, Node.js ou Python (FastAPI)",
            "Faire confiance aux données du navigateur sans vérification",
          ],
          [
            "Base de données",
            "Utilisateurs, enregistrements, journal",
            "PostgreSQL ; pour un prototype d’entraînement, SQLite",
            "Stocker de vraies données personnelles dans une base de test",
          ],
          [
            "Connexion et rôles",
            "Qui vous êtes et ce que vous avez le droit de faire",
            "Un fournisseur de connexion prêt à l’emploi ou une bibliothèque éprouvée",
            "Écrire sa propre cryptographie",
          ],
        ],
      },
      rule: "On ne peut pas faire confiance au navigateur : tout ce qui décide « autorisé ou non » se vérifie sur le serveur.",
      example:
        "Le parcours d’une requête dans le cas : le professeur colle la solution d’un élève → un serveur au Kazakhstan vérifie les droits et enregistre la saisie → seul le texte de la solution, sans le nom de l’élève, part vers le modèle → l’analyse est enregistrée dans la base et s’affiche à l’écran.",
    },
    {
      h: "Étape 2. Choisissez le pattern le plus simple",
      figure: {
        kind: "stages",
        title: "Les patterns, du simple au complexe",
        here: "Le cas",
        current: 1,
        items: [
          { title: "Une requête", text: "La tâche se résout en une étape" },
          { title: "Une chaîne d’étapes", text: "Les étapes sont connues à l’avance" },
          { title: "RAG", text: "Appuyé sur vos documents" },
          { title: "Agent", text: "Le chemin dépend des données" },
          { title: "Agent + critique", text: "Un second appel vérifie le premier" },
          { title: "Plusieurs agents", text: "Les solutions simples n’ont pas suffi" },
        ],
      },
      p: [
        "Pourquoi : chaque pas vers la droite ajoute du coût, du délai et de nouvelles erreurs. La complexité doit se justifier par le résultat des tests, pas par l’impression produite.",
      ],
      table: {
        head: ["Pattern", "Quand l’utiliser"],
        rows: [
          ["Une requête", "La tâche se résout en une étape"],
          ["Une chaîne d’étapes", "Les étapes sont connues à l’avance. Commencez par là"],
          ["RAG", "La réponse doit s’appuyer sur vos documents"],
          ["Un agent avec des outils", "Le chemin dépend des données intermédiaires"],
          [
            "Agent + critique",
            "Une erreur coûte cher : un second appel vérifie le premier. Plus cher, mais moins d’erreurs",
          ],
          ["Plusieurs agents", "Il est prouvé que les options simples ne suffisent pas"],
        ],
      },
      rule: "N’ajoutez de la complexité que lorsqu’un test a montré que l’option plus simple ne fonctionne pas.",
      example:
        "Dans le cas, on a choisi une chaîne d’étapes : les étapes sont les mêmes pour chaque solution, et la carte des 20 erreurs tient dans la requête. Un critique sous forme de second appel ne sera ajouté que si les tests de la leçon 10 montrent plus de 13 % d’oublis.",
    },
    {
      h: "Étape 3. Calculez le coût et fixez des limites",
      figure: {
        kind: "equation",
        title: "Le coût du cas fil rouge",
        caption: "Prix indicatifs : entrée 1 $ pour 1 M de jetons, sortie 4 $ pour 1 M.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "0,004 $", label: "un appel" },
          { value: "20", label: "appels par lot" },
          { value: "0,08 $", label: "un lot de 10 copies" },
          { value: "1 000", label: "lots par mois" },
          { value: "80 $", label: "par mois" },
        ],
      },
      p: [
        "Pourquoi : un prototype au coût imprévisible ne peut pas être confié à des gens pour une expérimentation. Le calculer avant le lancement montre si vous tenez dans le budget.",
        "Coût d’une tâche ≈ ((jetons d’entrée × prix) + (jetons de sortie × prix)) × nombre d’appels. Vérifiez les prix sur la page du fournisseur : ils changent souvent, et d’un modèle à l’autre ils varient d’un facteur de plusieurs dizaines.",
        "Une limite de débit (rate limit) est une limite de requêtes et de jetons par période. La mise en cache du prompt rend les répétitions moins chères si le début de la requête est identique. Fixez les bornes à l’avance : combien on peut dépenser et combien de temps attendre.",
      ],
      example:
        "Prix indicatifs : entrée 1 $ pour 1 M de jetons, sortie 4 $ pour 1 M. Pour un appel : 2 000 jetons en entrée et 500 en sortie = 0,002 $ + 0,002 $ = 0,004 $. Un lot de 10 solutions, 2 appels par solution (analyse et étape suivante) = 0,08 $. 1 000 lots par mois = 80 $.",
    },
    {
      h: "Étape 4. Dessinez les écrans du scénario",
      figure: {
        kind: "cards",
        title: "Les quatre états de chaque écran",
        items: [
          {
            title: "Chargement",
            text: "L’analyse est en cours",
            note: "« Analyse de la solution… »",
          },
          {
            title: "Vide",
            text: "Pas encore de données",
            note: "« Collez le texte d’une solution »",
          },
          {
            title: "Erreur",
            text: "Ce qui s’est passé et que faire",
            note: "« Le fichier dépasse 1 Mo, raccourcissez-le »",
          },
          { title: "Succès", text: "Le résultat", note: "Un tableau d’analyse avec des citations" },
        ],
      },
      p: [
        "Pourquoi : un professeur ne va pas se creuser la tête devant un écran peu clair. Les wireframes révèlent les étapes superflues avant que l’agent ne les programme.",
        "L’UX, c’est le chemin d’une personne vers le résultat : combien d’étapes, où elle hésite, ce qu’elle voit quand quelque chose ne va pas. L’UI, c’est l’apparence des écrans. D’abord le scénario et les wireframes, puis les couleurs et les polices : un bel écran ne rattrapera pas des étapes superflues.",
      ],
      list: [
        "Un écran, une tâche principale et un bouton principal.",
        "Le système montre toujours son état : chargement, vide, erreur, succès (heuristiques de Nielsen).",
        "Une erreur dit ce qui s’est passé et comment corriger, pas « Erreur 500 ».",
        "Le téléphone d’abord : l’écran fonctionne sur une largeur de 375 px sans défilement horizontal.",
        "Les notations de la matière sont celles dont on a l’habitude : les formules via KaTeX, pas « x^2/3 ».",
        "Accessibilité selon les WCAG 2.2 : contraste du texte d’au moins 4,5:1, étiquettes sur les champs, utilisation au clavier.",
        "Un système de design : les mêmes boutons, marges et couleurs ; donnez à l’agent un lien vers les composants, pas « fais joli ».",
      ],
      example:
        "Un test avec cinq utilisateurs : donnez-leur la tâche « analyser une solution », taisez-vous et notez où la personne a bloqué. Selon Jakob Nielsen, cinq personnes trouvent la plupart des problèmes d’une interface.",
    },
    {
      h: "Étape 5. Construisez un seul scénario de bout en bout",
      figure: {
        kind: "route",
        title: "Du bouchon à la soutenance",
        items: [
          {
            title: "Scénario avec un bouchon",
            result: "Le parcours de l’entrée au tableau",
            tag: "Cours",
          },
          { title: "Bouchon → modèle", result: "Une vraie analyse", tag: "Maison", home: true },
          {
            title: "Publication et README",
            result: "Le MVP à une adresse",
            tag: "Maison",
            home: true,
          },
          {
            title: "Soutenance intermédiaire",
            result: "15 points",
            tag: "Semaine 11",
            home: true,
          },
        ],
      },
      p: [
        "Pourquoi : un seul scénario qui fonctionne jusqu’au bout teste l’hypothèse. Dix fonctions commencées ne testent rien.",
        "Un MVP est un produit minimal pour tester l’hypothèse, pas une version réduite de tout ce que vous aviez prévu. Construisez d’abord le parcours de l’entrée au résultat avec un bouchon à la place du modèle, puis branchez le modèle. Vous verrez ainsi rapidement que toute la chaîne fonctionne.",
      ],
      table: {
        head: ["Dans le MVP du cas", "Pas maintenant"],
        rows: [
          ["Chargement d’une solution en .txt", "Photos de cahiers et scans"],
          ["Analyse selon 20 erreurs typiques", "Un éditeur de la carte des erreurs"],
          ["Un tableau d’analyse avec des citations", "L’envoi d’exercices directement à l’élève"],
          ["Un journal des vérifications", "Comptes personnels et rôles"],
        ],
      },
    },
    {
      h: "Étape 5. Décrivez le modèle de données avant le code",
      figure: {
        kind: "formula",
        title: "Les entités du cas fil rouge",
        parts: [
          { label: "Utilisateur", value: "Le professeur" },
          { label: "Solution", value: "Texte anonymisé" },
          { label: "Analyse", value: "Étape, citation, cause" },
          { label: "Erreur typique", value: "Tirée de la carte" },
        ],
      },
      p: [
        "Pourquoi : l’agent écrit vite des tables, mais vous seul pouvez décider quelles données sont nécessaires et où, parmi elles, se trouvent les données personnelles.",
        "Avant de confier la base de données à l’agent, décrivez les entités, les champs et les liens : « solution », « erreur typique », « analyse », « utilisateur ». L’agent écrit vite des tables, mais décider quelles données sont vraiment nécessaires et où se trouvent les données personnelles, c’est à vous.",
      ],
      table: {
        head: ["Décision", "Pourquoi"],
        rows: [
          [
            "Une base relationnelle (PostgreSQL) par défaut",
            "Liens, transactions, outils et hébergement éprouvés",
          ],
          [
            "Chaque table a une clé primaire ; les liens passent par des clés étrangères",
            "Pas de doublons ni d’enregistrements « orphelins »",
          ],
          [
            "Le schéma ne change que par des migrations",
            "Chaque changement est reproductible et peut être annulé",
          ],
          [
            "Des index sur les champs de recherche et de lien",
            "Les requêtes ne ralentissent pas quand les données augmentent",
          ],
          [
            "Un utilisateur de base séparé avec des droits minimaux",
            "Une clé d’application qui a fuité ne permettra pas de tout supprimer",
          ],
          [
            "Des sauvegardes planifiées et des tests de restauration",
            "Une sauvegarde à partir de laquelle on n’a jamais restauré peut ne pas fonctionner",
          ],
        ],
      },
      rule: "En développement et dans les prompts : uniquement des données synthétiques ou anonymisées. Les données personnelles n’apparaissent qu’en production, dans une base située au Kazakhstan.",
    },
    {
      h: "Étape 5. Rédigez le README et préparez la soutenance",
      figure: {
        kind: "formula",
        title: "Les cinq sections du README",
        parts: [
          { label: "Objet", value: "Quoi et pour qui" },
          { label: "Lancement", value: "Comment l’ouvrir" },
          { label: "Exemple", value: "Que saisir" },
          { label: "Limites", value: "Ce qu’il ne sait pas faire" },
          { label: "IA", value: "Où et comment elle est utilisée" },
        ],
      },
      p: [
        "Pourquoi : le README est lu par l’enseignant, les experts et vous-même un mois plus tard. Si l’on ne peut pas lancer le projet à partir de lui, pour eux le projet n’existe pas.",
        "Le README explique à une personne extérieure ce qu’est le projet et comment le lancer : objet, lancement, exemple, limites, utilisation de l’IA.",
        "À la soutenance intermédiaire (semaine 11), montrez le schéma avec le mécanisme de nouveauté, un scénario de bout en bout en direct, l’estimation des coûts et le README.",
      ],
    },
  ],
  terms: [
    ["Mécanisme de nouveauté", "Le bloc du prototype qui réalise la déclaration de nouveauté"],
    [
      "Schéma d’architecture",
      "Les blocs du prototype et le parcours des données de l’entrée au résultat",
    ],
    ["Agent + critique", "Un second appel au modèle vérifie le premier"],
    ["Limite de débit (rate limit)", "Une limite du nombre de requêtes et de jetons"],
    ["Mise en cache du prompt", "La réutilisation du début d’une requête"],
    ["MVP", "Un seul scénario de bout en bout pour tester l’hypothèse"],
    [
      "Bouchon (stub)",
      "Un remplaçant provisoire d’une partie du système avec une réponse fixe",
    ],
    ["README", "Comment comprendre, lancer et vérifier le projet"],
    ["Frontend", "La partie de l’application dans le navigateur : écrans et formulaires"],
    ["Backend", "La partie serveur : logique, clés, accès à la base de données"],
    ["API", "Les règles selon lesquelles l’interface dialogue avec le serveur"],
    ["UX", "Le chemin de l’utilisateur vers le résultat"],
    ["UI", "L’apparence et les éléments des écrans"],
    ["Wireframe", "Une maquette schématique d’écran, sans mise en forme"],
    ["Système de design", "Un ensemble de composants prêts à l’emploi et de règles de style"],
    ["Migration", "Une modification consignée du schéma de la base de données"],
  ],
  templates: [
    {
      name: "Estimation des coûts",
      body: "Entrée par appel : [N] jetons × [prix pour 1 M]\nSortie par appel : [N] jetons × [prix pour 1 M]\nAppels par tâche : [N]\nCoût d’une tâche : [montant]\nTâches par mois : [N]\nCoût par mois : [montant]\nSource et date des prix : [lien, date]",
    },
    {
      name: "README",
      body: "Objet : [quel problème il résout et pour qui]\nLancement : [lien ou étapes]\nExemple : [entrée → résultat]\nLimites : [ce qu’il ne sait pas faire, où il se trompe]\nUtilisation de l’IA : [modèle, ce qu’a fait l’agent, ce qu’une personne a vérifié]\nAuteurs : [qui]",
    },
    {
      name: "Prompt : critique de l’architecture",
      body: "Voici le schéma du prototype : [blocs]. Problème : [Problem Statement]. Nouveauté : [déclaration].\nTrouve les blocs qu’on peut supprimer ou remplacer par du code ordinaire. Montre où des données se perdent, ce qui se passe quand le modèle se trompe et si le mécanisme de nouveauté est visible. Ne fais pas d’éloges ; liste uniquement les problèmes.",
    },
    {
      name: "Cahier des charges d’interface pour l’agent",
      body: "Utilisateur : [qui]\nTâche principale de l’écran : [une action]\nScénario : [étape 1 → étape 2 → résultat]\nÉtats : chargement, vide, erreur, succès\nTéléphone : 375 px de large sans défilement horizontal\nAccessibilité : contraste, étiquettes des champs, utilisation au clavier\nComposants : [système de design ou bibliothèque]\nÀ ne pas faire : [ce qui est superflu]",
    },
    {
      name: "Modèle de données",
      body: "Entité | Champs et types | Clé primaire | Liens | Données personnelles éventuelles | Lieu de stockage\n[solution] | [id, texte, date] | [id] | [utilisateur] | [non] | [PostgreSQL, Kazakhstan]",
    },
    {
      name: "Prompt : schéma de base et protection des données",
      body: "Crée un schéma PostgreSQL pour le prototype : tables [entités du modèle de données]. Ne touche pas au reste de la logique.\n- Stocke les mots de passe uniquement sous forme de hachage (Argon2id ou bcrypt), jamais en clair.\n- Prends la chaîne de connexion à la base dans la variable d’environnement DATABASE_URL, pas dans le code.\n- N’envoie au modèle externe que le texte de la tâche, sans noms ni identifiants des utilisateurs.\nDans les commentaires du schéma, indique quels champs sont des données personnelles. À la fin, montre dans quel fichier le mot de passe est haché et où la requête au modèle est construite.",
    },
  ],
  practice: {
    title: "Du schéma au MVP",
    minutes: 65,
    steps: [
      "Étape 1. Dessinez un schéma de 5 à 8 blocs selon les couches « interface, serveur, base de données », faites ressortir en couleur le mécanisme de nouveauté et indiquez pour chaque bloc : code ou modèle. (15 min)",
      "Étape 2. Choisissez un pattern et justifiez pourquoi rien de plus simple ne convient. (5 min)",
      "Étape 3. Calculez le coût d’une tâche et de 1 000 tâches par mois. (10 min)",
      "Étape 4. Dessinez les wireframes de 3 à 5 écrans du scénario et vérifiez-les avec le cahier des charges d’interface : états, téléphone, accessibilité. (10 min)",
      "Étape 5. Confiez à l’agent le scénario de bout en bout avec un bouchon à la place du modèle et vérifiez-le à l’adresse. (20 min)",
      "Étape 5. Rédigez un brouillon de README. (5 min)",
    ],
    deliverable:
      "Un schéma + une estimation des coûts + un scénario de bout en bout avec un bouchon + un brouillon de README.",
  },
  homework: [
    "Étape 5. Remplacez le bouchon par le vrai modèle et faites fonctionner le scénario sur des données synthétiques.",
    "Étape 5. Publiez le MVP à une adresse, finalisez le README et préparez une démonstration pour la soutenance intermédiaire de la semaine 11.",
    "Étape 5. Décrivez le modèle de données selon le modèle : entités, clés, liens, où se trouvent les données personnelles et où elles seront stockées.",
  ],
  checklist: [
    "Le mécanisme de nouveauté est visible sur le schéma comme un bloc séparé.",
    "Chaque bloc indique s’il s’agit de code ou du modèle.",
    "Le pattern choisi est justifié : pourquoi rien de plus simple.",
    "L’estimation des coûts indique la source et la date des prix.",
    "Le scénario de bout en bout va de l’entrée au résultat à une adresse publique.",
    "Le README contient les limites et une section sur l’utilisation de l’IA.",
    "Les couches sont séparées : les clés et la vérification des droits ne sont que sur le serveur.",
    "L’écran principal a été vérifié sur 375 px de large et avec le cahier des charges d’interface.",
    "Vous avez trouvé vous-même dans le code où le mot de passe est haché et où la requête au modèle est construite.",
  ],
  mistakes: [
    "Commencer par un système multi-agents. D’abord une chaîne simple.",
    "Faire un MVP de 10 fonctions dont aucune n’est terminée.",
    "Ne pas calculer le coût. Un prototype réussi peut s’avérer plus cher que le travail manuel.",
    "Confier au modèle ce que du code ordinaire fait de façon fiable.",
    "Dessiner un schéma sans mécanisme de nouveauté.",
    "Vérifier les droits uniquement dans l’interface : un bouton caché ne protège pas les données.",
    "Modifier le schéma de la base à la main, sans migrations.",
  ],
  quiz: [
    {
      q: "Par quel pattern commencez-vous ?",
      options: ["Plusieurs agents", "Agent + critique", "Une chaîne d’étapes"],
      correct: 2,
      why: "L’architecture la plus simple qui fonctionne est la base. On n’ajoute de la complexité que lorsqu’elle s’est révélée nécessaire.",
    },
    {
      q: "Une requête : 2 000 jetons en entrée à 1 $ le million, 500 en sortie à 4 $ le million. Le coût ?",
      options: ["0,004 $", "0,04 $", "0,0004 $"],
      correct: 0,
      why: "0,002 $ + 0,002 $ = 0,004 $ par appel.",
    },
    {
      q: "Un lot, c’est 20 appels au modèle, et un appel coûte 0,004 $. Combien coûtent 1 000 lots ?",
      options: ["8 $", "80 $", "800 $"],
      correct: 1,
      why: "0,004 $ × 20 = 0,08 $ par lot, × 1 000 = 80 $.",
    },
    {
      q: "Le mécanisme de nouveauté ne peut pas être montré sur le schéma. Qu’est-ce que cela signifie ?",
      options: [
        "Le prototype n’a pas encore de nouveauté",
        "Le schéma est trop simple",
        "La nouveauté se verra à la soutenance",
      ],
      correct: 0,
      why: "La nouveauté doit être réalisée par un bloc précis ; sinon, elle reste une déclaration.",
    },
    {
      q: "Quel MVP est le bon ?",
      options: [
        "10 fonctions, aucune terminée",
        "Un seul scénario de bout en bout qui teste l’hypothèse",
        "Une belle interface sans résultat",
      ],
      correct: 1,
      why: "Le but d’un MVP est de tester l’hypothèse, pas de montrer tout le plan.",
    },
    {
      q: "Que vaut-il mieux confier à du code ordinaire plutôt qu’au modèle ?",
      options: [
        "Rapprocher le raisonnement d’un élève d’une erreur typique",
        "Expliquer la cause d’une erreur",
        "Remplacer les noms par des étiquettes lors de l’anonymisation",
      ],
      correct: 2,
      why: "Le code est prévisible et gratuit. Le modèle est nécessaire là où le sens compte.",
    },
    {
      q: "Où vérifiez-vous si un utilisateur peut ouvrir le travail de quelqu’un d’autre ?",
      options: [
        "Dans l’interface : cacher le bouton",
        "Sur le serveur, à chaque requête",
        "Nulle part, si le lien est long",
      ],
      correct: 1,
      why: "On peut envoyer une requête au serveur en contournant l’interface, c’est donc le serveur qui vérifie les droits.",
    },
    {
      q: "Qu’est-ce qui relève de l’UX plutôt que de l’UI ?",
      options: ["La couleur du bouton", "Le nombre d’étapes jusqu’au résultat", "La police du titre"],
      correct: 1,
      why: "L’UX, c’est le chemin vers le résultat ; l’UI, c’est l’apparence.",
    },
    {
      q: "La base est sauvegardée chaque nuit, mais la restauration à partir de la sauvegarde n’a jamais été testée. Qu’est-ce que cela signifie ?",
      options: [
        "Les données sont protégées de façon fiable",
        "On ne sait pas si la sauvegarde fonctionnera : testez la restauration",
        "Les sauvegardes sont inutiles s’il y a HTTPS",
      ],
      correct: 1,
      why: "Une sauvegarde n’a de valeur que si l’on peut restaurer à partir d’elle.",
    },
  ],
};
