import type { Lesson } from "../types";

export const lesson3: Lesson = {
  id: "m5-l3",
  num: 18,
  title: "Commercialisation, lancement et plan sur 90 jours",
  hours: 2,
  goal: "Passer du modèle à l’action : commercialisation, droits, candidature, démo, plan.",
  outcome:
    "Une évaluation du projet selon les critères de commercialisation du Kazakhstan, un registre des droits, un passeport de candidature et un plan sur 90 jours avec des critères d’arrêt.",
  theory: [
    {
      h: "Pourquoi cette leçon : le chemin du prototype au marché demande un plan",
      figure: {
        kind: "stages",
        title: "Le niveau de maturité technologique du cas",
        here: "Le cas aujourd’hui",
        current: 2,
        items: [
          { title: "TRL 1–2", text: "Idée et concept" },
          { title: "TRL 3–5", text: "Maquette et MVP" },
          { title: "TRL 6", text: "Le prototype a passé l’expérimentation" },
          { title: "TRL 7", text: "Un pilote chez un client" },
          { title: "TRL 8–9", text: "Un produit avec des clients" },
        ],
      },
      p: [
        "Le modèle est calculé et le pitch est construit. Il faut maintenant décider comment, concrètement, le résultat arrivera sur le marché : une licence, une start-up ou une mise en œuvre en interne ; à qui appartiennent les droits ; quels programmes de soutien conviennent ; et que faire dans les 90 prochains jours.",
        "Voici les règles du Kazakhstan en vigueur en novembre 2026. C’est un repère, pas un conseil juridique : les conditions des programmes changent, vérifiez donc chacune sur la page officielle.",
      ],
      rule: "Ne surestimez pas le niveau de maturité : il est vérifié lors de l’expertise. Les publications, les titres de protection et la documentation servent de confirmation.",
      example:
        "La NASA a inventé l’échelle TRL dans les années 1970 pour distinguer une technologie qui fonctionne en laboratoire d’une technologie qu’on peut envoyer en vol. Aujourd’hui, on évalue les projets et les subventions selon cette échelle dans le monde entier, y compris au Kazakhstan.",
    },
    {
      h: "Ce que sont la commercialisation, le TRL, un registre des droits et un passeport de candidature",
      figure: {
        kind: "formula",
        title: "Le passeport de lancement",
        parts: [
          { label: "Voie", value: "Licence, start-up, mise en œuvre" },
          { label: "TRL", value: "Avec une confirmation" },
          { label: "Critères", value: "8 notes de 1 à 9" },
          { label: "Droits", value: "Un registre" },
          { label: "Plan", value: "90 jours avec une règle d’arrêt" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : que faut-il décider et mettre par écrit pour que le résultat arrive sur le marché légalement et de façon réaliste ?",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          [
            "Commercialisation",
            "Appliquer les résultats de la recherche pour les mettre sur le marché et en tirer un revenu",
            "Pour choisir une voie vers le marché",
          ],
          [
            "TRL",
            "Le niveau de maturité technologique, une échelle de 1 à 9",
            "Exigé par les subventions et les expertises",
          ],
          [
            "Service de valorisation",
            "Le service de l’université qui s’en occupe",
            "Le premier endroit où poser les questions de droits",
          ],
          [
            "Registre des droits",
            "Ce qui est à vous, ce qui est à d’autres, et sur quelle base",
            "Un partenaire et un programme le demanderont",
          ],
          [
            "Passeport de candidature",
            "Un indicateur — une version — une source",
            "Les chiffres ne divergent pas d’un document à l’autre",
          ],
          [
            "Critère d’arrêt",
            "Une condition pour réviser le plan",
            "Ne pas passer des mois sur ce qui ne marche pas",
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
          { title: "Décisions", result: "Ce qu’il faut maintenant", tag: "5 min" },
          { title: "Voie et TRL", result: "Méthode et niveau", tag: "10 min" },
          { title: "Critères", result: "8 notes avec confirmation", tag: "15 min" },
          { title: "Droits", result: "Un registre des droits", tag: "10 min" },
          {
            title: "Programme et plan",
            result: "Passeport de candidature, 90 jours",
            tag: "20 min",
          },
        ],
      },
      p: [
        "Dans cette leçon, vous constituez un passeport de lancement. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Décidez si une immatriculation, un statut et un programme sont nécessaires maintenant",
            "5 minutes",
            "Une liste de décisions",
          ],
          [
            "2",
            "Choisissez une méthode de commercialisation et déterminez le TRL",
            "10 minutes",
            "Voie et niveau",
          ],
          [
            "3",
            "Notez le projet selon les 8 critères de l’expertise",
            "15 minutes",
            "Une auto-évaluation",
          ],
          ["4", "Établissez un registre des droits", "10 minutes", "Un registre"],
          [
            "5",
            "Choisissez un programme et rédigez un plan sur 90 jours",
            "20 minutes",
            "Un passeport de candidature et un plan",
          ],
        ],
      },
      rule: "Commencez par le critère le plus faible : le plan sur 90 jours doit combler précisément celui-là.",
    },
    {
      h: "Étape 1. Distinguez trois décisions",
      figure: {
        kind: "cards",
        title: "Trois décisions différentes",
        items: [
          {
            title: "Immatriculation",
            text: "Entrepreneur individuel (IP) ou TOO (≈ SARL)",
            note: "Quand l’argent apparaît",
          },
          {
            title: "Statut",
            text: "Par exemple, participant d’Astana Hub",
            note: "Quand les revenus viennent de l’informatique",
          },
          {
            title: "Programme",
            text: "Un accélérateur ou une subvention",
            note: "Quand il faut des mentors ou de l’argent",
          },
        ],
      },
      p: [
        "Pourquoi : on les confond souvent, alors que chacune a ses propres exigences et qu’aucune ne remplace les autres.",
      ],
      table: {
        head: ["Décision", "Ce que c’est", "Quand c’est nécessaire"],
        rows: [
          [
            "Immatriculation d’une entreprise",
            "Une entreprise individuelle (IP) ou une société à responsabilité limitée (TOO)",
            "Quand apparaissent l’argent et les contrats",
          ],
          [
            "Statut",
            "Par exemple, participant d’Astana Hub : une entreprise du Kazakhstan dont au moins 90 % des revenus proviennent d’activités prioritaires",
            "Quand le revenu principal vient d’un produit informatique",
          ],
          [
            "Entrée dans un programme",
            "Un accélérateur, une subvention",
            "Quand il faut des mentors, des clients ou de l’argent",
          ],
        ],
      },
    },
    {
      h: "Étape 1. Décidez quand et comment vous immatriculer",
      figure: {
        kind: "contrast",
        title: "IP et TOO",
        bad: "IP (entrepreneur individuel)",
        good: "TOO (≈ SARL)",
        rows: [
          ["Plus simple et moins cher à gérer", "Davantage de déclarations"],
          ["Vous répondez sur vos biens personnels", "Une personne morale distincte"],
          ["Difficile de répartir des parts", "On peut répartir des parts"],
          [
            "Une seule personne, de petits contrats",
            "Associés, investisseurs, clients entreprises",
          ],
        ],
      },
      p: [
        "Pourquoi : s’immatriculer trop tôt, c’est des déclarations inutiles ; trop tard, c’est un contrat perdu.",
        "Les déclencheurs : un pilote payant, un contrat avec une organisation, une subvention, une embauche, un investissement. Avant cela, l’immatriculation n’est pas obligatoire. Elle se fait sur eGov.kz.",
        "Un nouveau Code des impôts est en vigueur depuis le 1er janvier 2026 : les articles plus anciens sur la fiscalité peuvent donc être dépassés. Choisissez le régime fiscal avec un comptable.",
      ],
    },
    {
      h: "Étape 2. Choisissez une méthode de commercialisation",
      figure: {
        kind: "cards",
        title: "Quatre méthodes (loi n° 103-VIII, art. 42)",
        items: [
          {
            title: "Licence",
            text: "Le droit d’utilisation contre paiement",
            note: "Les droits restent à vous",
          },
          {
            title: "Cession des droits",
            text: "Vendre les droits en totalité",
            note: "Si vous ne le développerez pas vous-même",
          },
          { title: "Start-up", text: "Une nouvelle entreprise", note: "Équipe et demande" },
          {
            title: "Production propre",
            text: "L’université l’applique elle-même",
            note: "Le résultat sert en interne",
          },
        ],
      },
      p: [
        "Pourquoi : la méthode détermine avec qui vous négociez, ce que vous formalisez et ce que reçoit l’auteur.",
        "La commercialisation est l’application pratique des résultats de la recherche pour mettre sur le marché des biens, des procédés et des services nouveaux ou améliorés et en tirer un revenu. Le texte principal est la loi du Kazakhstan n° 103-VIII « Sur la politique scientifique et technologique » (2024). Elle a remplacé la loi distincte sur la commercialisation n° 381-V : les documents qui citent l’ancienne loi peuvent donc être dépassés.",
      ],
      table: {
        head: ["Méthode (art. 42)", "Ce que c’est", "Quand elle convient"],
        rows: [
          [
            "Licence",
            "Le droit d’utiliser le résultat contre paiement ; les droits eux-mêmes restent à vous",
            "Une entreprise est prête à le mettre en œuvre",
          ],
          [
            "Cession des droits",
            "Vendre les droits exclusifs en totalité",
            "Vous ne prévoyez pas de développer le produit vous-même",
          ],
          [
            "Start-up",
            "Une nouvelle entreprise fondée sur le résultat",
            "Il y a une équipe et une demande confirmée",
          ],
          [
            "Production propre",
            "L’organisation applique elle-même le résultat",
            "L’université ou l’entreprise a elle-même besoin du résultat",
          ],
        ],
      },
      example:
        "L’agent qui vérifie les solutions des élèves pourrait être concédé sous licence à un réseau d’écoles ou développé en abonnement dans votre propre start-up.",
    },
    {
      h: "Étape 2. Déterminez le TRL honnêtement",
      figure: {
        kind: "outcomes",
        title: "Comment un niveau se confirme",
        items: [
          {
            title: "Confirmé",
            text: "Un rapport d’expérimentation, une publication, une documentation",
            tone: "go",
          },
          { title: "En partie", text: "Ne fonctionne que sur vos propres données", tone: "change" },
          {
            title: "Surestimé",
            text: "Un niveau plus élevé que les critères remplis",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : le TRL montre à quel point un développement est proche du marché. Au Kazakhstan, il est déterminé selon la méthodologie de l’arrêté n° 8 du 10 janvier 2025, qui comporte un tableau 2 distinct pour les sciences sociales et humaines, l’éducation et les arts. Un niveau n’est atteint que si ses critères sont entièrement remplis.",
      ],
      table: {
        head: ["TRL", "Ce que cela signifie", "Dans le cas du cours (repère)"],
        rows: [
          [
            "1–2",
            "L’idée et le concept sont formulés ; les domaines d’application sont clairs",
            "Le Passeport du problème",
          ],
          [
            "3–4",
            "Une maquette a été construite ; les caractéristiques clés et le fonctionnement ont été testés",
            "Un scénario de bout en bout avec un bouchon, les premiers tests",
          ],
          [
            "5",
            "Le fonctionnement est démontré sur une maquette détaillée, dans des conditions proches du réel",
            "Le MVP sur le jeu de référence",
          ],
          [
            "6",
            "Le fonctionnement est démontré sur un prototype grandeur nature, dans des conditions réalistes",
            "Le prototype final a passé l’expérimentation avec des professeurs",
          ],
          [
            "7",
            "Le prototype fonctionne au sein de systèmes en exploitation, dans des conditions réelles",
            "Un pilote dans une école privée",
          ],
          [
            "8",
            "Un produit réel a été testé dans les conditions d’exploitation prévues",
            "Une version finie avec les premiers clients",
          ],
          [
            "9",
            "La technologie est démontrée sous sa forme finale ; la décision de lancement est en cours",
            "Le produit est prêt à la vente",
          ],
        ],
      },
      rule: "Ne surestimez pas le niveau : il est vérifié lors de l’expertise d’État. Les publications, les titres de protection et la documentation servent de confirmation.",
    },
    {
      h: "Étape 3. Notez le projet selon les critères de l’expertise",
      figure: {
        kind: "scores",
        title: "L’auto-évaluation du cas (exemple), de 1 à 9",
        max: 9,
        mark: 5,
        markLabel: "Repère pour une candidature",
        items: [
          { name: "Pertinence", score: 6, verdict: "Passeport du problème, marché", pass: true },
          {
            name: "Potentiel scientifique et technique",
            score: 6,
            verdict: "Nouveauté confirmée au M3",
            pass: true,
          },
          {
            name: "Préparation à la commercialisation",
            score: 4,
            verdict: "Pas de pilote chez un client",
          },
          { name: "Risques", score: 5, verdict: "Il y a une carte des risques", pass: true },
          { name: "Étude de marché", score: 4, verdict: "3 entretiens avec des acheteurs" },
          {
            name: "Indicateurs économiques",
            score: 5,
            verdict: "Économie unitaire calculée",
            pass: true,
          },
          { name: "Plan financier", score: 3, verdict: "Pas de budget" },
          { name: "Cofinancement", score: 1, verdict: "Pas de partenaire" },
        ],
      },
      p: [
        "Pourquoi : les projets qui demandent une subvention de l’État passent une expertise technologique et une expertise économique (marketing) selon l’arrêté n° 517 du 7 novembre 2024. Chaque point est noté de 1 à 9. La décision de financement est prise par le Conseil scientifique national.",
        "Ces critères sont utiles même sans subvention : c’est une liste de questions toute prête pour n’importe quel projet. Les notes les plus basses montrent quoi faire dans les 90 prochains jours.",
      ],
      table: {
        head: ["Expertise", "Critère", "Ce qui est vérifié", "Ce qu’il faut reprendre du cours"],
        rows: [
          [
            "Technologique",
            "Pertinence",
            "L’importance pour l’économie mondiale et nationale, la cohérence avec les priorités",
            "Le Passeport du problème, l’estimation du marché",
          ],
          [
            "Technologique",
            "Potentiel scientifique et technique",
            "La nouveauté, la comparaison avec les analogues, la faisabilité",
            "La matrice des analogues, la déclaration de nouveauté",
          ],
          [
            "Technologique",
            "Préparation à la commercialisation",
            "L’atteignabilité de l’objectif, la compétence de l’équipe, les ressources matérielles",
            "Le rapport d’expérimentation, le prototype, l’équipe",
          ],
          [
            "Technologique",
            "Risques",
            "Les risques techniques et de production",
            "La carte des risques",
          ],
          [
            "Économique",
            "Étude de marché",
            "La demande des entreprises, les consommateurs, le marché cible, une taille de marché confirmée, les avantages",
            "Entretiens, TAM/SAM/SOM, lettres d’intention",
          ],
          [
            "Économique",
            "Indicateurs économiques",
            "Le modèle économique, le coût de revient et le prix, la taille de l’équipe, les matières premières et fournitures",
            "Lean Canvas, économie unitaire",
          ],
          [
            "Économique",
            "Plan financier",
            "La justification du montant demandé et le budget",
            "Le plan sur 90 jours, le budget",
          ],
          [
            "Économique",
            "Cofinancement",
            "1 point par tranche de 3 % de cofinancement, jusqu’à 9",
            "Un contrat avec un partenaire",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Établissez à qui appartiennent les droits",
      figure: {
        kind: "equation",
        title: "Le minimum de l’auteur en cas de licence (loi n° 103-VIII, art. 49)",
        items: [
          { value: "Montant du contrat", label: "redevances comprises" },
          { value: "30 %", label: "au moins" },
          { value: "À l’auteur", label: "si les droits sont à l’employeur" },
        ],
        ops: ["×", "="],
      },
      p: [
        "Pourquoi : la rémunération de l’auteur dépend de qui détient les droits : réglez donc cette question au début du projet. Les articles ci-dessous sont ceux de la loi n° 103-VIII.",
      ],
      table: {
        head: ["Situation", "Ce qui est prévu", "Article"],
        rows: [
          [
            "Le résultat a été créé avec des fonds publics",
            "Les droits appartiennent à l’organisme de recherche, sauf si le contrat avec l’auteur en dispose autrement",
            "Art. 33",
          ],
          [
            "Le résultat a été créé avec une entreprise",
            "Les droits appartiennent conjointement aux parties, sauf si le contrat en dispose autrement",
            "Art. 33",
          ],
          [
            "Création du résultat, droits détenus par l’employeur",
            "L’auteur reçoit au moins un salaire mensuel moyen, sauf si le contrat en dispose autrement",
            "Art. 49",
          ],
          [
            "Mise en œuvre dans la production propre",
            "L’auteur reçoit au moins 100 MCI (indice de calcul mensuel) par an, soit 432 500 ₸ en 2026, pendant la durée du titre de protection",
            "Art. 49",
          ],
          [
            "Licence ou cession des droits",
            "L’auteur reçoit au moins 30 % du montant du contrat, redevances comprises",
            "Art. 49",
          ],
          [
            "L’auteur est fondateur de la start-up",
            "La part de l’auteur dans le capital social est d’au moins 15 %",
            "Art. 49",
          ],
        ],
      },
      rule: "Dans une université ou un organisme de recherche, commencez par le service de valorisation (centre de commercialisation) : c’est son métier. Mieux vaut signer l’accord sur les droits avant le début du projet.",
    },
    {
      h: "Étape 4. Établissez un registre des droits",
      figure: {
        kind: "matrix",
        title: "Le registre des droits du cas",
        head: ["Matériel", "Droits détenus par l’auteur", "Il y a une base", "Il y a une preuve"],
        rows: [
          { name: "Code du prototype", cells: ["+", "+", "+"] },
          { name: "La bibliothèque React", cells: ["−", "+", "+"] },
          { name: "Modèle via API", cells: ["−", "+", "±"] },
          { name: "Copies synthétiques", cells: ["+", "+", "+"] },
          { name: "La carte des erreurs de l’école", cells: ["−", "+", "+"] },
        ],
        legend:
          "+ oui · ± en partie · − non. Vous pouvez utiliser ce qui appartient à d’autres s’il y a une base : une licence, les conditions du service ou un contrat.",
      },
      p: [
        "Pourquoi : le registre montre ce qui, dans le projet, est à vous, ce qui est à d’autres et sur quelle base vous l’utilisez. Un partenaire comme un programme de soutien le demandera.",
      ],
      table: {
        head: ["Matériel", "Titulaire", "Base", "Restrictions", "Preuve"],
        rows: [
          [
            "Code du prototype",
            "L’auteur",
            "Créé par l’auteur avec l’agent",
            "Hors mission confiée par l’employeur",
            "L’historique Git, le journal",
          ],
          [
            "La bibliothèque React",
            "Les auteurs de la bibliothèque",
            "Licence MIT",
            "Conserver la mention de copyright",
            "Le tableau des licences",
          ],
          [
            "Modèle via API",
            "Le fournisseur",
            "Conditions du service",
            "Ce qu’on a le droit d’envoyer",
            "Lien et date",
          ],
          ["Copies synthétiques", "L’auteur", "Créées pour le projet", "Aucune", "Le journal"],
          [
            "La carte des erreurs de l’école",
            "Le client",
            "Le contrat de pilote",
            "Uniquement pour ce client",
            "Le contrat",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Choisissez un programme selon ses conditions réelles",
      figure: {
        kind: "route",
        title: "Un chemin réaliste après le cours",
        items: [
          {
            title: "Prototype et pilote",
            result: "Les droits et un premier pilote",
            tag: "Service de valorisation",
          },
          {
            title: "Une entreprise prête à le mettre en œuvre",
            result: "Un contrat de licence",
            tag: "Juriste",
          },
          {
            title: "Équipe et clients",
            result: "Accélération, subvention pour start-up",
            tag: "Astana Hub, QazInnovations",
          },
          {
            title: "Brevet, partenaire, TRL 6+",
            result: "Une subvention de l’État",
            tag: "Fonds de la science",
          },
        ],
      },
      p: [
        "Pourquoi : l’erreur la plus courante est de viser d’emblée une grosse subvention. Il manque en général à un prototype de cours un brevet, un partenaire et des ventes, et ce sont justement les objectifs des étapes suivantes.",
        "Les subventions de commercialisation sont accordées par la SA « Fonds de la science », et l’expertise est réalisée par le Centre national d’expertise scientifique et technique de l’État. Voici les conditions du concours 2026–2028 ; elles peuvent changer à chaque nouveau concours. Si votre résultat est un logiciel, réglez la question de la protection à l’avance : le concours exige un brevet, alors que les programmes d’ordinateur en tant que tels ne sont pas considérés comme des inventions (loi sur les brevets, art. 6).",
      ],
      table: {
        head: ["Exigence de la subvention de l’État 2026–2028", "Condition"],
        rows: [
          ["Niveau de maturité", "TRL 6 ou plus au moment de la candidature"],
          [
            "Protection du résultat",
            "Un brevet en vigueur, avec confirmation des droits à la date de la candidature",
          ],
          [
            "Enregistrement",
            "La recherche achevée est inscrite au registre public des résultats du Centre d’expertise",
          ],
          [
            "Candidat",
            "Une entité de recherche accréditée ou un établissement d’enseignement autonome",
          ],
          [
            "Bénéficiaire de la subvention",
            "Une entreprise en activité (3 ans d’activité, 10 M ₸ d’impôts par an ou 50 M ₸ de chiffre d’affaires) ou une start-up créée après la victoire",
          ],
          [
            "Cofinancement",
            "En argent : à partir de 25 % pour les universités et les organismes de recherche publics, de 30 % pour une start-up, de 45 % pour les autres entreprises",
          ],
          ["Montant", "Jusqu’à 250 M ₸ par projet"],
          [
            "Équipe",
            "3 à 5 personnes diplômées du supérieur, dont un responsable marketing et un comptable avec au moins 3 ans d’expérience",
          ],
          [
            "Résultat",
            "Des revenus pendant le projet d’au moins 15 % du montant de la subvention, puis 3 ans de comptes rendus",
          ],
          [
            "Domaines",
            "10 priorités, dont les TIC et l’IA, une éducation de qualité et le numérique dans l’apprentissage, et le tourisme",
          ],
        ],
      },
      rule: "Les conditions des programmes changent. Vérifiez chaque exigence sur la page officielle du programme et notez le lien et la date dans le passeport de candidature.",
    },
    {
      h: "Étape 5. Constituez un passeport de candidature",
      figure: {
        kind: "chain",
        title: "Chaque exigence mène à un document",
        start: "Une exigence du programme",
        end: "Un document du dossier",
        items: ["La page officielle et la date", "Un indicateur — une version", "Une source"],
      },
      p: [
        "Pourquoi : si des documents différents donnent des temps de correction différents, on cesse de vous faire confiance. Le passeport de candidature garde tous les chiffres au même endroit.",
      ],
      list: [
        "Chaque exigence du programme → la page officielle → un document.",
        "Passeport de candidature : un indicateur — une version — une source. Si des documents différents donnent des temps différents, on cesse de vous faire confiance.",
        "Démo : un scénario fiable sur des données sûres, plus un enregistrement de secours.",
      ],
    },
    {
      h: "Étape 5. Rédigez un plan sur 90 jours avec des critères d’arrêt",
      figure: {
        kind: "timeline",
        title: "Le plan sur 90 jours du cas",
        unit: "jours",
        items: [
          { from: 0, to: 30, label: "3 lettres d’intention" },
          { from: 30, to: 60, label: "1 pilote payant" },
          { from: 60, to: 90, label: "3 abonnements" },
        ],
      },
      p: [
        "Pourquoi : un plan sans critère d’arrêt se transforme en des mois de travail sur ce qui ne marche pas. Trois périodes. Pour chacune : un objectif, une valeur de départ, un indicateur cible, un budget et un critère d’arrêt, c’est-à-dire la condition à laquelle le plan est révisé. Il s’écrit à l’avance, comme le critère d’échec de l’hypothèse au M1.",
      ],
      table: {
        head: ["Jours", "Objectif", "Indicateur", "Budget", "Critère d’arrêt"],
        rows: [
          [
            "1–30",
            "Confirmer la demande des acheteurs",
            "0 → 3 lettres d’intention",
            "100 000 ₸",
            "Aucune lettre : revoir le segment",
          ],
          [
            "31–60",
            "Lancer un pilote payant",
            "0 → 1 pilote",
            "200 000 ₸",
            "Personne n’est prêt à payer : revoir la valeur",
          ],
          [
            "61–90",
            "Gagner les premiers clients",
            "0 → 3 abonnements",
            "300 000 ₸",
            "Les clients ne renouvellent pas : analyser les raisons",
          ],
        ],
      },
      rule: "Commencez le plan par le critère le plus faible de l’auto-évaluation. Dans le cas, ce sont le cofinancement et le plan financier : les 30 premiers jours vont donc aux lettres d’intention et au budget.",
    },
  ],
  terms: [
    [
      "Déclencheurs d’immatriculation",
      "Un pilote payant, un contrat, une subvention, une embauche, un investissement",
    ],
    [
      "Commercialisation",
      "Appliquer les résultats de la recherche pour mettre sur le marché des biens, des procédés et des services et en tirer un revenu",
    ],
    ["TRL", "Le niveau de maturité technologique, une échelle de 1 à 9"],
    [
      "Contrat de licence",
      "Le droit d’utiliser un résultat contre paiement ; les droits restent au titulaire",
    ],
    [
      "Service de valorisation",
      "Une organisation ou un service universitaire chargé de la commercialisation des résultats",
    ],
    ["Fonds de la science", "Une société anonyme qui accorde des subventions de commercialisation"],
    [
      "Cofinancement",
      "Les fonds du candidat ou d’un partenaire apportés au projet en plus de la subvention",
    ],
    ["Registre des droits", "Matériel, titulaire, base, restrictions, preuve"],
    ["Passeport de candidature", "Un indicateur — une version — une source"],
    ["Critère d’arrêt", "Une condition pour réviser le plan"],
  ],
  templates: [
    {
      name: "Plan sur 90 jours",
      body: "Périodes 1–30, 31–60, 61–90 : objectif, valeur de départ, indicateur cible, budget, critère d’arrêt",
    },
    {
      name: "Auto-évaluation selon les critères de l’expertise",
      body: "Critère | Note de 1 à 9 | Ce qui la confirme | Ce qu’il faut renforcer\nPertinence\nPotentiel scientifique et technique\nPréparation à la commercialisation\nRisques\nÉtude de marché\nIndicateurs économiques\nPlan financier\nCofinancement",
    },
    {
      name: "Questions pour le service de valorisation",
      body: "1. À qui appartiennent les droits sur mon résultat ?\n2. Quel titre de protection convient, et que ne dois-je pas publier avant le dépôt ?\n3. Quel TRL confirmeriez-vous, et que manque-t-il pour le niveau suivant ?\n4. Quelle méthode est réaliste : une licence, une start-up ou une mise en œuvre à l’université ?\n5. Quels programmes et partenaires conviennent maintenant ?",
    },
    {
      name: "Registre des droits",
      body: "Matériel | Titulaire | Base d’utilisation | Restrictions | Preuve",
    },
  ],
  practice: {
    title: "Passeport de lancement",
    minutes: 60,
    steps: [
      "Étape 1. Décidez lesquelles des 3 décisions il vous faut maintenant. (5 min)",
      "Étape 2. Choisissez une méthode de commercialisation et déterminez le TRL du projet à l’aide du tableau. (10 min)",
      "Étape 3. Notez le projet selon les 8 critères de 1 à 9 et indiquez ce qui confirme chaque note. (15 min)",
      "Étape 4. Établissez un registre des droits couvrant tous les matériaux du projet. (10 min)",
      "Étape 5. Choisissez un programme (un accélérateur ou une subvention), notez ses exigences avec des liens vers les pages officielles et réunissez les indicateurs dans un passeport de candidature. (10 min)",
      "Étape 5. Rédigez un plan sur 90 jours avec des critères d’arrêt, en commençant par le critère le plus faible. (10 min)",
    ],
    deliverable:
      "Passeport de lancement : une évaluation selon les critères + un registre des droits + un passeport de candidature + un plan sur 90 jours.",
  },
  homework: [
    "Étape 5. Montrez une démo de 3 minutes à un expert et notez ses retours.",
    "Étape 4. Apportez les questions du modèle au service de valorisation de votre université et ajoutez les réponses au plan sur 90 jours.",
  ],
  checklist: [
    "Une méthode de commercialisation est choisie, et on comprend pourquoi.",
    "Le TRL est indiqué, avec ce qui le confirme.",
    "Chacun des 8 critères a une note et une confirmation.",
    "On sait à qui appartiennent les droits sur le résultat et sur les composants de tiers.",
    "Chaque exigence du programme a un lien vers la page officielle et la date de vérification.",
    "Le plan sur 90 jours comporte des critères d’arrêt.",
  ],
  mistakes: [
    "S’appuyer sur la loi n° 381-V : elle n’est plus en vigueur ; c’est désormais la loi n° 103-VIII qui s’applique.",
    "Surestimer le TRL. Une démonstration sur vos propres données ne signifie pas encore un fonctionnement en conditions réalistes.",
    "Publier le résultat avant d’avoir réglé la question de la protection.",
    "Reprendre les conditions d’un concours passé : elles changent, lisez donc la documentation en vigueur.",
    "Considérer la subvention de l’État comme la seule voie. Il est souvent plus réaliste de commencer par une licence ou un pilote.",
  ],
  quiz: [
    {
      q: "Lequel de ces événements déclenche l’immatriculation d’une entreprise ?",
      options: ["Le premier entretien", "Un pilote payant", "La publication d’un déploiement"],
      correct: 1,
      why: "Recevoir de l’argent au titre d’un contrat exige une personne morale ou une entreprise individuelle.",
    },
    {
      q: "Le projet a maintenant un associé et un investisseur, et ses clients sont des entreprises. Quelle forme est en général plus pratique ?",
      options: ["TOO (≈ SARL)", "IP (entrepreneur individuel)", "Pas d’immatriculation"],
      correct: 0,
      why: "La forme TOO permet de répartir des parts ; c’est une personne morale distincte, et les entreprises travaillent plus facilement avec elle.",
    },
    {
      q: "Quelle loi régit aujourd’hui la commercialisation des résultats de la recherche au Kazakhstan ?",
      options: [
        "La loi sur la commercialisation n° 381-V",
        "Le Code civil ; il n’y a pas de règles particulières",
        "La loi n° 103-VIII « Sur la politique scientifique et technologique »",
      ],
      correct: 2,
      why: "La loi n° 103-VIII du 1er juillet 2024 a remplacé l’ancienne loi n° 381-V.",
    },
    {
      q: "Quel niveau de maturité était exigé au moment de la candidature au concours 2026–2028 ?",
      options: ["TRL 3 ou plus", "TRL 6 ou plus", "Uniquement TRL 9"],
      correct: 1,
      why: "La méthodologie et la documentation du concours exigent un niveau de départ d’au moins TRL 6.",
    },
    {
      q: "Les droits sont détenus par l’employeur, et le résultat a été transmis sous licence. À quoi l’auteur a-t-il droit ?",
      options: [
        "Au moins 30 % du montant du contrat",
        "À rien : les droits ne lui appartiennent pas",
        "Exactement un salaire mensuel moyen",
      ],
      correct: 0,
      why: "C’est ce que prévoit l’article 49 de la loi n° 103-VIII, et il n’y a pas de plafond.",
    },
    {
      q: "Comment le cofinancement est-il noté lors de l’expertise économique ?",
      options: [
        "Avoir un partenaire donne 9 points d’un coup",
        "Il n’influe pas sur la note",
        "1 point par tranche de 3 %, jusqu’à 9",
      ],
      correct: 2,
      why: "Cette échelle est fixée par l’arrêté n° 517. Le montant minimal est précisé séparément dans la documentation du concours.",
    },
    {
      q: "Vous avez un prototype après son expérimentation, mais ni brevet ni partenaire. Quelle étape est réaliste ?",
      options: [
        "Demander tout de suite une subvention de l’État",
        "Aller au service de valorisation et chercher un premier client",
        "Surestimer le TRL dans la candidature",
      ],
      correct: 1,
      why: "Sans brevet ni partenaire, les conditions du concours ne sont pas remplies. Commencez par les droits et un premier pilote.",
    },
  ],
};
