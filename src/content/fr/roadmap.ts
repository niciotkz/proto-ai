import type { RoadmapContent } from "@/lib/roadmap-plan";

export const roadmap: RoadmapContent = {
  example: {
    name: "Agent IA du professeur",
    description:
      "Un agent pour un professeur de mathématiques : il trouve l’erreur dans le raisonnement d’un élève, en explique la cause et propose l’étape d’apprentissage suivante. Le professeur vérifie la recommandation et prend la décision. Après Proto AI, il existe un prototype qui fonctionne et une expérimentation avec 12 participants.",
    audience: "Professeurs de mathématiques et élèves de la 7e à la 9e année",
    sector: "education",
    disciplines: "",
  },
  semesters: [
    {
      title: "Fondations",
      outcome: "Le prototype est devenu un projet Python clair, avec une valeur mesurable",
      disciplines: [
        {
          category: "engineering",
          discipline: "Python et algorithmes",
          topic: "Variables, fonctions, collections, exceptions, tests, Git",
          application:
            "Transférez le scénario principal du prototype en Python. Séparez l’entrée, le traitement et la sortie, et ajoutez la gestion des erreurs.",
          artifact: "Un dépôt avec un paquet Python et des tests",
          checks: [
            "Une personne qui découvre le projet le lance à partir du README",
            "Les tests couvrent les entrées normales, vides et invalides",
            "Aucun secret ni aucune donnée personnelle dans Git",
          ],
        },
        {
          category: "engineering",
          discipline: "Mathématiques et statistiques",
          topic: "Vecteurs, probabilités, échantillonnage, intervalles de confiance",
          application:
            "Transformez la valeur du prototype en hypothèse mesurable. Comparez le travail avec et sans le produit sur les mêmes tâches.",
          artifact: "Un indicateur de référence et un protocole de mesure",
          checks: [
            "L’indicateur et son unité sont définis",
            "La taille de l’échantillon et l’incertitude sont indiquées",
            "Une corrélation n’est pas présentée comme une causalité",
          ],
        },
        {
          category: "product",
          discipline: "Design et recherche utilisateur",
          topic: "CustDev, parcours utilisateur, accessibilité, UX",
          application:
            "Interrogez des membres du public. Retracez le chemin qui va du problème au résultat vérifié du produit.",
          artifact: "Une carte des scénarios et une maquette interactive",
          checks: [
            "Les entretiens séparent le problème de la solution proposée",
            "Le scénario principal fonctionne au clavier",
            "L’utilisateur peut corriger le résultat de l’agent",
          ],
        },
        {
          category: "responsibility",
          discipline: "Éthique et esprit critique",
          topic: "Limites de l’automatisation, consentement, biais",
          application:
            "Décrivez ce que le produit ne doit pas décider seul. Gardez une personne aux commandes et la possibilité de refuser l’IA.",
          artifact: "Une carte des risques et des règles de participation",
          checks: [
            "Les participants savent que l’IA est utilisée",
            "Une erreur peut être contestée et corrigée",
            "Il existe un scénario sans recommandation automatique",
          ],
        },
      ],
    },
    {
      title: "MVP qui fonctionne",
      outcome: "Le produit stocke des données, a une API et est prêt pour la recherche",
      disciplines: [
        {
          category: "engineering",
          discipline: "Bases de données et SQL",
          topic: "Schéma de données, SQL, migrations, droits d’accès",
          application:
            "Concevez la façon dont le produit stocke les entrées, les résultats et les corrections. Séparez l’identité de l’utilisateur du matériel destiné à l’analyse.",
          artifact: "Une base de données avec des migrations et un dictionnaire de données",
          checks: [
            "Les droits d’un utilisateur se limitent à ses propres données",
            "La suppression des données est testée",
            "Il existe une sauvegarde et un test de restauration",
          ],
        },
        {
          category: "engineering",
          discipline: "Développement web et API",
          topic: "HTTP, FastAPI, validation, interface, autorisation",
          application:
            "Reliez la logique Python à l’interface du prototype par une API. Montrez les états d’attente, d’échec et de correction.",
          artifact: "Un MVP avec une interface et une API documentée",
          checks: [
            "Une entrée invalide n’atteint jamais le traitement",
            "Les résultats des autres ne sont pas accessibles",
            "Une erreur du service ne fait pas perdre le travail de l’utilisateur",
          ],
        },
        {
          category: "research",
          discipline: "Méthodologie de la recherche",
          topic: "Hypothèses, revue de littérature, plan d’expérience",
          application:
            "Trouvez des analogues du produit et des articles de recherche. Notez précisément ce que l’expérimentation testera et en quoi votre solution se distingue.",
          artifact: "Une revue des analogues et un plan de recherche",
          checks: [
            "Chaque source a un lien vérifiable",
            "Les critères de succès sont écrits avant l’expérience",
            "Les limites et une explication alternative sont indiquées",
          ],
        },
        {
          category: "responsibility",
          discipline: "Droit et protection des données",
          topic: "Consentement, minimisation des données, licences, conservation",
          application:
            "Vérifiez les droits sur les matériaux et les dépendances. Définissez la base légale du traitement des données personnelles et leur lieu de stockage.",
          artifact: "Un registre des données et un audit des licences",
          checks: [
            "Les données ne sont collectées que pour la finalité déclarée",
            "La durée de conservation et la suppression sont définies",
            "Les exigences du Kazakhstan sur le stockage des données personnelles sont respectées",
          ],
        },
      ],
    },
    {
      title: "Intelligence",
      outcome: "Le modèle est testé sur des données ; le public et la valeur sont trouvés",
      disciplines: [
        {
          category: "engineering",
          discipline: "Apprentissage automatique",
          topic: "Découpage des données, référence, classification, évaluation",
          application:
            "Construisez un modèle simple pour l’une des tâches du produit. Comparez-le avec des règles et avec l’agent actuel sur un jeu mis de côté.",
          artifact: "Un modèle d’apprentissage automatique et un rapport reproductible",
          checks: [
            "Aucune fuite entre l’entraînement et l’évaluation",
            "Une référence, des indicateurs et une analyse des erreurs sont inclus",
            "Les données et la version du modèle sont consignées",
          ],
        },
        {
          category: "engineering",
          discipline: "Réseaux de neurones et LLM",
          topic: "Attention, tokenisation, prompts, sortie structurée",
          application:
            "Comparez plusieurs approches pour la partie IA du prototype. Choisissez selon la qualité, la latence et le coût, pas selon la célébrité du modèle.",
          artifact: "Une comparaison de modèles et un contrat de réponse",
          checks: [
            "La réponse passe une vérification de structure",
            "Le coût et la durée d’un scénario sont indiqués",
            "L’incertitude n’est pas cachée derrière un texte assuré",
          ],
        },
        {
          category: "product",
          discipline: "Marketing et positionnement",
          topic: "Segments, proposition de valeur, canaux, CustDev",
          application:
            "Choisissez un premier segment étroit du public. Testez pour quel résultat les gens sont prêts à utiliser le produit et à payer.",
          artifact: "Un positionnement et une expérience d’acquisition",
          checks: [
            "Il y a un segment, un problème et une alternative précis",
            "Les promesses s’appuient sur des mesures",
            "Le coût d’acquisition et la conversion sont consignés",
          ],
        },
        {
          category: "research",
          discipline: "Discipline appliquée du domaine",
          topic: "Critères d’experts, validité, contexte professionnel",
          application:
            "Demandez à un expert du domaine d’examiner les recommandations du produit. Transformez ses critères en grille d’évaluation.",
          artifact: "Une grille d’expert et un ensemble de réponses de référence",
          checks: [
            "La grille est testée sur plusieurs exemples",
            "Les cas litigieux et les désaccords entre experts sont inclus",
            "La justesse disciplinaire est séparée du style de la réponse",
          ],
          domain: true,
        },
      ],
    },
    {
      title: "Qualité prouvée",
      outcome:
        "Un agent fiable, une expérimentation reproductible et une protection contre les menaces",
      disciplines: [
        {
          category: "engineering",
          discipline: "RAG et agents intelligents",
          topic: "Recherche, embeddings, citation, outils",
          application:
            "Connectez au produit une base de connaissances vérifiée. L’agent n’utilise que les outils autorisés et montre ses sources.",
          artifact: "Une chaîne RAG et un agent contrôlé",
          checks: [
            "Les sources peuvent être ouvertes et vérifiées",
            "Sans preuves, l’agent refuse de répondre",
            "Les injections dans les documents ne changent pas les règles d’accès",
          ],
        },
        {
          category: "engineering",
          discipline: "Ingénierie de la qualité",
          topic: "Jeu de référence, régressions, charge, observabilité",
          application:
            "Constituez un ensemble de cas réels et difficiles. Chaque modification du prototype passe d’abord des vérifications automatiques.",
          artifact: "Un jeu d’évaluation et des vérifications CI",
          checks: [
            "Le jeu de référence ne sert pas à régler le modèle",
            "Une régression bloque la mise en production",
            "La qualité, la latence et le coût sont suivis ensemble",
          ],
        },
        {
          category: "research",
          discipline: "Communication scientifique",
          topic: "Expérimentation, reproductibilité, article, visualisation",
          application:
            "Menez l’expérimentation du produit selon un protocole écrit à l’avance. Préparez un rapport qu’une autre équipe de recherche peut reproduire.",
          artifact: "Un rapport d’expérimentation et un projet d’article",
          checks: [
            "Les données sont anonymisées et le consentement est obtenu",
            "Les résultats négatifs et les limites sont présentés",
            "Les conclusions ne vont pas au-delà des preuves recueillies",
          ],
        },
        {
          category: "responsibility",
          discipline: "Sécurité de l’IA",
          topic: "Modèle de menaces, injection de prompt, cas d’abus, audit",
          application:
            "Vérifiez comment le produit se comporte face à des entrées malveillantes et quand le modèle échoue. Limitez les droits des outils et les actions de l’agent.",
          artifact: "Un modèle de menaces et un protocole de red team",
          checks: [
            "Aucune action dangereuse n’a lieu automatiquement",
            "Les données sensibles n’entrent pas dans les journaux",
            "Chaque risque critique a une protection et un responsable",
          ],
        },
      ],
    },
    {
      title: "Déploiement réel",
      outcome:
        "Le produit fonctionne dans une organisation partenaire ; son économie et ses mises en production sont testées",
      disciplines: [
        {
          category: "engineering",
          discipline: "DevOps et infrastructure cloud",
          topic: "Conteneurs, CI/CD, staging, supervision, retour arrière",
          application:
            "Déployez le produit dans un environnement de test et automatisez la mise en production. Vérifiez la reprise après une mise à jour ratée.",
          artifact: "Un staging, un pipeline et des instructions de retour arrière",
          checks: [
            "Les environnements de test et de production sont séparés",
            "Le retour arrière est testé en pratique",
            "Les journaux ont une durée de conservation et des accès limités",
          ],
        },
        {
          category: "product",
          discipline: "Économie et entrepreneuriat",
          topic: "Économie unitaire, offres tarifaires, budget, contrats",
          application:
            "Calculez le coût du scénario complet du produit, y compris l’IA, l’infrastructure et l’assistance. Comparez le prix avec la valeur pour le public.",
          artifact: "Un modèle financier et un plan de ventes d’essai",
          checks: [
            "Le calcul inclut les coûts variables et fixes",
            "La sensibilité à la hausse de la charge est montrée",
            "Le prix repose sur un test de la demande, pas sur une supposition",
          ],
        },
        {
          category: "product",
          discipline: "Gestion de produit",
          topic: "Priorités, feuille de route, analytique, équipe",
          application:
            "Choisissez l’amélioration qui apporte le plus de valeur à l’utilisateur. Organisez les retours, l’assistance et le travail de l’équipe.",
          artifact: "Un plan de versions et une analytique produit",
          checks: [
            "Chaque fonctionnalité a une hypothèse testable",
            "Les indicateurs ne récompensent pas ce qui nuit à l’utilisateur",
            "Quelqu’un est responsable de l’assistance et des erreurs",
          ],
        },
        {
          category: "responsibility",
          discipline: "Pratique professionnelle",
          topic: "Déploiement d’essai, formation, évolution des processus",
          application:
            "Intégrez le produit dans le travail réel du public. Convenez des règles d’usage, de l’assistance et des critères d’arrêt de l’essai.",
          artifact: "Un essai dans une organisation partenaire et un journal des retours",
          checks: [
            "Le partenaire connaît les limites du produit",
            "Les participants ont reçu des instructions et de l’aide",
            "Les conditions d’arrêt ont été convenues à l’avance",
          ],
        },
      ],
    },
    {
      title: "Production",
      outcome: "La soutenance PRR, le diplôme et un lancement maîtrisé du produit",
      disciplines: [
        {
          category: "engineering",
          discipline: "Ingénierie de production",
          topic: "SLO, charge, incidents, sauvegardes, exploitation",
          application:
            "Soumettez le produit à des tests de charge et de panne. Consignez les objectifs de disponibilité et de latence, le budget et la procédure de réaction.",
          artifact: "Production Readiness Review",
          checks: [
            "La charge correspond au plan prévu pour de vrais utilisateurs",
            "La reprise et le retour arrière d’urgence sont testés",
            "Chaque signal de panne a un responsable et des instructions",
          ],
        },
        {
          category: "product",
          discipline: "Mise sur le marché du produit",
          topic: "Lancement, ventes, prise en main, rétention, assistance",
          application:
            "Menez un lancement maîtrisé pour le public choisi. Suivez l’utilité, l’usage répété et les demandes d’assistance.",
          artifact: "Un plan de lancement et un rapport sur la première version",
          checks: [
            "Il existe un canal d’assistance et de retours",
            "Le prix et les conditions sont clairs pour l’utilisateur",
            "La croissance ne dégrade ni la qualité ni la sécurité",
          ],
        },
        {
          category: "research",
          discipline: "Projet de diplôme et soutenance du produit",
          topic: "Nouveauté scientifique, preuves, démonstration",
          application:
            "Réunissez les résultats d’ingénierie et de recherche autour d’un seul produit. Montrez le chemin du prototype au système en fonctionnement.",
          artifact: "Mémoire de diplôme, démo et portfolio",
          checks: [
            "Chaque affirmation s’appuie sur un livrable",
            "La démo inclut une panne et une reprise, pas seulement un succès",
            "L’apport personnel et l’usage de l’IA sont déclarés",
          ],
        },
        {
          category: "responsibility",
          discipline: "Passage à l’échelle responsable",
          topic: "Audit, accessibilité, risques, développement durable",
          application:
            "Réévaluez les risques du produit avec un nouveau public. Vérifiez l’accessibilité, les plaintes, le coût et les conséquences de l’automatisation.",
          artifact: "Un audit du produit et un plan pour l’année suivante",
          checks: [
            "Les groupes vulnérables sont inclus dans l’examen",
            "Les utilisateurs peuvent refuser l’IA et supprimer leurs données",
            "Les risques connus et les limites d’usage sont publiés",
          ],
        },
      ],
    },
  ],
  sectors: {
    education: {
      object: "les travaux des élèves et les recommandations",
      example:
        "analyse de l’erreur → cause → étape d’apprentissage suivante ; la décision finale reste au professeur",
      subject: "Pédagogie et psychologie de l’apprentissage",
    },
    business: {
      object: "les demandes des clients et les opérations de travail",
      example:
        "demande → proposition vérifiée → confirmation par un employé ; comparer le temps de traitement et la qualité",
      subject: "Management et processus métier",
    },
    health: {
      object: "les demandes anonymisées et les documents de référence",
      example:
        "demande → source vérifiée → orientation vers un spécialiste ; le produit ne pose pas de diagnostic et ne prescrit pas de traitement",
      subject: "Pratique fondée sur les preuves et éthique professionnelle",
    },
    general: {
      object: "les entrées et les résultats de votre scénario",
      example:
        "entrée → résultat vérifiable → décision du spécialiste ; mesurer le temps, la qualité et le taux d’erreurs",
      subject: "Le domaine disciplinaire de votre spécialité",
    },
  },
  invalid: "Indiquez le nom du prototype, son public et sa description (au moins 30 caractères).",
  forProduct: (name, text) => `Pour « ${name} » : ${text}`,
  objects: (objects) => `Ce sur quoi il travaille : ${objects}.`,
  checkExample: (example) => `Exemple de vérification : ${example}.`,
  audience: (audience) => `Public : ${audience}.`,
  briefCheck: (description) =>
    `Le scénario principal correspond à la description : ${description}`,
  extra: {
    topic: "Appliquer la discipline à votre propre produit",
    application: (discipline, name, audience) =>
      `Choisissez une méthode de « ${discipline} » et appliquez-la à la tâche de « ${name} ». Vérifiez ce qui a changé pour le public : ${audience}. Validez le résultat avec votre enseignant ou votre enseignante.`,
    artifact: (discipline, name) => `Rapport pratique : ${discipline} × ${name}`,
    checks: [
      "La méthode est nommée et justifiée",
      "Il y a un résultat avant et après son application",
      "Les limites sont discutées avec l’enseignant ou l’enseignante",
    ],
  },
  markdown: {
    title: (name) => `${name} — feuille de route sur 3 ans`,
    audience: (audience) => `Public : ${audience}`,
    note: "Un plan construit à partir de disciplines universelles ; faites-le valider au regard du cursus de votre université.",
    semester: (year, id, title) => `Année ${year} · Semestre ${id} : ${title}`,
    learn: (topic) => `À étudier : ${topic}`,
    artifact: (artifact) => `Livrable : ${artifact}`,
    marked: "Résultats cochés",
  },
};
