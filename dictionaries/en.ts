import type { Dictionary } from "./fr";

// Text wrapped in **double asterisks** is rendered in bold (see components/RichText.tsx).
export const en: Dictionary = {
  meta: {
    title: "My Portfolio",
    description: "Mathieu Sueur's portfolio",
  },
  nav: {
    accueil: "Home",
    apropos: "About",
    parcours: "Education",
    experience: "Experience",
    competences: "Skills",
    portfolio: "Portfolio",
    contact: "Contact",
  },
  header: {
    home: "Back to home page",
    language: "Language",
    menu: "Menu",
    cv: "CV",
    cvFile: "/cv-en.pdf",
    cvView: "View",
    cvViewTitle: "View my CV",
    cvDownload: "Download",
    cvDownloadTitle: "Download my CV",
  },
  hero: {
    portraitAlt: "Portrait of Mathieu SUEUR",
    subtitle: "Third-year Computer Science student (BUT) in Amiens, France",
    intro:
      "Currently specializing in back-end development, I want to strengthen my expertise as a developer first, then move on to tech project management or freelancing.",
    quote: "\"Practice makes perfect.\"",
  },
  about: {
    title: "About me",
    whoTitle: "Who am I?",
    whoParagraphs: [
      "Calm-minded and eager to learn, I put commitment and a culture of work done well at the heart of how I work.",
      "My background has given me a broad view of software development. I have built solid technical skills, from code optimization to designing efficient databases.",
    ],
    personalityTitle: "Personality",
    strengthsTitle: "My strengths",
    strengths:
      "Proactive and quick to learn, I become productive in new environments very fast. While I work well on my own, I fit easily into collaborative teams to move projects forward.",
    weaknessTitle: "What I'm working on",
    weakness:
      "When facing a complex bug, I tend to keep at it alone for too long before asking the team for help. To fix this, I now follow a \"timeboxing\" rule: if I'm stuck on a problem for more than an hour, I ask a colleague.",
    sportTitle: "Passionate about sport",
    sport:
      "Sport is a real driving force in my daily balance. 17 years of club basketball have given me a strong team spirit and a sense of collective effort. Alongside it, triathlon builds my discipline and my drive to push my limits.",
  },
  education: {
    title: "Education",
    items: [
      {
        date: "2024 - Present",
        title: "BUT in Computer Science (3-year Bachelor of Technology)",
        place: "IUT d'Amiens (University Institute of Technology)",
      },
      {
        date: "2023 - 2024",
        title: "Bachelor's degree in Mathematics & Computer Science (1st year)",
        place: "Amiens",
      },
      {
        date: "July 2023",
        title: "French Baccalauréat (high-school diploma), with honors",
        place: "Majors: Mathematics & Computer Science",
      },
    ],
  },
  experience: {
    title: "Experience",
    imageAlt: "Preview of the ice-dev.com website built during the internship",
    internshipTitle: "Internship",
    role: "Web Development (Symfony)",
    paragraphs: [
      "During this internship, I dove deep into the **Symfony** ecosystem. My main assignment took me through every stage of a web project, from the initial setup to building complete interfaces.",
      "I was in charge of designing and **building the database**, as well as carrying out the **complete, customized setup** of the project. To let the team manage the site on their own, I built a highly tailored administration interface with **Sonata Admin**.",
      "Finally, I deepened my knowledge of **search engine optimization (SEO)**, working directly on improving the platform's overall visibility in search engines.",
    ],
    seeResult: "See the result",
  },
  skills: {
    title: "Degree competencies (BUT)",
    subtitle: "Core computer science skills built up progressively throughout the degree.",
    competencies: {
      C1: "Develop software applications",
      C2: "Optimize software applications",
      C3: "Administer computer systems",
      C4: "Manage information and data",
      C5: "Lead a project",
      C6: "Work within an IT team",
    },
    reflection: [
      "Development is a continuous learning process. When I started, writing optimized and readable (clean) code and finding my way through official documentation were real challenges; daily practice has turned them into second nature.",
      "The more I deepen my technical skills, the more I realize how wide the range of possible careers is. Wanting to explore them, I chose Track A of the BUT (Application Development): a versatile path, ideal for building a well-rounded profile and keeping as many doors open as possible.",
    ],
    stackTitle: "My Tech Stack",
    stackSubtitle: "The technologies I work with, honed through projects and hands-on experience.",
  },
  portfolio: {
    title: "My Portfolio",
    subtitle: "Here is a selection of my projects. Click a card to learn more.",
    technologies: "Technologies used",
    portfolioTitle: "My Portfolio",
    portfolioImageAlt: "Portfolio preview",
    seeProject: "View project",
  },
  contact: {
    title: "Contact me",
    subtitle:
      "Have a project in mind, a question, or just want to talk? I'd be happy to hear from you!",
    email: "Send me an email",
  },
  projectPage: {
    back: "Back to projects",
    gallery: "Screenshots",
    galleryEmpty: "Screenshots coming soon.",
    screenshot: "screenshot",
    open: "Enlarge image",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    technologies: "Technologies used",
    sourceCode: "View the code on GitHub",
  },
  projects: {
    "sports-stats": {
      title: "Sports Statistics",
      summary:
        "Velocity, a mobile app that tracks endurance sports statistics, with a game layer: points, levels, challenges and rewards.",
      imageCaptions: [
        "Home",
        "Daily challenges",
        "Collective challenges",
        "Choosing the sport",
        "Profile and progress",
        "Trophies",
        "Friends leaderboard",
        "Team",
        "Activity feed",
      ],
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Velocity records workouts with GPS: running, cycling, trail running, mountain biking, walking, cross-country skiing… Every workout moves the player forward with points, levels, trophies, daily challenges and collective challenges at the scale of a region or the whole of France.",
            "It is a student project built at the IUT of Amiens (France) from September to December 2026, by a team of five: **three developers** (including me), **a system administrator** and **a database specialist**.",
          ],
        },
        {
          heading: "Features",
          paragraphs: [
            "**GPS recording**: live map, tracking with the screen off on Android, offline saving then sync. Each workout shows the pace, the elevation gain and the split times per kilometre, with GPX and Strava export.",
            "**Challenges**: daily challenges generated around the player's location (loop, reaching a landmark, free distance), and national and regional collective challenges that progress with every player's workouts.",
            "**Social**: friends, suggestions, activity feed, leaderboard, private messaging, and teams with a weekly ranking and team duels.",
            "**AI coach**: a summary and advice produced by an open-source language model hosted on our server (Ollama).",
            "**Privacy**: private accounts, blocking and reporting. Friends see a workout's statistics, never its location.",
          ],
        },
        {
          heading: "My role",
          paragraphs: [
            "**Accounts and profile**: user accounts in the database, and the profile with weekly, monthly and yearly statistics, the photo and the workout history.",
            "**Social features**: friends, search, suggestions, activity feed, leaderboard, account visibility, blocking, reporting and notifications.",
            "**Recording**: sport selection, screen-off tracking, and progress points computed on active time.",
            "**Also**: the AI coach, the route library, Strava and GPX export, pairing a watch through Health Connect, and turning the map marker with the phone's compass.",
          ],
        },
        {
          heading: "Tech stack",
          paragraphs: [
            "**Mobile app**: React, TypeScript, Ionic and Capacitor (Android), Mapbox GL for the map, IndexedDB for offline mode and Firebase for push notifications.",
            "**API**: Fastify 5 in TypeScript, data validation with Zod, JWT and Auth0 authentication (Google sign-in), PostgreSQL with PostGIS for geographic queries, Redis, and RabbitMQ to count collective challenge progress without losing any update.",
            "**Administration**: a dashboard in PHP 8.3.",
          ],
        },
        {
          heading: "Workflow and quality",
          paragraphs: [
            "We built it on **GitHub** following the practices of a professional team: **continuous integration** with GitHub Actions running the tests on every change, and **automatic deployment** to two virtual machines behind Nginx.",
            "Testing covers several levels: about **1,400 unit tests** with Vitest, **integration tests**, and end-to-end user journeys with **Cypress**.",
          ],
        },
      ],
    },
  },
};
