import type { Lesson } from "../types";

export const lesson8: Lesson = {
  id: "m2-l8",
  num: 11,
  title: "Phase 8. Publication et documentation",
  hours: 2,
  goal: "Publier le prototype en toute sécurité et mettre la documentation en ordre.",
  outcome:
    "Une adresse publique, une liste de contrôle remplie, un README et un tableau des licences : le prototype final (25 points).",
  theory: [
    {
      h: "Pourquoi cette leçon : « ça marche sur mon ordinateur » n’est pas encore une mise en production",
      figure: {
        kind: "stats",
        title: "Le prototype fonctionnait ; personne n’avait vérifié le stockage",
        caption:
          "Sources : articles sur la fuite de l’application Tea (juillet 2025) ; le délai de notification est fixé par la loi du Kazakhstan sur les données personnelles.",
        items: [
          {
            value: "72 000",
            label: "images ont fuité depuis le stockage cloud non protégé de l’application",
            source: "Tea, 2025",
          },
          {
            value: "13 000",
            label: "d’entre elles étaient des selfies et des photos de pièces d’identité envoyées pour vérification",
            source: "Tea, 2025",
          },
          {
            value: "1 jour",
            label: "ouvré pour informer l’organe habilité d’une fuite de données personnelles",
            source: "Loi du Kazakhstan sur les données personnelles",
          },
        ],
      },
      p: [
        "Le prototype a été vérifié à la leçon 10. Désormais, il sera utilisé par des personnes que vous ne connaissez pas, sur des appareils que vous n’avez jamais vus. Tout ce qu’on pouvait remettre « à plus tard » devient obligatoire : clés, données, limites, licences, documentation.",
        "Le résultat de la leçon est le prototype final : 25 points, la plus grosse part de la note du cours. L’évaluateur doit pouvoir tout ouvrir à partir des liens, sans votre aide.",
      ],
      table: {
        head: ["Piège", "Ce qui se passe", "Ce qui vous protège"],
        rows: [
          [
            "Des données « quelque part dans le cloud »",
            "Une infraction à la loi sur les données personnelles",
            "Un schéma : les données au Kazakhstan",
          ],
          [
            "La clé est visible dans le navigateur",
            "Des inconnus utilisent la clé à vos frais",
            "La requête au modèle part du serveur",
          ],
          [
            "C’est l’agent qui l’a écrit, donc c’est sûr",
            "Les données des autres s’ouvrent par un lien",
            "Une vérification selon l’OWASP Top 10",
          ],
          [
            "Publier directement en production",
            "Les utilisateurs voient une version cassée",
            "Le staging et le retour arrière",
          ],
          [
            "La documentation plus tard",
            "L’évaluateur ne peut ni lancer ni évaluer",
            "README, licences, dossier final",
          ],
        ],
      },
      rule: "Ce que vous publiez, ce n’est pas du code, c’est une responsabilité : envers les données, l’argent et les personnes qui l’utilisent.",
      example:
        "En juillet 2025, l’application Tea, où des femmes partageaient des avis sur des hommes, a laissé son stockage cloud sans protection. Environ 72 000 images ont fuité, dont environ 13 000 selfies et photos de documents que les utilisatrices avaient envoyés pour la vérification d’identité. Le prototype fonctionnait, mais personne n’avait vérifié le stockage.",
    },
    {
      h: "Ce que sont les environnements, le déploiement, la localisation des données et le dossier final",
      figure: {
        kind: "formula",
        title: "Le chemin d’une version jusqu’à l’utilisateur",
        parts: [
          { label: "Contrôles CI", value: "Compilation, tests, secrets" },
          { label: "Staging", value: "Une adresse de test" },
          { label: "Production", value: "Les utilisateurs la voient" },
          { label: "Monitoring", value: "Erreurs et dépenses" },
          { label: "Retour arrière", value: "En quelques minutes" },
        ],
      },
      p: [
        "Les mots nouveaux de la leçon répondent à une seule question : que faut-il faire pour qu’un inconnu puisse utiliser votre prototype en toute sécurité.",
      ],
      table: {
        head: ["Notion", "En termes simples", "Pourquoi c’est utile"],
        rows: [
          ["Production", "La version que les gens utilisent", "Ici, tout le monde voit les erreurs"],
          [
            "Staging",
            "Une copie de test pour vérifier une nouvelle version",
            "Repère les pannes avant les utilisateurs",
          ],
          [
            "CI/CD",
            "Des vérifications et des mises en production automatiques",
            "Personne n’oublie une étape",
          ],
          [
            "Health check",
            "Une adresse qui répond « je fonctionne »",
            "Le monitoring apprend qu’il y a une panne",
          ],
          [
            "Localisation des données",
            "Les données personnelles des citoyens du Kazakhstan sont stockées au Kazakhstan",
            "Une exigence de la loi",
          ],
          [
            "OWASP Top 10",
            "Une liste des failles les plus courantes des applications web",
            "Une liste de contrôle pour relire le code de l’agent",
          ],
          [
            "Tableau des licences",
            "Tout ce qui vient de tiers et ses conditions d’utilisation",
            "Le droit de publier le prototype",
          ],
          [
            "Démo vidéo",
            "Un enregistrement du scénario de 2 minutes",
            "Une démonstration de secours si le site tombe",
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
            title: "Où et comment publier",
            result: "Un passeport d’hébergement",
            tag: "10 min",
          },
          { title: "Clés et failles", result: "Un audit de sécurité", tag: "15 min" },
          { title: "Déploiement et limites", result: "Un plafond de dépenses", tag: "5 min" },
          { title: "Liste de contrôle", result: "Un avertissement sur l’IA", tag: "10 min" },
          {
            title: "Documents et démo",
            result: "README, licences, vidéo",
            tag: "30 min",
          },
        ],
      },
      p: [
        "Dans cette leçon, vous préparez le prototype à la rencontre avec les gens et réunissez le dossier final. Le parcours complet compte 5 étapes.",
      ],
      table: {
        head: ["Étape", "Ce que vous faites", "Temps", "Ce que vous obtenez"],
        rows: [
          [
            "1",
            "Décidez où fonctionne chaque partie et où vivent les données",
            "10 minutes",
            "Un passeport d’hébergement et de sécurité",
          ],
          [
            "2",
            "Vérifiez les clés, l’historique de Git et les failles",
            "15 minutes",
            "Le résultat de l’audit",
          ],
          [
            "3",
            "Mettez en place les environnements, les limites et un plan en cas de panne",
            "5 minutes",
            "Un plafond de dépenses",
          ],
          [
            "4",
            "Parcourez la liste de contrôle avant publication",
            "10 minutes",
            "Un avertissement sur l’IA dans l’interface",
          ],
          [
            "5",
            "Rédigez le README et le tableau des licences, et enregistrez une démo",
            "30 minutes",
            "Le dossier final",
          ],
        ],
      },
      rule: "À la maison, une personne extérieure au cours parcourra le scénario à l’adresse sans votre aide, et vous corrigerez ce sur quoi elle a bloqué.",
    },
    {
      h: "Étape 1. Choisissez la façon de publier",
      figure: {
        kind: "matrix",
        title: "Les façons de publier : ce qu’elles permettent",
        head: ["Façon", "Une adresse pour les gens", "Données personnelles des citoyens du Kazakhstan"],
        rows: [
          { name: "Un service web dans le cloud", cells: ["+", "−"] },
          { name: "Un dépôt avec des instructions", cells: ["−", "−"] },
          { name: "Un conteneur", cells: ["±", "±"] },
          { name: "Un serveur de l’université", cells: ["+", "+"] },
          { name: "Un cloud au Kazakhstan", cells: ["+", "+"] },
          { name: "Une démo vidéo", cells: ["−", "−"] },
        ],
        legend: "+ oui, ± selon l’endroit où il tourne, − non.",
      },
      p: [
        "Pourquoi : la façon choisie détermine le coût, la vitesse des mises à jour et la possibilité de stocker des données personnelles.",
      ],
      table: {
        head: ["Façon", "Quand elle convient", "À retenir"],
        rows: [
          [
            "Un service web dans le cloud",
            "Les gens ont besoin d’une adresse",
            "Les clés uniquement sur le serveur",
          ],
          [
            "Un dépôt avec des instructions",
            "L’évaluateur le lancera lui-même",
            "Tester les instructions sur un ordinateur vierge",
          ],
          [
            "Un conteneur",
            "L’environnement doit être reproduit à l’identique",
            "Confier la configuration à l’agent et vérifier que ça se lance",
          ],
          [
            "Un serveur de l’université",
            "Les données ne peuvent pas sortir de l’établissement",
            "S’entendre à l’avance avec le service informatique",
          ],
          [
            "Un cloud au Kazakhstan",
            "Le service stocke des données personnelles ou fonctionne sur un domaine .kz",
            "Un centre de données au Kazakhstan, un contrat et des sauvegardes",
          ],
          ["Une démo vidéo", "Le minimum et une solution de secours", "L’enregistrer dans tous les cas"],
        ],
      },
    },
    {
      h: "Étape 1. Décidez où stocker les données",
      figure: {
        kind: "outcomes",
        title: "Où peuvent vivre les données du prototype",
        items: [
          {
            title: "Un centre de données au Kazakhstan",
            text: "Convient aux données personnelles des citoyens du Kazakhstan",
            tone: "go",
          },
          {
            title: "Une plateforme étrangère",
            text: "Uniquement des données synthétiques ou anonymisées",
            tone: "change",
          },
          {
            title: "Des données personnelles dans une requête à un modèle étranger",
            text: "C’est un transfert à l’étranger : anonymisez",
            tone: "stop",
          },
        ],
      },
      p: [
        "Pourquoi : le lieu de stockage des données personnelles est une exigence de la loi, pas une question de goût. Déplacer la base après le lancement est plus difficile que de bien choisir dès le départ.",
        "Selon le paragraphe 2 de l’article 12 de la loi du Kazakhstan « Sur les données personnelles et leur protection », les données personnelles sont stockées dans une base située au Kazakhstan. Si un service collecte les noms complets, les IIN, les numéros de téléphone ou les notes de citoyens du Kazakhstan, sa base de données doit fonctionner dans un centre de données kazakh.",
        "Un texte contenant des données personnelles dans une requête à un modèle étranger est un transfert de ces données à l’étranger. Anonymisez les données avant la requête, comme dans le cas. Selon les règles de la zone de domaine, un site sur un domaine .kz ou .қаз doit lui aussi fonctionner sur un serveur au Kazakhstan.",
      ],
      table: {
        head: ["Où héberger", "Convient pour"],
        rows: [
          [
            "Un cloud au Kazakhstan (par exemple QazCloud, PS Cloud)",
            "Un service avec des données personnelles, un domaine .kz",
          ],
          ["Un serveur de l’université", "Des données d’entraînement et des services internes"],
          [
            "Une plateforme de publication étrangère",
            "Une démo sans données personnelles : matériaux synthétiques et ouverts",
          ],
        ],
      },
      rule: "En choisissant un fournisseur, vérifiez : un centre de données au Kazakhstan, un contrat et un SLA, le chiffrement, les sauvegardes, et où sont stockées les sauvegardes elles-mêmes.",
    },
    {
      h: "Étape 1. Choisissez une voie : une démo dans le cloud ou de vraies données au Kazakhstan",
      figure: {
        kind: "matrix",
        title: "Trois voies pour publier un prototype d’étudiant",
        head: [
          "Voie",
          "Gratuite pour une démo",
          "Un tableau de bord pratique pour les tables",
          "Données personnelles des citoyens du Kazakhstan",
        ],
        rows: [
          { name: "A. Cloudflare Workers + D1", cells: ["+", "±", "−"] },
          { name: "B. Supabase + hébergement de l’interface", cells: ["+", "+", "−"] },
          { name: "C. Un serveur au Kazakhstan (Docker)", cells: ["−", "±", "+"] },
        ],
        legend:
          "+ oui, ± en partie, − non. Les voies A et B servent à une démo sur données synthétiques ; la voie C, à de vrais utilisateurs.",
      },
      p: [
        "Pourquoi : un étudiant doit montrer vite le prototype au jury et aux premiers utilisateurs, puis, quand de vraies personnes arrivent avec leurs données, respecter la loi. Ce sont deux étapes différentes, et chacune a sa voie.",
        "Une démo (données synthétiques ou anonymisées) : voie A ou B. Les deux sont gratuites pour commencer, et les deux se mettent en place en une soirée avec l’agent de codage. De vrais utilisateurs avec noms, notes, numéros de téléphone : voie C, un serveur dans un centre de données kazakh.",
      ],
      table: {
        head: ["Voie", "Ce que c’est", "Quand la choisir", "À retenir"],
        rows: [
          [
            "A. Cloudflare Workers + D1",
            "Le site et le serveur fonctionnent comme un Worker, la base est D1 (SQLite dans le cloud). Les commandes passent par Wrangler",
            "Un projet en JS ou TS qui a besoin d’une seule plateforme pour tout",
            "Les clés uniquement comme secrets Wrangler. La base est à l’étranger",
          ],
          [
            "B. Supabase",
            "Une base PostgreSQL avec une connexion prête à l’emploi (y compris Google) et un tableau de bord des tables. L’interface sur Vercel, Netlify ou Cloudflare Pages ; Lovable connecte Supabase de lui-même",
            "Il vous faut des tables dans le navigateur, une authentification prête, un stockage de fichiers",
            "Activez le RLS pour chaque table. Un projet gratuit se met en veille après une semaine d’inactivité",
          ],
          [
            "C. Un serveur au Kazakhstan",
            "Un serveur Ubuntu loué (PS Cloud, QazCloud et d’autres) ou un serveur de l’université ; l’application et PostgreSQL dans Docker, le HTTPS via Caddy",
            "Il y a des données personnelles de citoyens du Kazakhstan ou un domaine .kz",
            "Payant ; les mises à jour et les sauvegardes sont à votre charge",
          ],
        ],
      },
      rule: "Commencez par A ou B sur des données synthétiques. Passez à C avant que la première personne réelle n’entre dans le système.",
      example:
        "La plateforme Proto AI elle-même est publiée pour l’expérimentation selon la voie A : Cloudflare Workers et une base D1, avec une connexion Google. Pour les étudiants d’une université avec de vraies données, son code fonctionne sans modification selon la voie C, sur un serveur au Kazakhstan avec une base de données en un seul fichier.",
    },
    {
      h: "Étape 1. Dessinez le schéma : l’interface à l’étranger, les données au Kazakhstan",
      figure: {
        kind: "chain",
        title: "Par où passent les données dans le cas fil rouge",
        start: "Le navigateur du professeur",
        end: "Réponse",
        items: [
          "Interface : une plateforme étrangère, sans données personnelles",
          "Serveur et PostgreSQL : Kazakhstan, les données personnelles seulement ici",
          "Modèle d’IA : uniquement du texte anonymisé",
        ],
      },
      p: [
        "Pourquoi : le schéma montre les frontières que franchissent les données. À la soutenance, on vous demandera, schéma à l’appui, où vivent les données personnelles.",
        "Une option courante pour un projet d’étudiant : l’interface reste sur une plateforme étrangère, tandis que le serveur et la base contenant les données personnelles fonctionnent sur un serveur au Kazakhstan, par exemple dans Docker. Dessinez un tel schéma dans le README : où vit chaque type de données et quelles frontières il franchit.",
      ],
      table: {
        head: ["Partie", "Où elle fonctionne", "Quelles données"],
        rows: [
          [
            "Interface (frontend)",
            "Vercel ou une autre plateforme de publication",
            "Aucune donnée personnelle : seulement le code des pages. L’adresse de l’API vient d’une variable d’environnement",
          ],
          [
            "Serveur (API) et PostgreSQL",
            "Un serveur au Kazakhstan, Docker et docker-compose",
            "Comptes, noms des élèves, notes. Les secrets dans .env sur le serveur",
          ],
          [
            "Le lien entre eux",
            "HTTPS, CORS uniquement pour le domaine de l’interface",
            "Les requêtes de l’utilisateur à votre API",
          ],
          [
            "Modèle d’IA",
            "Un fournisseur étranger",
            "Uniquement le texte de la tâche, sans noms ni identifiants",
          ],
        ],
      },
      rule: "La requête au modèle part du serveur : vous ne la verrez donc pas dans l’onglet Network du navigateur. Vérifiez deux endroits : dans Network, que le navigateur ne dialogue qu’avec votre API ; dans le journal des requêtes au modèle sur le serveur, que le texte ne contient ni noms ni identifiants.",
    },
    {
      h: "Étape 2. Gardez la clé uniquement sur le serveur",
      figure: {
        kind: "contrast",
        title: "Où vit la clé du modèle",
        bad: "Clé dans le navigateur",
        good: "Clé sur le serveur",
        rows: [
          [
            "N’importe quel visiteur voit le code de la page",
            "Le navigateur ne dialogue qu’avec votre API",
          ],
          [
            "La clé est visible dans l’onglet Network",
            "La requête au modèle part du serveur",
          ],
          [
            "Les dépenses ne sont pas contrôlées",
            "Le serveur vérifie les droits et les limites",
          ],
        ],
      },
      p: [
        "Pourquoi : une clé dans le navigateur se récupère en une minute par quiconque appuie sur F12. Ensuite, elle est utilisée à vos frais.",
        "Tout ce qui s’exécute dans le navigateur est visible par n’importe quel visiteur. La requête au modèle avec la clé doit donc passer par la partie serveur, et non par le code de la page. Demandez à l’agent de montrer où la clé est utilisée et vérifiez vous-même.",
      ],
    },
    {
      h: "Étape 2. Vérifiez les failles courantes",
      figure: {
        kind: "cards",
        title: "Ce qu’il faut vérifier d’abord dans le code de l’agent",
        items: [
          {
            title: "Contrôle d’accès défaillant",
            text: "Les données des autres par un lien",
            note: "Le serveur vérifie les droits",
          },
          {
            title: "Injections",
            text: "Injections SQL et de prompt",
            note: "Paramètres et séparation des données",
          },
          {
            title: "Secrets dans le code",
            text: "Des clés dans l’historique de Git",
            note: "Chercher dans l’historique, révoquer la clé",
          },
          {
            title: "Dépendances vulnérables",
            text: "Des failles dans les bibliothèques tierces",
            note: "Un audit des dépendances",
          },
        ],
      },
      p: [
        "Pourquoi : l’agent écrit du code qui fonctionne, mais pas toujours du code sûr. Une faille dans un prototype publié se trouve plus vite qu’on ne le pense.",
        "L’agent écrit du code qui fonctionne, mais pas toujours du code sûr. Vérifiez le prototype au regard des failles les plus courantes des applications web de la liste OWASP Top 10 et demandez à l’agent de montrer où chaque protection est mise en œuvre.",
      ],
      table: {
        head: ["Faille", "Comment se protéger"],
        rows: [
          [
            "Contrôle d’accès défaillant : les données des autres par un lien",
            "Vérifier les droits sur le serveur à chaque requête",
          ],
          [
            "Injections : injections SQL et de prompt",
            "Des requêtes paramétrées ; le texte de l’utilisateur est une donnée, pas des commandes pour le modèle",
          ],
          [
            "Authentification faible",
            "Une bibliothèque prête à l’emploi, le hachage des mots de passe, des tentatives limitées",
          ],
          ["Secrets dans le code", "Des variables d’environnement et un gestionnaire de secrets"],
          [
            "Dépendances vulnérables",
            "Mettre à jour et vérifier régulièrement les paquets (npm audit, Dependabot)",
          ],
          [
            "Pas de journal des événements",
            "Un journal sans données personnelles et des alertes sur les erreurs",
          ],
        ],
      },
      rule: "En cas de fuite de données personnelles, le propriétaire de la base doit en informer l’organe habilité dans un délai d’un jour ouvré à compter de sa découverte.",
    },
    {
      h: "Étape 3. Séparez les environnements",
      figure: {
        kind: "stages",
        title: "Trois environnements",
        here: "Les utilisateurs voient ceci",
        current: 2,
        items: [
          { title: "Local", text: "Votre ordinateur" },
          { title: "Staging", text: "Une adresse de test pour vérifier" },
          { title: "Production", text: "La version en service" },
        ],
      },
      p: [
        "Pourquoi : une erreur repérée en staging ne dérange personne. La même erreur en production dérange tous les utilisateurs à la fois.",
        "Local → test (staging) → production. Une nouvelle version est d’abord vérifiée dans l’environnement de test : les services de publication créent en général une adresse distincte pour une branche. Les utilisateurs ne voient que la production.",
      ],
    },
    {
      h: "Étape 3. Mettez en place le déploiement, le monitoring et le retour arrière",
      figure: {
        kind: "cards",
        title: "Quatre filets de sécurité après la publication",
        items: [
          {
            title: "Des clés séparées",
            text: "Le staging et la production ont chacun les leurs",
            note: "Aucune clé commune",
          },
          {
            title: "Health check",
            text: "Une adresse « je fonctionne »",
            note: "Le monitoring apprend qu’il y a une panne",
          },
          {
            title: "Monitoring",
            text: "Erreurs, temps, dépenses",
            note: "Un plafond de dépenses chez le fournisseur",
          },
          {
            title: "Retour arrière",
            text: "La version précédente",
            note: "D’un seul bouton",
          },
        ],
      },
      p: [
        "Pourquoi : après la publication, vous n’êtes pas assis à côté de chaque utilisateur. Le monitoring et le retour arrière le font pour vous.",
        "Chaque modification passe par des vérifications automatiques (CI) : la compilation, les tests, la recherche de secrets. Ensuite, elle va en staging et seulement après en production (CD). Les migrations de la base sont appliquées avant la mise en production du code, et la façon de les annuler est réfléchie à l’avance.",
      ],
      list: [
        "Le staging et la production ont des variables d’environnement différentes ; les environnements ne partagent aucune clé.",
        "Un health check est une adresse qui répond « je fonctionne » : c’est par elle que le monitoring apprend qu’il y a une panne.",
        "Monitoring : erreurs, temps de réponse, dépenses pour le modèle.",
        "Retour arrière en quelques minutes : la version précédente revient d’une seule commande ou d’un seul bouton.",
      ],
    },
    {
      h: "Étape 3. Voie A : une démo sur Cloudflare avec Codex",
      figure: {
        kind: "route",
        title: "Du dépôt à une adresse workers.dev",
        items: [
          { title: "Compte et connexion", result: "wrangler login", tag: "Vous" },
          {
            title: "Base D1",
            result: "L’identifiant de la base dans la configuration",
            tag: "Vous + Codex",
          },
          {
            title: "Configuration et migrations",
            result: "wrangler.jsonc, les tables",
            tag: "Codex",
          },
          { title: "Secrets", result: "Les clés chez Cloudflare", tag: "Vous" },
          { title: "Déploiement et vérification", result: "L’adresse s’ouvre", tag: "Vous + Codex" },
        ],
      },
      p: [
        "Pourquoi : c’est le chemin le plus court du prototype à une adresse si le projet est en JavaScript ou en TypeScript. Le site, le serveur et la base vivent dans un seul compte, et l’offre gratuite suffit pour une démo et une expérimentation.",
      ],
      list: [
        "1. Inscrivez-vous sur cloudflare.com. Dans le terminal du projet : npx wrangler login, connectez-vous dans le navigateur et cliquez sur Allow. C’est vous qui le faites, pas l’agent.",
        "2. Créez la base : npx wrangler d1 create project-name-db. Copiez le database_id de la réponse.",
        "3. Donnez à Codex le prompt « Démo sur Cloudflare » des modèles de la leçon. Il ajoutera wrangler.jsonc avec le lien vers la base, déplacera le schéma dans le dossier migrations et configurera la compilation pour Workers.",
        "4. Appliquez les migrations : npx wrangler d1 migrations apply project-name-db --remote.",
        "5. Définissez vous-même les secrets : npx wrangler secret put OPENAI_API_KEY (ou la clé de votre modèle). La valeur se saisit dans le terminal et n’arrive jamais dans le chat avec l’agent.",
        "6. Publiez : npx wrangler deploy. Wrangler affichera une adresse du type https://name.your-subdomain.workers.dev. Au premier déploiement, Cloudflare vous demandera de choisir un sous-domaine.",
        "7. Ouvrez l’adresse en navigation privée, parcourez le scénario principal et vérifiez l’onglet Network : la clé ne doit pas y figurer.",
      ],
      rule: "L’agent prépare les configurations et les commandes, tandis que la connexion au compte, les clés et la confirmation du déploiement vous reviennent. Ne collez jamais une clé dans le chat avec l’agent : définissez-la avec la commande secret put.",
      example:
        "Si le navigateur indique que le certificat n’est « pas encore valide », vérifiez l’horloge de l’ordinateur : un nouveau certificat est émis en quelques minutes, et si l’horloge retarde, le navigateur le considère comme venant du futur.",
    },
    {
      h: "Étape 3. Voie B : une démo sur Supabase avec Codex",
      figure: {
        kind: "route",
        title: "La base et la connexion sur Supabase, l’interface sur un hébergement",
        items: [
          { title: "Projet Supabase", result: "URL et clés", tag: "Vous" },
          { title: "Tables et RLS", result: "Migrations SQL", tag: "Codex" },
          { title: "Connexion", result: "E-mail ou Google", tag: "Vous + Codex" },
          { title: "Interface", result: "Vercel ou Pages", tag: "Codex" },
          { title: "Vérification", result: "Les données des autres sont fermées", tag: "Vous" },
        ],
      },
      p: [
        "Pourquoi : quand il vous faut une base avec un tableau de bord pratique « comme dans Excel », une connexion Google prête et un stockage de fichiers. Lovable connecte Supabase de lui-même, et dans votre propre projet, Codex le fait à partir d’un prompt.",
      ],
      list: [
        "1. Créez un projet sur supabase.com. La région est la plus proche des utilisateurs, par exemple Frankfurt. Enregistrez le mot de passe de la base dans un gestionnaire de mots de passe.",
        "2. Dans Project Settings → API, prenez le Project URL et la clé publique (anon ou publishable). La clé secrète (service_role ou secret) est réservée au serveur, jamais dans le code des pages.",
        "3. Donnez à Codex le prompt « Démo sur Supabase ». Il décrira les tables par des migrations SQL, activera Row Level Security pour chaque table et écrira des règles : un utilisateur ne voit que ses propres lignes.",
        "4. Appliquez le schéma : npx supabase login, npx supabase link --project-ref PROJECT-ID, npx supabase db push. Ou collez le SQL dans le SQL Editor du tableau de bord.",
        "5. Connexion : Authentication → Providers → Google. Saisissez vous-même l’identifiant client et le secret Google dans le tableau de bord de Supabase.",
        "6. Publiez l’interface sur Vercel, Netlify ou Cloudflare Pages : connectez le dépôt et définissez l’URL et la clé publique comme variables d’environnement de l’hébergement.",
        "7. Vérifiez les droits : connectez-vous avec deux comptes différents. Le second ne doit voir les données du premier ni sur la page ni par une requête directe.",
      ],
      rule: "La clé publique de Supabase est visible de tous : les données sont donc protégées non par la clé, mais par les règles RLS. Une table sans RLS est ouverte à quiconque ouvre le site.",
      example:
        "Un projet Supabase gratuit se met en veille après une semaine d’inactivité. Avant la soutenance, ouvrez le tableau de bord et réveillez le projet à l’avance.",
    },
    {
      h: "Étape 3. Voie C : un serveur au Kazakhstan pour de vraies données",
      figure: {
        kind: "chain",
        title: "Un serveur au Kazakhstan, de la location au HTTPS",
        start: "Louer un serveur Ubuntu au Kazakhstan",
        end: "https://votre-domaine.kz",
        items: [
          "Connexion par clé SSH, pare-feu : 22, 80, 443",
          "Docker : l’application + PostgreSQL",
          "Caddy obtient le HTTPS tout seul",
          "Des sauvegardes hors du serveur",
        ],
      },
      p: [
        "Pourquoi : selon la loi, les données personnelles des citoyens du Kazakhstan sont stockées dans une base située sur le territoire du Kazakhstan. Dès que de vrais élèves, enseignants ou clients apparaissent dans le prototype, la voie de la démo est terminée.",
        "Un serveur de l’université ou une location chez un fournisseur kazakh disposant d’un centre de données dans le pays conviennent. Pour un projet d’étudiant, 2 cœurs, 4 Go de mémoire et un disque de 40 Go suffisent en général.",
      ],
      list: [
        "1. Louez un serveur Ubuntu 24.04 au Kazakhstan. Connexion par clé SSH ; désactivez la connexion par mot de passe.",
        "2. Achetez un domaine .kz ou prenez un sous-domaine de l’université. Faites pointer l’enregistrement A du domaine vers l’IP du serveur.",
        "3. Donnez à Codex le prompt « Serveur au Kazakhstan ». Il écrira un Dockerfile, un docker-compose.yml (l’application, PostgreSQL, Caddy), un Caddyfile et un README avec les commandes.",
        "4. Sur le serveur, faites-le vous-même : installez Docker, copiez le projet (git clone), créez le fichier .env avec les mots de passe et les clés, lancez docker compose up -d.",
        "5. Caddy obtiendra tout seul le certificat HTTPS pour le domaine. Vérifiez l’adresse en navigation privée.",
        "6. Sauvegardes : un pg_dump quotidien planifié vers un stockage hors de ce serveur, lui aussi au Kazakhstan. Testez une restauration une fois par mois.",
        "7. Mise à jour : git pull et docker compose up -d --build. Avant la mise à jour, une sauvegarde fraîche.",
      ],
      rule: "Ne donnez à l’agent ni le mot de passe root ni l’accès à la base de production. L’agent écrit des fichiers et des commandes dans le dépôt, et c’est vous qui les exécutez sur le serveur après avoir lu ce qu’ils font.",
      example:
        "La plateforme Proto AI pour une université fonctionne selon cette voie sans modifier le code : la même compilation Node.js et une base SQLite en un seul fichier sur un serveur au Kazakhstan.",
    },
    {
      h: "Étape 3. Sachez quoi faire si quelque chose tourne mal",
      figure: {
        kind: "chain",
        title: "Si une clé a fuité",
        start: "La clé a fuité",
        end: "Le consigner dans le journal",
        items: [
          "Révoquer la clé chez le fournisseur",
          "En émettre une nouvelle et mettre à jour les variables",
          "Vérifier les dépenses et le journal des requêtes",
        ],
      },
      p: [
        "Pourquoi : au moment d’une panne, on n’a pas le temps de réfléchir. Un plan écrit à l’avance transforme la panique en liste d’actions.",
      ],
      table: {
        head: ["Ce qui s’est passé", "Que faire"],
        rows: [
          [
            "Une clé a fuité",
            "Révoquer la clé, vérifier les dépenses, en émettre une nouvelle, consigner l’incident",
          ],
          [
            "La nouvelle version est cassée",
            "Revert, vérifier l’adresse, puis chercher la cause",
          ],
          [
            "Les dépenses ont bondi",
            "Couper les requêtes au modèle, trouver la cause dans le journal, abaisser la limite",
          ],
          [
            "De vraies données sont entrées dans le système",
            "Arrêter le service, supprimer les données, prévenir l’enseignant, consigner l’incident",
          ],
          [
            "Des données personnelles ont fuité",
            "Fermer l’accès, informer l’organe habilité dans un délai d’un jour ouvré, prévenir les personnes concernées, consigner l’incident",
          ],
        ],
      },
    },
    {
      h: "Étape 4. Parcourez la liste de contrôle avant publication",
      figure: {
        kind: "venn",
        title: "On peut publier quand trois conditions sont réunies",
        center: "Prêt à publier",
        items: [
          {
            title: "Secrets",
            text: "Clés et données personnelles retirées de tout l’historique",
          },
          { title: "Limites", text: "Les dépenses d’API sont plafonnées" },
          { title: "Honnêteté", text: "L’utilisateur sait que c’est l’IA qui répond" },
        ],
      },
      p: [
        "Pourquoi : la liste de contrôle rattrape ce qu’on oublie facilement dans la précipitation avant une échéance. Chacun de ses points est l’accident réel de quelqu’un.",
      ],
      table: {
        head: ["Point", "Pourquoi"],
        rows: [
          [
            "Clés et données personnelles retirées de tout l’historique de Git",
            "Supprimer un fichier ne l’efface pas de l’historique",
          ],
          [
            "Des plafonds de dépenses d’API sont définis",
            "Une erreur ou une attaque ne brûlera pas le budget",
          ],
          [
            "Une licence est indiquée",
            "Sans elle, les autres n’ont pas le droit d’utiliser votre code",
          ],
          [
            "L’utilisateur est averti que les réponses sont générées par l’IA",
            "Une exigence de l’art. 21 de la loi sur l’IA et une protection contre la confiance excessive",
          ],
          ["Domaine et HTTPS", "Les données sont transmises chiffrées"],
          [
            "Monitoring des erreurs et sauvegardes",
            "Vous apprenez la panne avant l’utilisateur",
          ],
        ],
      },
      rule: "Si une clé s’est retrouvée dans l’historique, on la révoque et on en émet une nouvelle. La supprimer du fichier ne sert à rien.",
      example:
        "Dans le cas, au-dessus du tableau d’analyse, figure une mention : « L’analyse a été préparée par l’IA à l’aide de la carte des erreurs. Vérifiez les causes avant d’envoyer un exercice à l’élève. » Le plafond de dépenses chez le fournisseur est de 100 $ par mois.",
    },
    {
      h: "Étape 5. Rédigez le README et le tableau des licences",
      figure: {
        kind: "formula",
        title: "Les sections du README du prototype final",
        parts: [
          { label: "Objet", value: "Quoi et pour qui" },
          { label: "Installation et lancement", value: "Pas à pas" },
          { label: "Exemples", value: "Que saisir" },
          { label: "Limites", value: "Ce qu’il ne sait pas faire" },
          { label: "Auteurs et IA", value: "Qui et comment" },
        ],
      },
      p: [
        "Pourquoi : sans licences, vous ne savez pas si vous avez le droit de publier le prototype. Sans README, personne d’autre que vous ne peut le lancer.",
        "README : objet, installation, lancement, exemples, limites, auteurs, utilisation de l’IA. Le tableau des licences recense tout ce qui vient de tiers : bibliothèques, modèles, données et leurs conditions d’utilisation.",
      ],
      table: {
        head: ["Composant", "Licence ou conditions", "Ce qu’elle exige"],
        rows: [
          ["React (bibliothèque)", "MIT", "Conserver la mention de droit d’auteur"],
          [
            "Modèle via l’API",
            "Les conditions du fournisseur",
            "Vérifier si les données servent à l’entraînement",
          ],
          [
            "Jeu de solutions",
            "Le nôtre, synthétique",
            "Indiquer que les données sont fictives",
          ],
        ],
      },
    },
    {
      h: "Étape 5. Réunissez le dossier final",
      figure: {
        kind: "route",
        title: "Le dossier final : 25 points",
        items: [
          {
            title: "Prototype et dépôt",
            result: "S’ouvrent à partir d’un lien",
            tag: "Leçon 11",
          },
          {
            title: "README, PASSPORT.md, AGENTS.md",
            result: "Comment le projet est fait",
            tag: "Leçons 7–9",
          },
          { title: "Journal de délégation", result: "Votre contribution", tag: "Leçon 8" },
          { title: "Rapport de vérification", result: "La preuve de la qualité", tag: "Leçon 10" },
          {
            title: "Licences et démo vidéo",
            result: "Le droit et une démo de secours",
            tag: "Leçon 11",
          },
        ],
      },
      p: [
        "Pourquoi : le dossier final réunit tout ce que vous avez fait au M2. L’évaluateur note ce qu’il a pu ouvrir lui-même.",
        "Le résultat de cette phase est un prototype publié et un dossier de documents qui l’accompagne. L’évaluateur doit pouvoir tout ouvrir à partir des liens, sans votre aide.",
      ],
      table: {
        head: ["Ce qu’il contient", "D’où ça vient"],
        rows: [
          ["Le prototype à une adresse et le dépôt", "Leçons 7 et 9"],
          ["README, PASSPORT.md, AGENTS.md", "Leçons 7–9"],
          ["Journal de délégation", "Leçon 8"],
          ["Rapport de vérification", "Leçon 10"],
          ["Tableau des licences et démo vidéo", "Cette leçon"],
        ],
      },
    },
  ],
  terms: [
    ["Staging", "Un environnement de test avant la production"],
    ["Production", "La version que voient les utilisateurs"],
    ["HTTPS", "Une connexion sécurisée entre le navigateur et le site"],
    ["Tableau des licences", "Les composants et leurs conditions d’utilisation"],
    ["Plafond de dépenses", "Une limite supérieure des dépenses d’API dans le tableau de bord du fournisseur"],
    ["Monitoring", "Le suivi des erreurs et des mises à jour, les sauvegardes"],
    [
      "Localisation des données",
      "Le stockage des données personnelles des citoyens du Kazakhstan dans une base située au Kazakhstan",
    ],
    [
      "Transfert transfrontalier",
      "Le transfert de données personnelles hors du pays, y compris dans une requête à un modèle étranger",
    ],
    ["OWASP Top 10", "Une liste des failles les plus courantes des applications web"],
    ["CI/CD", "La vérification et la mise en production automatiques de chaque modification"],
    [
      "Wrangler",
      "La ligne de commande de Cloudflare : connexion, base D1, secrets et déploiement",
    ],
    ["Cloudflare D1", "Une base SQLite dans le cloud de Cloudflare, liée à un Worker"],
    [
      "Supabase",
      "Un PostgreSQL dans le cloud avec connexion, stockage de fichiers et tableau de bord des tables",
    ],
    [
      "RLS",
      "Row Level Security : des règles dans la base qui définissent quelles lignes voit chaque utilisateur",
    ],
    ["Caddy", "Un serveur web qui obtient et renouvelle tout seul le certificat HTTPS"],
    ["Health check", "Une adresse à laquelle un service signale qu’il fonctionne"],
    ["Retour arrière", "Un retour rapide à la version précédente qui fonctionnait"],
  ],
  templates: [
    {
      name: "Avertissement sur l’IA",
      body: "Les réponses sont produites par une intelligence artificielle et peuvent contenir des erreurs. Vérifiez le résultat avant de l’utiliser. Ne saisissez pas de données personnelles ou confidentielles.",
    },
    {
      name: "Tableau des licences",
      body: "Composant | Version | Licence ou conditions | Ce qu’elle exige | Lien",
    },
    {
      name: "Prompt : vérification avant publication",
      body: "Vérifie le projet avant publication : clés, mots de passe et données personnelles dans tout l’historique de Git ; où la clé d’API est utilisée et si elle est visible dans le navigateur ; limites de taille des entrées ; présence d’une licence et d’un avertissement sur l’IA. Montre où tu as trouvé quoi. Ne modifie rien sans ma confirmation.",
    },
    {
      name: "Passeport d’hébergement et de sécurité",
      body: "Où les données sont stockées : [pays, fournisseur, centre de données]\nY a-t-il des données personnelles : [lesquelles]\nAnonymisation avant la requête au modèle : [comment]\nSauvegardes : [où, à quelle fréquence, date du dernier test de restauration]\nSecrets : [uniquement dans des variables d’environnement : oui/non]\nAccès à la base : [un utilisateur séparé avec des droits minimaux : oui/non]\nHTTPS : [oui/non]\nMonitoring et alertes : [ce qui est suivi]\nEn cas de fuite : [qui informe l’organe habilité dans un délai d’un jour ouvré]",
    },
    {
      name: "Prompt : audit de sécurité",
      body: "Vérifie le projet selon l’OWASP Top 10 : où les droits d’accès sont vérifiés, s’il y a des injections SQL ou des requêtes construites à partir de chaînes, comment les mots de passe sont stockés, où sont les secrets, quelles dépendances sont vulnérables. Montre à part où vont les données personnelles et si elles sont envoyées à des services externes. Donne les fichiers et les lignes ; ne modifie rien sans ma confirmation.",
    },
    {
      name: "Prompt Codex : démo sur Cloudflare",
      body: 'Prépare le projet pour une publication sur Cloudflare Workers avec une base D1. Les données de démo sont uniquement synthétiques.\n- Ajoute wrangler.jsonc : le nom du projet, compatibility_flags nodejs_compat, un lien vers la base D1 avec binding "DB", database_name [nom de la base], database_id [ID obtenu par wrangler d1 create].\n- Déplace le schéma de la base dans le dossier migrations sous forme de fichiers SQL numérotés pour wrangler d1 migrations.\n- Configure la compilation pour que le serveur lise la base depuis env.DB et les clés depuis env, sans aucune valeur dans le code.\n- Utilise la clé du modèle d’IA uniquement sur le serveur ; elle ne doit pas figurer dans le code des pages.\n- Ajoute au README une section « Déploiement » : les commandes wrangler login, d1 create, d1 migrations apply --remote, secret put, deploy, dans l’ordre.\nN’exécute pas les commandes qui se connectent à mon compte ou publient le projet : montre-les-moi et je les lancerai moi-même.',
    },
    {
      name: "Prompt Codex : démo sur Supabase",
      body: "Connecte le projet à Supabase. Les données de démo sont uniquement synthétiques.\n- Décris les tables par des migrations SQL dans supabase/migrations.\n- Active Row Level Security pour chaque table et écris des règles : un utilisateur ne lit et ne modifie que ses propres lignes, un enseignant, les lignes de ses groupes.\n- Dans le code des pages, utilise uniquement le Project URL et la clé publique tirés de variables d’environnement. La clé secrète, uniquement dans les fonctions serveur.\n- Connexion : e-mail et Google via Supabase Auth.\n- Ajoute au README : comment appliquer les migrations (supabase link, db push), quelles variables définir sur l’hébergement de l’interface, comment vérifier le RLS avec deux comptes.\nNe publie rien et ne saisis pas de clés toi-même : montre les commandes et les endroits où je les mettrai.",
    },
    {
      name: "Prompt Codex : serveur au Kazakhstan",
      body: "Prépare le projet pour fonctionner sur un serveur Ubuntu 24.04 au Kazakhstan. Il contiendra des données personnelles de citoyens du Kazakhstan.\n- Un Dockerfile pour l’application et un docker-compose.yml : l’application, PostgreSQL avec un volume de données, Caddy pour le HTTPS.\n- Un Caddyfile pour le domaine [votre-domaine.kz] avec un certificat automatique.\n- Tous les mots de passe et clés dans .env ; ajoute .env.example sans valeurs et .env à .gitignore.\n- N’expose pas PostgreSQL : uniquement le réseau interne de compose.\n- Un script de sauvegarde : un pg_dump quotidien avec la date dans le nom, et la suppression des copies de plus de 30 jours.\n- README : installation de Docker, premier lancement, mise à jour (git pull, docker compose up -d --build), restauration à partir d’une sauvegarde.\nNe te connecte pas au serveur et ne demande pas de mots de passe : uniquement des fichiers dans le dépôt et des commandes que je lancerai moi-même.",
    },
    {
      name: "Prompt : les données restent au Kazakhstan",
      body: "Sépare le projet en deux parties pour que les données personnelles ne soient stockées qu’au Kazakhstan. Ne modifie pas la logique de l’application.\n- L’interface reste sur Vercel et ne stocke aucune donnée personnelle.\n- Déploie le serveur (API) et PostgreSQL sur un serveur Ubuntu au Kazakhstan avec Docker et docker-compose.\n- L’interface appelle l’API en HTTPS ; prends l’adresse de l’API dans la variable d’environnement API_URL.\n- Dans CORS, n’autorise que les requêtes venant du domaine de l’interface.\n- Garde tous les secrets (le mot de passe de la base, la clé d’API du modèle) dans .env sur le serveur ; ajoute .env à .gitignore.\n- N’envoie au modèle externe que le texte de la tâche, sans noms ni identifiants des élèves, et consigne chacune de ces requêtes sans données personnelles.\nÉcris un README : comment configurer le serveur, activer le HTTPS et le relier à l’interface. Dessine un schéma : où chaque type de données est stocké et où il est envoyé.",
    },
  ],
  practice: {
    title: "Mise en production",
    minutes: 70,
    steps: [
      "Étape 1. Remplissez le passeport d’hébergement et de sécurité : où les données sont stockées, HTTPS, secrets, sauvegardes. (10 min)",
      "Étape 2. Vérifiez l’historique de Git à la recherche de secrets (cherchez « key », « token », « password ») et lancez le prompt d’audit de sécurité. Examinez vous-même le résultat. (15 min)",
      "Étape 3. Définissez un plafond de dépenses dans le tableau de bord du fournisseur du modèle. (5 min)",
      "Étape 4. Parcourez la liste de contrôle avant publication et ajoutez un avertissement sur l’IA dans l’interface. (10 min)",
      "Étape 5. Mettez à jour le README et dressez le tableau des licences. (20 min)",
      "Étape 5. Enregistrez une démo vidéo de 2 minutes : c’est votre démonstration de secours. (10 min)",
    ],
    deliverable: "Un lien vers le prototype + README + tableau des licences + démo vidéo.",
  },
  homework: [
    "Étape 5. Demandez à une personne extérieure au cours d’ouvrir l’adresse et de parcourir le scénario sans votre aide. Corrigez ce sur quoi elle a bloqué.",
    "Étape 1. Si le prototype traitera des données personnelles de citoyens du Kazakhstan, choisissez un fournisseur kazakh et déplacez-y la base avant de l’ouvrir au public.",
    "Étape 3. Publiez la démo selon la voie A (Cloudflare) ou B (Supabase) : donnez à Codex le prompt des modèles de la leçon, et faites vous-même les commandes de connexion, les clés et le déploiement. Rendez l’adresse et notez dans le passeport d’hébergement où sont stockées les données.",
  ],
  checklist: [
    "Le prototype s’ouvre à une adresse publique en navigation privée.",
    "La clé ne figure ni dans le dépôt, ni dans l’historique de Git, ni dans le code des pages.",
    "Un plafond de dépenses est défini, et vous en avez la confirmation.",
    "L’avertissement sur l’IA est visible avant le début du travail.",
    "Le README contient les limites et une section sur l’utilisation de l’IA.",
    "Le tableau des licences recense les bibliothèques, les modèles et les données.",
    "La démo vidéo est enregistrée et s’ouvre.",
    "Le dossier final est réuni, et tous les liens s’ouvrent sans votre aide.",
    "On sait où sont stockées les données : les données personnelles des citoyens du Kazakhstan sont dans une base située au Kazakhstan.",
    "Un audit selon l’OWASP Top 10 a été fait, et il ne reste aucun problème critique.",
    "À l’aide du schéma du README, vous savez répondre : où sont les noms des élèves, ce qui part vers la plateforme de l’interface et ce qui part vers le modèle.",
    "La voie de publication a été choisie en connaissance de cause : A ou B pour une démo sur données synthétiques, C dès qu’apparaissent de vrais utilisateurs.",
  ],
  mistakes: [
    "Supprimer la clé du fichier et considérer le problème réglé. Elle est restée dans l’historique.",
    "Appeler le modèle directement depuis le code de la page : n’importe quel visiteur verra la clé.",
    "Publier sans plafond de dépenses.",
    "Ne pas vérifier une nouvelle version avant la mise en production.",
    "N’avoir qu’une démo en direct avant la soutenance, sans enregistrement.",
    "Stocker des données personnelles de citoyens du Kazakhstan dans un cloud étranger.",
    "Envoyer des données personnelles à un modèle étranger sans les anonymiser.",
  ],
  quiz: [
    {
      q: "Une clé figurait dans un commit il y a un mois et a maintenant été supprimée. Est-ce sûr ?",
      options: [
        "Oui",
        "Oui, si le dépôt est privé",
        "Non : elle est dans l’historique ; il faut révoquer la clé et en émettre une nouvelle",
      ],
      correct: 2,
      why: "L’historique de Git garde tout : une clé compromise se révoque.",
    },
    {
      q: "Où doit s’exécuter la requête au modèle avec la clé ?",
      options: [
        "Dans le code de la page, dans le navigateur",
        "Côté serveur",
        "Dans le fichier README",
      ],
      correct: 1,
      why: "Le code dans le navigateur est visible du visiteur, tandis que sur le serveur la clé est cachée.",
    },
    {
      q: "À quoi sert un plafond de dépenses ?",
      options: [
        "À ce qu’une erreur ou une attaque ne brûle pas le budget",
        "À ce que le modèle fonctionne plus vite",
        "À ce que les réponses soient plus exactes",
      ],
      correct: 0,
      why: "Une boucle qui ne s’arrête pas ou un grand flux de requêtes dépensent vite de l’argent.",
    },
    {
      q: "Où vérifiez-vous d’abord une nouvelle version ?",
      options: [
        "Directement en production",
        "Dans l’environnement de test (staging)",
        "Lire le diff suffit",
      ],
      correct: 1,
      why: "Ainsi, c’est vous qui voyez l’erreur, pas les utilisateurs.",
    },
    {
      q: "Que faut-il montrer à l’utilisateur du prototype avant qu’il ne commence ?",
      options: [
        "Un avertissement indiquant que les réponses sont générées par l’IA et doivent être vérifiées",
        "Le nom du fournisseur et le prix d’une requête",
        "Rien : c’est un détail interne",
      ],
      correct: 0,
      why: "L’article 21 de la loi sur l’IA l’exige, et cela réduit le risque de confiance excessive.",
    },
    {
      q: "Que doit contenir le tableau des licences ?",
      options: [
        "Uniquement votre code",
        "Uniquement les services payants",
        "Les bibliothèques, les modèles et les données avec leurs conditions d’utilisation",
      ],
      correct: 2,
      why: "Tout ce que le projet utilise venant de tiers compte, y compris ce qui est gratuit.",
    },
    {
      q: "Un service collecte les noms complets et les IIN des élèves. Où la base doit-elle être stockée selon la loi du Kazakhstan ?",
      options: [
        "Dans n’importe quel cloud avec HTTPS",
        "Sur le territoire de la République du Kazakhstan",
        "Uniquement sur l’ordinateur du développeur",
      ],
      correct: 1,
      why: "Le paragraphe 2 de l’article 12 de la loi du Kazakhstan « Sur les données personnelles et leur protection » exige que la base contenant des données personnelles soit conservée au Kazakhstan.",
    },
    {
      q: "Vous envoyez par l’API à un modèle étranger un texte contenant le nom complet d’un client. De quoi s’agit-il ?",
      options: [
        "D’une requête ordinaire que la loi ne concerne pas",
        "D’un transfert de données personnelles à l’étranger : anonymisez avant la requête",
        "Seulement d’une question de coût en jetons",
      ],
      correct: 1,
      why: "La requête emporte des données hors du pays. Les anonymiser avant l’appel au modèle supprime ce risque.",
    },
    {
      q: "Comment se protéger contre une injection SQL ?",
      options: [
        "Avec des requêtes paramétrées",
        "Cacher le champ de saisie",
        "Limiter la longueur de la chaîne",
      ],
      correct: 0,
      why: "Les paramètres sont transmis séparément du texte de la requête et ne peuvent pas le modifier.",
    },
  ],
};
