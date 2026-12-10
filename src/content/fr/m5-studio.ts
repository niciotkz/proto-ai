import type { StudioStep } from "../types";

// Version française de src/content/m5-studio.ts. Les identifiants des champs sont ceux de la version
// russe : les réponses d’un étudiant restent attachées aux mêmes champs, quelle que soit la langue.
export const m5Studio: Record<string, StudioStep[]> = {
  "m5-l1": [
    {
      example: [
        [
          "Utilisateur",
          "Un professeur de mathématiques : est-ce que ça fait gagner du temps, peut-on se fier au tableau",
        ],
        ["Acheteur", "Le directeur d’une école privée : l’abonnement sera-t-il rentable"],
        ["Prescripteur", "Le directeur adjoint : les données des élèves risquent-elles de fuiter"],
      ],
      fields: [
        {
          id: "roles",
          label: "Utilisateur, acheteur, prescripteur",
          hint: "Qui ils sont dans votre projet et ce qui compte pour chacun",
        },
      ],
    },
    {
      example: [
        [
          "Choix",
          "Écoles privées et centres de formation avec 1 à 3 professeurs de mathématiques",
        ],
        [
          "Pourquoi",
          "Le besoin est aigu, il y a un budget, l’accès passe par des professeurs que nous connaissons",
        ],
        ["Plus tard", "Les réseaux d’écoles : achats longs et services informatiques propres"],
      ],
      fields: [
        {
          id: "segment",
          label: "Le premier segment et pourquoi",
          hint: "Besoin, budget, accès : les trois sont-ils un oui ?",
        },
      ],
    },
    {
      example: [
        [
          "Valeur",
          "15 minutes × 52 lots = 13 heures × 5 000 ₸ = 65 000 ₸ de bénéfice par mois",
        ],
        ["Modèle", "Un abonnement de 25 000 ₸ par mois avec une limite de lots"],
        [
          "Canvas",
          "Problème et solution confirmés par le M1 et le M3 ; canaux et revenus sont des hypothèses",
        ],
      ],
      fields: [
        {
          id: "value",
          label: "Proposition de valeur",
          hint: "Pour [segment] qui a [problème], le produit apporte [bénéfice chiffré], contrairement à [alternative]",
        },
        {
          id: "pricing",
          label: "Modèle de paiement",
          hint: "Abonnement, paiement à l’usage, licence ; comment vous protégez la marge",
        },
        {
          id: "canvas",
          label: "Lean Canvas",
          hint: "9 blocs ; indiquez ce que les données confirment",
        },
      ],
    },
    {
      example: [
        ["TAM", "8 000 écoles × 25 000 ₸ × 12 = 2,4 Md ₸"],
        ["SAM", "1 500 écoles privées à Almaty et Astana = 450 M ₸"],
        [
          "SOM",
          "75 écoles en 1 à 3 ans = 22,5 M ₸ : une petite entreprise, pas un projet pour le capital-risque",
        ],
      ],
      fields: [
        {
          id: "market",
          label: "TAM / SAM / SOM par estimation ascendante",
          hint: "Clients × prix × fréquence, avec une source pour chaque nombre",
        },
      ],
    },
    {
      example: [
        [
          "Question 1",
          "Comment corrigez-vous les travaux des élèves aujourd’hui, et combien cela coûte-t-il à l’école ?",
        ],
        [
          "Question 2",
          "Quel service pour les professeurs avez-vous acheté en dernier, et sur quel budget ?",
        ],
        ["Question 3", "Qui a décidé, et qui aurait pu arrêter l’achat ?"],
      ],
      fields: [
        {
          id: "buyer-questions",
          label: "Questions pour l’acheteur",
          hint: "Sur les achats passés, le budget et le processus, pas sur l’avenir",
        },
      ],
    },
  ],
  "m5-l2": [
    {
      example: [
        ["Requêtes", "52 lots × 0,08 $ × 500 ₸ = 2 080 ₸"],
        ["Autres", "Hébergement et assistance 920 ₸"],
        ["COGS", "3 000 ₸ par mois et par client"],
      ],
      fields: [
        {
          id: "cogs",
          label: "COGS d’une tâche et d’un client",
          hint: "Le prix d’une requête avec sa source et sa date, l’hébergement, l’assistance",
        },
      ],
    },
    {
      example: [
        ["Marge", "(25 000 − 3 000) / 25 000 = 88 %"],
        ["LTV / CAC", "264 000 / 60 000 = 4,4"],
        ["Client actif", "500 lots : une marge de 16 %, il faut une limite"],
      ],
      fields: [
        {
          id: "unit-economics",
          label: "Marge, CAC, LTV",
          hint: "Formules et hypothèses : d’où viennent la durée de vie et le CAC",
        },
        {
          id: "heavy-user",
          label: "Le client le plus actif",
          hint: "Quelle est sa marge et quelle limite vous introduisez",
        },
      ],
    },
    {
      example: [
        ["Aujourd’hui", "Pilote : 1 école, payant"],
        ["Échelon suivant", "Un renouvellement de l’abonnement un mois plus tard"],
        ["Protection", "Une bibliothèque de cartes des erreurs et un professeur dans l’équipe"],
      ],
      fields: [
        {
          id: "traction",
          label: "Échelon de demande et étape suivante",
          hint: "Ce que les gens ont déjà fait, pas dit",
        },
        {
          id: "moat",
          label: "Protection contre la copie",
          hint: "Données, règles métier, intégrations, équipe ; pas un prompt",
        },
      ],
    },
    {
      example: [
        [
          "Problème",
          "Un professeur passe 43 minutes sur un lot et manque 13 % des causes",
        ],
        ["Traction", "Expérimentation : 43 → 28 minutes ; 3 lettres d’intention"],
        [
          "La demande",
          "600 000 ₸ pour 90 jours : pilotes et conquête des premières écoles",
        ],
      ],
      fields: [
        {
          id: "pitch",
          label: "Pitch deck, diapositive par diapositive",
          hint: "10 à 12 diapositives : problème, solution, différence, marché, modèle, traction, concurrents, équipe, plan, la demande",
        },
        {
          id: "team",
          label: "Accords dans l’équipe",
          hint: "Parts, rôles, vesting, ce qui se passe si un associé part",
        },
      ],
    },
    {
      example: [
        ["Passage 1", "4 minutes 10 secondes ; la demande a été oubliée"],
        ["Question d’un auditeur", "« Et si l’école ne renouvelle pas ? »"],
        ["Passage 2", "2 minutes 55 secondes ; la demande sur la dernière diapositive"],
      ],
      fields: [
        {
          id: "rehearsal",
          label: "Répétition et retours",
          hint: "Temps, ce que les auditeurs ont retenu, questions gênantes et réponses",
        },
      ],
    },
  ],
  "m5-l3": [
    {
      example: [
        [
          "Immatriculation",
          "Une entreprise individuelle (IP), dès qu’une école paie un pilote",
        ],
        ["Statut", "Pas encore nécessaire : les revenus ne viennent pas encore d’un produit informatique"],
        ["Programme", "Un accélérateur : il nous faut des mentors et un accès aux écoles"],
      ],
      fields: [
        {
          id: "decisions",
          label: "Lesquelles des trois décisions sont nécessaires maintenant",
          hint: "Immatriculation, statut, programme, et le déclencheur de chacune",
        },
      ],
    },
    {
      example: [
        ["Méthode", "Une start-up avec un abonnement pour les écoles privées"],
        ["TRL", "6 : le prototype a passé l’expérimentation avec des professeurs"],
        ["Confirmation", "Le rapport d’expérimentation et l’article du M4"],
      ],
      fields: [
        {
          id: "path",
          label: "Méthode de commercialisation",
          hint: "Licence, cession, start-up ou production propre, et pourquoi",
        },
        {
          id: "trl",
          label: "Le TRL et ce qui le confirme",
          hint: "Seulement un niveau dont les critères sont entièrement remplis",
        },
      ],
    },
    {
      example: [
        ["Le plus fort", "Pertinence et potentiel : 6 sur 9"],
        ["Le plus faible", "Cofinancement 1, plan financier 3"],
        [
          "Conclusion",
          "Les 30 premiers jours : un partenaire, des lettres d’intention et un budget",
        ],
      ],
      fields: [
        {
          id: "criteria",
          label: "Auto-évaluation selon les 8 critères",
          hint: "Une note de 1 à 9 et ce qui confirme chacune",
        },
      ],
    },
    {
      example: [
        ["Code", "L’auteur ; l’historique Git et le journal de l’agent"],
        ["Bibliothèques", "Licences MIT ; le tableau des licences"],
        [
          "La carte des erreurs de l’école",
          "Le client ; selon le contrat de pilote, pour lui seul",
        ],
      ],
      fields: [
        {
          id: "rights",
          label: "Registre des droits",
          hint: "Matériel | titulaire | base | restrictions | preuve",
        },
        {
          id: "office",
          label: "Les réponses du service de valorisation",
          hint: "Qui détient les droits, si une protection est nécessaire, quel TRL il confirmerait",
        },
      ],
    },
    {
      example: [
        [
          "Programme",
          "L’accélérateur d’Astana Hub : exigences notées avec un lien et une date",
        ],
        [
          "Passeport de candidature",
          "Le temps de correction est partout de 43 → 28 minutes ; une seule source, le rapport du M3",
        ],
        [
          "Plan",
          "1–30 : 3 lettres ; 31–60 : un pilote payant ; 61–90 : 3 abonnements",
        ],
      ],
      fields: [
        {
          id: "program",
          label: "Le programme et ses exigences",
          hint: "Chaque exigence → page officielle → date → document",
        },
        {
          id: "plan-90",
          label: "Plan sur 90 jours",
          hint: "Un objectif, un indicateur, un budget et un critère d’arrêt pour chaque période",
        },
      ],
    },
  ],
};
