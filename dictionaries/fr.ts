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
      "Le sport est un véritable moteur dans mon équilibre quotidien. Mes 17 années de basket en club m'ont inculqué le sens du collectif et un fort esprit d'équipe. En parallèle, ma pratique de la course à pied nourrit ma rigueur et ma capacité de dépassement de soi.",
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
      summary: "[À compléter] Résumé du projet en une ou deux phrases.",
      sections: [
        { heading: "Présentation", paragraphs: ["[À compléter] Contexte et objectif du projet."] },
        { heading: "Fonctionnalités", paragraphs: ["[À compléter] Ce que fait l'application."] },
        {
          heading: "Ce que j'ai appris",
          paragraphs: ["[À compléter] Difficultés rencontrées et compétences acquises."],
        },
      ],
    },
  },
};

export type Dictionary = typeof fr;
