// Université Kümis : le guide « Ne vous faites pas arnaquer », en français. Les identifiants,
// l’ordre et les réponses du quiz suivent src/content/kumis.ts (src/test/kumis.test.ts). Le cadre
// reste le Kazakhstan : tenge, police 102, eGov.
import type { KumisContent } from "../kumis";
import { kazpostImages } from "../kumis-images";

export const kumisFr: KumisContent = {
  audiences: {
    seniors: "Retraités",
    homemakers: "Personnes au foyer",
    everyone: "Tous les citoyens",
  },
  rules: [
    "Ne dites jamais à personne un code reçu par SMS",
    "Si l’on vous presse et vous fait peur, raccrochez",
    "Rappelez vous-même au numéro officiel",
    "Ne remettez pas d’argent à des coursiers ou à des inconnus",
    "Parlez à votre famille avant de virer de l’argent",
  ],
  scams: [
    {
      id: "bank-call",
      title: "« Un appel de la banque »",
      short:
        "Quelqu’un appelle, soi-disant du service de sécurité de la banque, et demande le code reçu par SMS.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "L’escroc se présente comme un employé de la banque, dit que « quelqu’un essaie de retirer de l’argent de votre carte » et vous demande de lire le code du SMS ou le numéro de la carte, ou de virer l’argent sur un « compte sécurisé ».",
      phrases: [
        "Ici le service de sécurité de la banque, il y a une opération suspecte sur votre carte",
        "Dites-moi le code pour annuler le virement",
        "Virez l’argent sur un compte protégé",
      ],
      signs: [
        "On vous demande le code du SMS ou le CVV (les 3 chiffres au dos de la carte)",
        "On vous presse et on vous fait peur",
        "On vous demande de n’en parler à personne",
      ],
      protect: [
        "Une banque ne demande JAMAIS le code d’un SMS",
        "Raccrochez et rappelez vous-même le numéro inscrit au dos de votre carte",
        "N’installez pas d’applications à la demande de votre interlocuteur",
      ],
      ifHappened: [
        "Appelez tout de suite la banque et bloquez la carte",
        "Appelez la police au 102",
        "Gardez le numéro qui vous a appelé",
      ],
      author: "Saoulé",
    },
    {
      id: "relative",
      title: "« Votre proche a des ennuis »",
      short: "Un appel en pleine nuit : « Maman, j’ai eu un accident, il me faut de l’argent ».",
      audience: ["seniors"],
      how: "La voix ressemble à celle de votre fils ou de votre petit-fils (parfois, elle est imitée par un réseau de neurones). Puis un « enquêteur » prend le téléphone et exige de l’argent pour « étouffer l’affaire ». Un coursier vient chercher l’argent.",
      phrases: [
        "Maman, j’ai des ennuis, ne pose pas de questions",
        "Je suis enquêteur, votre fils a renversé quelqu’un",
        "Donnez l’argent au chauffeur, il est en route",
      ],
      signs: [
        "Un appel la nuit ou tôt le matin",
        "On veut de l’argent liquide par un coursier",
        "On vous interdit d’appeler votre famille",
      ],
      protect: [
        "Raccrochez et appelez vous-même votre proche",
        "Convenez d’un « mot secret » avec votre famille",
        "Ne donnez jamais d’argent à des inconnus",
      ],
      ifHappened: [
        "Appelez immédiatement le 102",
        "Retenez l’apparence du coursier et le numéro de la voiture",
        "Prévenez votre famille",
      ],
    },
    {
      id: "social",
      title: "« Services sociaux, retraite, allocations »",
      short:
        "On vous promet une hausse de la retraite, une indemnité ou une vérification de votre carte de retraite.",
      audience: ["seniors"],
      how: "Des « agents de la protection sociale » ou des gens « de la caisse de retraite » appellent ou viennent chez vous. Ils proposent de recalculer votre retraite, mais il leur faut pour cela les données de votre carte ou « une petite somme pour le dossier ».",
      phrases: [
        "Vous avez droit à une indemnité de 30 000 tenges",
        "Il faut payer les frais d’État pour le dossier",
        "Donnez-nous les données de votre carte pour le versement",
      ],
      signs: [
        "Il faut d’abord payer pour recevoir",
        "Ils viennent sans prévenir",
        "Ils ne montrent aucune pièce d’identité",
      ],
      protect: [
        "Toutes les allocations se demandent en personne dans un centre de services publics (TsON) ou sur eGov",
        "Ne laissez pas entrer d’inconnus chez vous",
        "Vérifiez en appelant vous-même le centre de contact 1414",
      ],
      ifHappened: ["Appelez le 102", "Prévenez votre banque", "Avertissez vos voisins"],
    },
    {
      id: "online-shop",
      title: "Faux magasins en ligne",
      short: "Des produits très bon marché sur Instagram, sur Telegram ou sur des sites copiés.",
      audience: ["homemakers", "everyone"],
      how: "On crée une page avec de belles photos et des remises de 70 à 90 %. On demande un prépaiement intégral sur la carte d’un particulier. Après le paiement, le vendeur disparaît.",
      phrases: [
        "Plus que 2 exemplaires, l’offre se termine ce soir",
        "Uniquement avec prépaiement à 100 %",
        "Virez sur la carte du responsable",
      ],
      signs: [
        "Le prix est bien inférieur à celui du marché",
        "La page est récente et les commentaires sont fermés",
        "Paiement uniquement par virement sur une carte",
      ],
      protect: [
        "Achetez sur des places de marché de confiance",
        "Payez à la livraison",
        "Cherchez des avis sur le magasin",
      ],
      ifHappened: [
        "Contactez votre banque : un virement peut parfois être contesté",
        "Portez plainte auprès de la police",
        "Signalez la page au réseau social",
      ],
      author: "Zibagoul",
    },
    {
      id: "messenger",
      title: "WhatsApp et Telegram piratés",
      short:
        "Un « ami » écrit : « Prête-moi de l’argent jusqu’à demain » ou « Vote pour ma fille ».",
      audience: ["homemakers", "seniors", "everyone"],
      how: "Le compte d’une connaissance a été piraté. L’escroc demande un prêt ou envoie un lien vers un « vote » qui vole votre compte. Il demande aussi un code SMS qui vous aurait été « envoyé par erreur ».",
      phrases: [
        "Prête-moi 5 000 en urgence, je te rends tout demain",
        "Vote pour ma nièce, s’il te plaît",
        "Je t’ai envoyé un code par erreur, renvoie-le-moi",
      ],
      signs: [
        "Une façon d’écrire inhabituelle",
        "Une demande d’argent urgente",
        "Des liens et des codes",
      ],
      protect: [
        "Appelez votre ami et entendez sa voix avant de virer quoi que ce soit",
        "Ne transmettez jamais de codes",
        "Activez la validation en deux étapes dans WhatsApp",
      ],
      ifHappened: [
        "Récupérez le compte grâce à votre numéro de téléphone",
        "Avertissez tous vos contacts",
        "Changez vos mots de passe",
      ],
    },
    {
      id: "investment",
      title: "« Argent facile » et investissements",
      short:
        "On vous promet 30 % par mois, des cryptomonnaies ou un « travail à domicile » contre des likes.",
      audience: ["homemakers", "everyone"],
      how: "D’abord, on vous laisse gagner un peu pour que vous y croyiez. Puis on vous demande d’investir une grosse somme ou de « payer l’impôt pour retirer ». L’argent disparaît.",
      phrases: [
        "Revenu garanti, sans aucun risque",
        "Travail à domicile : des likes contre de l’argent",
        "Payez des frais pour retirer",
      ],
      signs: [
        "Un revenu élevé garanti",
        "Il faut faire venir des amis",
        "Il faut payer pour retirer son argent",
      ],
      protect: [
        "Un revenu élevé garanti, ça n’existe pas",
        "Vérifiez la licence de l’entreprise sur le site de l’Agence de régulation et de développement du marché financier",
        "Ne prenez pas de crédits pour « investir »",
      ],
      ifHappened: [
        "Arrêtez les virements, tout de suite",
        "Faites des captures d’écran de la conversation",
        "Adressez-vous à la police au 102",
      ],
    },
    {
      id: "door",
      title: "Escrocs à la porte",
      short: "« Agents du gaz », « vérification des compteurs », vendeurs d’« appareils miracles ».",
      audience: ["seniors", "homemakers"],
      how: "Ils se présentent comme venant du service du gaz, de la compagnie d’électricité ou d’une clinique. Ils vendent à prix gonflés des filtres inutiles, des compléments alimentaires et des appareils « qui guérissent », ou volent pendant que l’un d’eux détourne votre attention.",
      phrases: [
        "Contrôle du gaz programmé, le remplacement est obligatoire",
        "Un bilan de santé gratuit",
        "Une remise pour les retraités, aujourd’hui seulement",
      ],
      signs: [
        "La société de gestion de l’immeuble n’a prévenu personne",
        "Ils exigent un paiement sur place",
        "Ils sont venus à deux, et l’un détourne votre attention",
      ],
      protect: [
        "N’ouvrez pas la porte à des inconnus",
        "Appelez le service et vérifiez",
        "N’achetez rien sur le pas de la porte",
      ],
      ifHappened: [
        "Appelez le 102",
        "Vérifiez que tout est à sa place chez vous",
        "Rédigez une renonciation à l’achat : vous avez le droit de rendre le produit",
      ],
    },
    {
      id: "loan",
      title: "Un crédit à votre nom",
      short:
        "Avec les données de votre pièce d’identité, on contracte un microcrédit à votre nom.",
      audience: ["everyone", "seniors"],
      how: "On vous demande une photo de votre carte d’identité « pour une livraison », « pour un prix » ou « pour un emploi ». Puis on souscrit des crédits en ligne à votre nom.",
      phrases: [
        "Vous avez gagné un prix, envoyez-nous une photo de votre carte d’identité",
        "Pour l’emploi, il nous faut un selfie avec votre carte d’identité",
      ],
      signs: [
        "On vous demande des photos de documents dans une messagerie",
        "On vous demande un selfie avec votre carte d’identité",
      ],
      protect: [
        "N’envoyez pas de photos de vos documents à des inconnus",
        "Consultez régulièrement votre historique de crédit",
        "Ne donnez jamais à personne votre mot de passe eGov ni votre signature électronique",
      ],
      ifHappened: [
        "Contactez la banque ou l’organisme de microfinance, ainsi que la police",
        "Demandez votre historique de crédit",
        "Portez plainte pour escroquerie",
      ],
    },
    {
      id: "post",
      title: "« Kazpost » : un colis attend d’être payé",
      short: "Un SMS ou un message : « Votre colis est bloqué, payez la livraison via le lien ».",
      audience: ["seniors", "homemakers", "everyone"],
      how: "Des escrocs envoient des SMS et des messages WhatsApp ou Telegram au nom de Kazpost ou d’un service de livraison : le colis serait bloqué à cause d’une adresse erronée ou de droits de douane impayés. Le lien mène vers un faux site qui ressemble au vrai, où l’on vous demande les données de votre carte et le code SMS. Ensuite, l’argent est prélevé sur la carte.",
      phrases: [
        "Votre colis est bloqué à l’entrepôt, confirmez votre adresse via le lien",
        "Payez 150 tenges pour la livraison, sinon le colis sera renvoyé à l’expéditeur",
        "Saisissez les données de votre carte et le code de confirmation pour le recevoir",
      ],
      signs: [
        "Vous n’avez rien commandé, et pourtant il y a un « colis »",
        "Un lien vers un site étrange au lieu du site officiel post.kz",
        "On vous demande les données de la carte et un code SMS pour une petite somme",
        "On vous fait peur avec un délai : « c’est le dernier jour »",
      ],
      protect: [
        "Ne suivez pas les liens des SMS qui parlent de colis",
        "Vérifiez un numéro de suivi uniquement sur le site officiel ou dans l’application de la poste",
        "Appelez vous-même la poste au numéro officiel",
        "Ne saisissez jamais un code SMS sur un site reçu par message",
      ],
      ifHappened: [
        "Appelez tout de suite la banque et bloquez la carte",
        "Signalez-le à la police au 102",
        "Gardez le SMS et le lien comme preuves",
        "Prévenez votre famille et vos amis",
      ],
      ...kazpostImages,
      author: "Gouliom",
    },
    {
      id: "medicine",
      title: "Un « médecin » au téléphone et un « bilan gratuit »",
      short:
        "On appelle « de la clinique », on vous effraie avec de mauvais résultats d’analyses et on vend des compléments alimentaires à prix gonflés.",
      audience: ["seniors", "homemakers", "everyone"],
      how: "On appelle « de la clinique », « du laboratoire » ou « d’une fondation pour la santé » : vos analyses seraient « mauvaises » et il vous faudrait d’urgence un bilan gratuit. Au « rendez-vous », chez vous ou dans un bureau loué, on vous montre des papiers avec un « diagnostic », on vous fait peur avec une maladie et on vous vend des compléments, des appareils « qui guérissent » ou une cure à prix gonflés, en notant les données de votre carte.",
      phrases: [
        "Vos résultats d’analyses sont mauvais, il vous faut d’urgence un bilan",
        "Le bilan est gratuit, mais vous payez le matériel et la cure",
        "Vous avez droit à un traitement gratuit de la fondation pour la santé",
        "Ce n’est pas un médicament, c’est un complément, mais il aide tout le monde",
      ],
      signs: [
        "L’appel au sujet de « mauvaises analyses » arrive à l’improviste, sans rendez-vous",
        "Le bilan se fait à domicile ou dans un bureau quelconque",
        "On exige un paiement immédiat, « aujourd’hui seulement »",
        "Il n’y a ni licence, ni reçu, ni documents pour le produit",
      ],
      protect: [
        "Contactez vous-même votre clinique, au numéro de votre carnet médical ou du site officiel",
        "N’achetez pas de « médicaments » ni d’appareils à des vendeurs privés ou par téléphone",
        "Demandez un reçu et des documents, et vérifiez la licence de la clinique",
        "Montrez le « produit » à un médecin ou à un pharmacien avant de l’acheter",
      ],
      ifHappened: [
        "Ne prenez pas les « médicaments » achetés",
        "Gardez le reçu, l’emballage et les messages échangés avec le vendeur",
        "Appelez la police au 102",
        "Dites à votre médecin ce que vous avez acheté et pris",
      ],
      author: "Janna",
    },
    {
      id: "yandex",
      title: "« Yandex » : un abonnement, une indemnité, le « support »",
      short:
        "On appelle « de Yandex » pour annuler un abonnement, organiser un versement ou confirmer une connexion.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Un message ou un appel « de Yandex » : « votre abonnement Yandex Plus sera débité aujourd’hui », « vous avez droit à une indemnité pour une commande », « votre compte a été piraté, confirmez la connexion ». Le lien mène vers un site copié où l’on vous demande les données de votre carte et le code SMS. De la même façon, on passe de fausses commandes dans Yandex Taxi ou Yandex Delivery et on « organise un remboursement » moyennant des frais.",
      phrases: [
        "Yandex Plus : annulez l’abonnement, sinon l’argent sera débité",
        "Vous avez droit à une indemnité pour une commande, saisissez votre carte",
        "Votre compte Yandex a été piraté, dites-nous le code",
        "Rappelez le support de Yandex à ce numéro",
      ],
      signs: [
        "Un lien vers un site qui ressemble à Yandex, mais avec une autre adresse",
        "On vous demande le code SMS ou les trois chiffres au dos de la carte",
        "L’argent serait nécessaire « pour annuler un débit » ou « pour un remboursement »",
        "On vous appelle depuis un numéro mobile ordinaire, pas depuis celui du service",
      ],
      protect: [
        "Vérifiez et annulez les abonnements uniquement dans l’application Yandex, pas via un lien",
        "Ne saisissez jamais un code SMS sur un site reçu par message",
        "Cherchez le numéro du support dans l’application, pas dans le message",
        "N’installez pas d’applications « pour qu’un spécialiste vous aide »",
      ],
      ifHappened: [
        "Bloquez la carte et appelez la banque",
        "Changez votre mot de passe Yandex et déconnectez-vous sur tous les appareils",
        "Appelez la police au 102",
        "Gardez le message, le lien et le numéro de l’appelant",
      ],
      author: "Svetlana",
    },
    {
      id: "phone-number",
      title: "Arnaques au numéro de téléphone",
      short:
        "« Votre numéro va être coupé », « transférez votre numéro », « découvrez qui a appelé ».",
      audience: ["everyone", "seniors"],
      how: "Un appel ou un SMS « de votre opérateur mobile » : le numéro « sera coupé aujourd’hui », « le contrat a expiré », « vous devez confirmer vos données via le lien » ou « transférer le numéro vers un autre opérateur ». On vous demande de dire le code SMS : c’est ainsi qu’on détourne le numéro et, avec lui, l’accès à votre banque et à vos messageries. Autres arnaques : un « appel manqué » payant, « découvrez qui a appelé » pour 100 tenges, des vagues d’appels de numéros inconnus.",
      phrases: [
        "Votre numéro sera coupé aujourd’hui, confirmez vos données",
        "Dites le code SMS pour transférer le numéro",
        "Vous avez manqué un appel : découvrez qui a appelé pour 100 tenges",
        "Opérateur : vous devez renouveler votre contrat, suivez le lien",
      ],
      signs: [
        "L’« opérateur » vous appelle et demande le code SMS",
        "Un lien vers un site qui ressemble à celui de l’opérateur, mais avec une autre adresse",
        "Un numéro inconnu qui raccroche aussitôt",
        "Un abonnement payant a été activé sans votre accord",
      ],
      protect: [
        "Un opérateur ne demande jamais de code SMS",
        "Vérifiez l’état de votre numéro dans l’application de l’opérateur ou en agence",
        "Ne rappelez pas les numéros inconnus et ne composez pas de numéros courts pour « découvrir qui a appelé »",
        "Bloquez les services payants dans votre espace client",
        "Ne suivez pas les liens des SMS « de l’opérateur »",
      ],
      ifHappened: [
        "Appelez vous-même l’opérateur et annulez le transfert du numéro et les abonnements payants",
        "Bloquez la carte et dites à la banque que votre numéro a peut-être été détourné",
        "Rétablissez l’accès à votre banque et à vos messageries depuis un autre téléphone",
        "Appelez la police au 102 et gardez les SMS",
      ],
      author: "Galina",
    },
    {
      id: "vacancies",
      title: "Fausses offres d’emploi et fausses annonces",
      short:
        "« Travail à domicile », « emballage », « coursier », avec des frais de dossier ou de formation.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "On publie une offre dans des groupes de discussion et sur des sites d’annonces : un travail facile et bien payé. L’« employeur » vous demande de payer « l’inscription », « la formation », « le matériel », un « uniforme » ou un « CV », et disparaît après le virement. Autre variante : une « tâche test » avec prépaiement ou la « location » payante d’un sac de coursier. Dans les annonces d’appartements et de produits, on demande un prépaiement pour « réserver ».",
      phrases: [
        "Payez 2 000 tenges de formation et commencez tout de suite",
        "La tâche test est payante, nous vous la rembourserons avec votre salaire",
        "Réservez l’appartement : virez un acompte et nous vous enverrons l’adresse",
        "Location du sac de coursier : 3 000 tenges, remboursés une fois que vous aurez travaillé",
      ],
      signs: [
        "On vous demande de payer avant de commencer à travailler",
        "L’entretien se fait uniquement par messagerie, sans adresse ni documents",
        "Un salaire au-dessus du marché pour « travailler sur votre téléphone »",
        "On ne trouve pas l’entreprise en ligne, et elle n’a ni BIN (numéro d’entreprise) ni bureau",
      ],
      protect: [
        "Ne payez jamais pour commencer à travailler",
        "Vérifiez l’entreprise : son BIN, son site, les avis et l’adresse du bureau",
        "N’envoyez pas de photos de votre carte d’identité ni l’accès à eGov à des inconnus",
        "Ne réservez un logement ou un produit qu’après l’avoir vu et avoir signé un contrat",
      ],
      ifHappened: [
        "Arrêtez les virements, tout de suite",
        "Faites des captures d’écran de l’offre, des messages et des reçus",
        "Appelez la police au 102",
        "Signalez l’annonce sur le site où vous l’avez trouvée",
      ],
      author: "Irina",
    },
    {
      id: "social-media",
      title: "Arnaques sur les réseaux sociaux",
      short: "Pages d’amis piratées, faux concours et « blogueurs » qui demandent un virement.",
      audience: ["everyone", "homemakers", "seniors"],
      how: "Les escrocs piratent la page d’une connaissance sur Instagram, WhatsApp, Telegram ou Odnoklassniki et demandent un prêt en son nom. Autre arnaque, les faux concours : « Vous avez gagné un téléphone, il suffit de payer la livraison ». Ils créent aussi de fausses pages de personnes célèbres et de magasins, et des liens « pour voter » ou « pour voir les photos » volent l’accès à votre compte.",
      phrases: [
        "Salut ! Prête-moi 5 000 tenges en urgence jusqu’à demain, je t’expliquerai",
        "Félicitations ! Vous avez gagné un iPhone, il suffit de payer la livraison",
        "Vote pour ma nièce via le lien, s’il te plaît",
        "Envoie-moi le code que tu vas recevoir, j’ai tapé le mauvais numéro",
      ],
      signs: [
        "Une connaissance écrit de façon inhabituelle et demande tout de suite de l’argent",
        "Un concours auquel vous n’avez jamais participé",
        "Le lien mène vers une page de connexion à un réseau social",
        "On vous demande un code SMS ou un mot de passe",
      ],
      protect: [
        "Appelez votre ami avant de virer quoi que ce soit",
        "Activez la validation en deux étapes sur chaque réseau social",
        "Ne saisissez pas votre mot de passe sur des sites ouverts depuis des liens reçus par message",
        "Ne communiquez jamais vos codes SMS à personne",
      ],
      ifHappened: [
        "Changez votre mot de passe et déconnectez-vous sur tous les appareils",
        "Prévenez vos amis que votre page a été piratée",
        "Signalez la page de l’escroc au réseau social",
        "Appelez la police au 102",
      ],
      author: "Tamara",
    },
  ],
  quiz: [
    {
      q: "La « banque » appelle et vous demande de dire le code d’un SMS. Que faire ?",
      options: ["Le dire pour sauver l’argent", "Raccrocher et appeler soi-même la banque"],
      correct: 1,
    },
    {
      q: "Votre petit-fils écrit depuis un nouveau numéro : « J’ai besoin d’argent en urgence ». Que faites-vous ?",
      options: ["Appeler votre petit-fils sur son ancien numéro", "Virer l’argent tout de suite"],
      correct: 0,
    },
    {
      q: "Un magasin vend un téléphone cinq fois moins cher qu’ailleurs, uniquement avec prépaiement. C’est…",
      options: ["Une chance, il faut acheter", "Très probablement des escrocs"],
      correct: 1,
    },
    {
      q: "Un ami vous demande de lui renvoyer un code « envoyé par erreur ». Que faites-vous ?",
      options: ["Ne jamais transmettre de codes", "Le renvoyer : c’est un ami"],
      correct: 0,
    },
    {
      q: "On vous promet 30 % par mois sans risque. C’est…",
      options: ["Un bon placement", "Un signe d’escroquerie"],
      correct: 1,
    },
  ],
  firstSteps: [
    "Appelez tout de suite votre banque et bloquez la carte (le numéro est au dos de la carte).",
    "Appelez la police au 102 ou le numéro d’urgence unique 112.",
    "Gardez le numéro de téléphone, les messages et les reçus de virement.",
    "Prévenez votre famille : il n’y a pas de honte à avoir, tout le monde peut se faire tromper.",
  ],
  incidents: {
    money: "J’ai viré de l’argent",
    card: "J’ai donné les données de ma carte ou un code",
    account: "J’ai perdu l’accès à un compte",
    link: "J’ai ouvert un lien ou un fichier",
  },
  recovery: {
    money: [
      "Appelez immédiatement la banque, au numéro inscrit sur votre carte ou dans son application officielle. Signalez le virement frauduleux et demandez si l’on peut l’arrêter ou le récupérer. Le remboursement n’est pas garanti.",
      "Ne virez plus d’argent pour « débloquer » ou « rembourser » quoi que ce soit. Gardez le reçu, le montant, l’heure et les coordonnées du destinataire.",
    ],
    card: [
      "Bloquez immédiatement la carte dans l’application officielle ou par la banque, au numéro inscrit sur la carte. Dites quelles données ou quels codes vous avez donnés.",
      "Voyez avec la banque s’il faut refaire la carte et vérifiez les opérations. Contestez les débits inconnus par l’intermédiaire de la banque.",
    ],
    account: [
      "Depuis un autre appareil sûr, récupérez l’accès par le site ou l’application officiels. Protégez d’abord l’adresse e-mail liée au compte.",
      "Changez le mot de passe, fermez les autres sessions et activez la validation en deux étapes. Prévenez vos contacts que des messages à votre nom peuvent être frauduleux.",
    ],
    link: [
      "Fermez la page et n’y saisissez rien. Ouvrir un lien ne veut pas encore dire que votre appareil a été piraté.",
      "Si vous avez installé une application suspecte, déconnectez l’appareil d’Internet. Depuis un appareil sûr, contactez votre banque si vous avez saisi des données bancaires, et montrez le téléphone à un spécialiste de confiance.",
    ],
  },
  recoveryCommon: [
    "Gardez les messages, les captures d’écran, les liens et les numéros de l’expéditeur. Ne supprimez pas les originaux et ne publiez pas de données personnelles.",
    "Adressez-vous à la police : 102. Si votre vie ou votre sécurité est en danger, appelez le 112. Déposez une plainte et demandez comment elle sera enregistrée.",
  ],
};
