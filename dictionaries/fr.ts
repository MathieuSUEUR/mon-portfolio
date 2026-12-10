// Text wrapped in **double asterisks** is rendered in bold (see components/RichText.tsx).
export const fr = {
  meta: {
    title: "Mon Portfolio",
    description: "Portfolio de Mathieu Sueur",
  },
  nav: {
    accueil: "Accueil",
    apropos: "À propos",
    parcours: "Mon parcours",
    experience: "Expériences",
    competences: "Compétences",
    portfolio: "Portfolio",
    contact: "Contact",
  },
  header: {
    home: "Retour à l'accueil",
    language: "Langue",
    menu: "Menu",
    cv: "CV",
    cvFile: "/cv.pdf",
    cvView: "Voir",
    cvViewTitle: "Voir le CV",
    cvDownload: "Télécharger",
    cvDownloadTitle: "Télécharger le CV",
  },
  hero: {
    portraitAlt: "Portrait de Mathieu SUEUR",
    subtitle: "Étudiant en 3ème année de BUT informatique à Amiens",
    intro:
      "Actuellement en spécialisation Backend, je souhaite d'abord consolider mon expertise en tant que développeur, pour ensuite évoluer vers la gestion de projets tech ou l'indépendance.",
    quote: "\"C'est en forgeant qu'on devient forgeron.\"",
  },
  about: {
    title: "À propos de moi",
    whoTitle: "Qui suis-je ?",
    whoParagraphs: [
      "Doté d'un esprit calme et d'une forte soif d'apprendre, je place l'engagement et la culture du travail bien fait au cœur de ma démarche professionnelle.",
      "Mon parcours m'a permis de forger une vision globale du développement. J'ai ainsi acquis de solides compétences techniques, allant de l'optimisation du code à la modélisation de bases de données performantes.",
    ],
    personalityTitle: "Personnalité",
    strengthsTitle: "Mes atouts",
    strengths:
      "Proactif et capable de monter rapidement en compétences, je suis très vite opérationnel sur de nouveaux environnements. Bien qu'autonome, je m'intègre facilement dans des dynamiques collaboratives pour faire avancer les projets.",
    weaknessTitle: "Mon point d'attention",
    weakness:
      "Face à un bug complexe, je peux avoir tendance à m'acharner longtemps seul avant de solliciter l'aide de l'équipe. Pour y remédier, j'essaie désormais d'appliquer la règle du \"timeboxing\" : si je bloque plus d'une heure sur un problème, je vais poser la question à un collègue.",
    sportTitle: "Passionné par le sport",
    sport:
      "Le sport est un véritable moteur dans mon équilibre quotidien. Mes 17 années de basket en club m'ont inculqué le sens du collectif et un fort esprit d'équipe. En parallèle, ma pratique du triathlon nourrit ma discipline et ma capacité de dépassement de soi.",
  },
  education: {
    title: "Mon Parcours",
    // The first item is highlighted as the current one.
    items: [
      { date: "2024 - Aujourd'hui", title: "BUT Informatique", place: "IUT d'Amiens" },
      { date: "2023 - 2024", title: "Licence Mathématiques & Informatique (L1)", place: "Amiens" },
      {
        date: "Juillet 2023",
        title: "Baccalauréat Général (mention assez bien)",
        place: "Spécialités Mathématiques & Informatique",
      },
    ],
  },
  experience: {
    title: "Expériences",
    imageAlt: "Aperçu du site ice-dev.com réalisé lors du stage",
    internshipTitle: "Stage Professionnel",
    role: "Développement Web (Symfony)",
    paragraphs: [
      "Au cours de ce stage, j'ai pu plonger au cœur de l'écosystème **Symfony**. Ma mission principale m'a permis d'aborder toutes les étapes d'un projet web, de son initialisation jusqu'à la création d'interfaces complètes.",
      "J'ai été en charge de concevoir et **créer la base de données**, ainsi que de réaliser l'**installation complète et personnalisée** du projet. Pour rendre la gestion du site autonome, j'ai mis en place une interface d'administration sur-mesure très poussée avec **Sonata Admin**.",
      "Enfin, j'ai pu approfondir mes connaissances en **référencement naturel (SEO)**, en intervenant directement pour optimiser la visibilité globale de la plateforme sur les moteurs de recherche.",
    ],
    seeResult: "Voir le résultat",
  },
  skills: {
    title: "Compétences du BUT",
    subtitle:
      "Acquisition progressive des savoir-faire fondamentaux en informatique au fil de la formation.",
    competencies: {
      C1: "Réaliser un développement d'application",
      C2: "Optimiser des applications informatiques",
      C3: "Administrer des systèmes informatiques",
      C4: "Gérer des données de l'information",
      C5: "Conduire un projet",
      C6: "Travailler dans une équipe informatique",
    },
    reflection: [
      "Le développement est un apprentissage continu. Si à mes débuts, l'écriture d'un code optimisé, la lisibilité (clean code) et la navigation dans les documentations officielles représentaient de véritables défis, la pratique quotidienne en a fait des réflexes naturels.",
      "Plus j'approfondis mes compétences techniques, plus je mesure l'immense diversité des carrières qui s'offrent à moi. C'est avec cette volonté d'explorer toutes ces possibilités que j'ai choisi d'intégrer le BUT Parcours A (Développement d'applications). Une voie polyvalente, idéale pour me forger un profil complet et m'ouvrir un maximum de portes pour l'avenir.",
    ],
    stackTitle: "Mon Stack Technique",
    stackSubtitle: "Les technologies que je maîtrise, forgées au fil de projets et d'expériences.",
  },
  portfolio: {
    title: "Mon Portfolio",
    subtitle:
      "Découvrez ici une sélection de mes projets. Cliquez sur une carte pour en savoir plus.",
    technologies: "Technologies utilisées",
    portfolioTitle: "Mon Portfolio",
    portfolioImageAlt: "Aperçu du portfolio",
    seeProject: "Voir le projet",
  },
  contact: {
    title: "Contactez-moi",
    subtitle:
      "Vous avez un projet en tête, une question ou vous souhaitez simplement échanger ? Je suis à votre écoute !",
    email: "M'envoyer un email",
  },
  projectPage: {
    back: "Retour aux projets",
    gallery: "Aperçu",
    galleryEmpty: "Les captures d'écran arrivent bientôt.",
    screenshot: "capture",
    open: "Agrandir l'image",
    close: "Fermer",
    previous: "Image précédente",
    next: "Image suivante",
    technologies: "Technologies utilisées",
    sourceCode: "Voir le code sur GitHub",
  },
  projects: {
    "sports-stats": {
      title: "Statistiques sportives",
      summary:
        "Velocity, une application mobile qui suit les statistiques des sports d'endurance, avec un côté jeu : points, niveaux, défis et récompenses.",
      imageCaptions: [
        "Accueil",
        "Défis du jour",
        "Défis collectifs",
        "Choix du sport",
        "Profil et progression",
        "Trophées",
        "Classement entre amis",
        "Équipe",
        "Fil d'activités",
      ],
      sections: [
        {
          heading: "Présentation",
          paragraphs: [
            "Velocity enregistre les sorties sportives au GPS : course, vélo, trail, VTT, marche, ski de fond… Chaque sortie fait progresser le joueur avec des points, des niveaux, des trophées, des défis du jour et des défis collectifs à l'échelle d'une région ou de toute la France.",
            "C'est un projet étudiant réalisé à l'IUT d'Amiens de septembre à décembre 2026, en équipe de cinq : **trois développeurs** (dont moi), **un administrateur système** et **un spécialiste base de données**.",
          ],
        },
        {
          heading: "Fonctionnalités",
          paragraphs: [
            "**Enregistrement GPS** : carte en direct, suivi écran éteint sur Android, sauvegarde hors ligne puis synchronisation. Chaque sortie affiche l'allure, le dénivelé et les temps au kilomètre, avec un export GPX et Strava.",
            "**Défis** : des défis du jour générés autour de la position du joueur (boucle, découverte d'un lieu, distance libre), et des défis collectifs nationaux et régionaux qui avancent avec les sorties de tous les joueurs.",
            "**Social** : amis, suggestions, fil d'activités, classement, messagerie privée, équipes avec un classement hebdomadaire et des duels entre équipes.",
            "**Coach IA** : un bilan et des conseils produits par un modèle de langage open source hébergé sur notre serveur (Ollama).",
            "**Confidentialité** : comptes privés, blocage et signalement. Les amis voient les statistiques d'une sortie, jamais sa position.",
          ],
        },
        {
          heading: "Mon rôle",
          paragraphs: [
            "**Comptes et profil** : les comptes utilisateurs en base, et le profil avec ses statistiques par semaine, mois et année, sa photo et l'historique des sorties.",
            "**Partie sociale** : amis, recherche, suggestions, fil d'activités, classement, visibilité du compte, blocage, signalement et notifications.",
            "**Enregistrement** : choix du sport, suivi écran éteint, et points de progression calculés sur le temps actif.",
            "**Et aussi** : le coach IA, la bibliothèque de parcours, l'export Strava et GPX, la liaison d'une montre via Health Connect, et l'orientation du marqueur de la carte selon la boussole du téléphone.",
          ],
        },
        {
          heading: "Technique",
          paragraphs: [
            "**Application mobile** : React, TypeScript, Ionic et Capacitor (Android), Mapbox GL pour la carte, IndexedDB pour le mode hors ligne et Firebase pour les notifications push.",
            "**API** : Fastify 5 en TypeScript, validation des données avec Zod, authentification JWT et Auth0 (connexion Google), PostgreSQL avec PostGIS pour les calculs géographiques, Redis, et RabbitMQ pour comptabiliser sans perte la progression des défis collectifs.",
            "**Administration** : un tableau de bord en PHP 8.3.",
          ],
        },
        {
          heading: "Organisation et qualité",
          paragraphs: [
            "Le développement s'est fait sur **GitHub** en respectant les bonnes pratiques d'une équipe professionnelle : une **intégration continue** avec GitHub Actions qui lance les tests à chaque modification, et un **déploiement automatique** sur deux machines virtuelles derrière Nginx.",
            "Les tests couvrent plusieurs niveaux : environ **1\u00a0400 tests unitaires** avec Vitest, des **tests d'intégration**, et les parcours utilisateur testés de bout en bout avec **Cypress**.",
          ],
        },
      ],
    },
  },
};

export type Dictionary = typeof fr;
