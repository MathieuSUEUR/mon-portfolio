import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import RichText from "@/components/RichText";
import TriathlonLines from "@/components/TriathlonLines";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/i18n-config";
import { projects } from "@/lib/projects";

const LINKEDIN_URL = "https://www.linkedin.com/in/mathieu-sueur-681616346/";

// Text and buttons use solid colors; only clickable elements react on hover.
const competencies = [
  { id: "C1", badge: "bg-brand-700", line: "border-brand-700" },
  { id: "C2", badge: "bg-canard-700", line: "border-canard-700" },
  { id: "C3", badge: "bg-accent-700", line: "border-accent-700" },
  { id: "C4", badge: "bg-brand-700", line: "border-brand-700" },
  { id: "C5", badge: "bg-canard-700", line: "border-canard-700" },
  { id: "C6", badge: "bg-accent-700", line: "border-accent-700" },
] as const;

// Same categories as the "Compétences" block of the CV.
const techStack = [
  {
    folder: "web/",
    folderClass: "text-accent-400",
    badgeClass: "bg-accent-500/15 border-accent-500/40 text-accent-300",
    items: ["PHP", "Symfony", "HTML", "CSS", "Next.js"],
  },
  {
    folder: "languages/",
    folderClass: "text-canard-400",
    badgeClass: "bg-canard-500/15 border-canard-500/40 text-canard-300",
    items: ["Java", "C", "C#", "C++", "JavaScript"],
  },
  {
    folder: "data/",
    folderClass: "text-brand-300",
    badgeClass: "bg-brand-500/20 border-brand-400/50 text-brand-200",
    items: ["SQL", "PL/SQL", "MySQL", "Oracle", "NoSQL"],
  },
  {
    folder: "tools/",
    folderClass: "text-slate-300",
    badgeClass: "bg-slate-500/15 border-slate-500/40 text-slate-200",
    items: ["Linux", "Git", "PhpStorm", "IntelliJ IDEA", "VS Code"],
  },
];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { hero, about, education, experience, skills, portfolio, contact } = dict;

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50">
      <Header lang={lang} nav={dict.nav} labels={dict.header} />

      <main className="flex flex-1 flex-col">
        {/* Section Accueil */}
        <section id="accueil" className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 md:px-12 py-24 text-center bg-brand-950 overflow-hidden">

          {/* Fond : parcours de triathlon en lignes (natation, vélo, course) */}
          <TriathlonLines
            className="absolute bottom-0 left-0 w-full h-28 sm:h-36 lg:h-48 text-canard-400/20 pointer-events-none"
            gateClassName="text-accent-500/50"
          />

          <div className="relative z-10 flex flex-col items-center w-full">
            {/* Portrait */}
            <div className="mb-8">
              <div className="relative h-40 w-40 sm:h-48 sm:w-48 rounded-full border-4 border-brand-900 outline outline-1 outline-offset-4 outline-canard-500/40 bg-brand-800 flex items-center justify-center shadow-xl overflow-hidden">
                <Image
                  src="/images/photopourcv.jpg"
                  alt={hero.portraitAlt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-white mb-6">
              Mathieu SUEUR
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-accent-400 mb-6">
              {hero.subtitle}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-300 leading-relaxed mb-6">
              {hero.intro}
            </p>
            <blockquote className="mt-6 max-w-xl text-slate-300 italic font-medium">
              <span aria-hidden="true" className="block w-10 h-0.5 bg-accent-500 mx-auto mb-4"></span>
              {hero.quote}
            </blockquote>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#0a66c2] border border-[#0a66c2] text-white font-semibold rounded-full shadow-lg hover:bg-[#004182] hover:border-[#004182] hover:-translate-y-1 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section À propos */}
        <section id="apropos" className="min-h-screen w-full flex flex-col items-center justify-center px-4 md:px-12 py-24 bg-white border-t border-slate-200">
          <div className="max-w-5xl w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-800 mb-12 text-center">{about.title}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              {/* Colonne Présentation & Valeurs */}
              <div className="border-t-2 border-brand-700 pt-6">
                <h3 className="text-2xl font-semibold mb-4 text-slate-900">{about.whoTitle}</h3>
                {about.whoParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-slate-600 leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Colonne Qualités & Défauts */}
              <div className="border-t-2 border-canard-700 pt-6">
                <h3 className="text-2xl font-semibold mb-4 text-slate-900">{about.personalityTitle}</h3>
                <dl className="space-y-5">
                  <div>
                    <dt className="font-semibold text-canard-700 mb-1">{about.strengthsTitle}</dt>
                    <dd className="text-slate-600 leading-relaxed">{about.strengths}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-accent-700 mb-1">{about.weaknessTitle}</dt>
                    <dd className="text-slate-600 leading-relaxed">{about.weakness}</dd>
                  </div>
                </dl>
              </div>

              {/* Ligne Passion */}
              <div className="md:col-span-2 relative overflow-hidden bg-gradient-to-r from-brand-800 to-canard-700 p-8 md:p-10 rounded-3xl shadow-lg text-white">
                {/* Basketball Neon (Top Right) */}
                <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.8)] opacity-60">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M 7 5.5 C 10 9, 10 15, 7 18.5" />
                    <path d="M 17 5.5 C 14 9, 14 15, 17 18.5" />
                  </svg>
                </div>

                {/* Running Shoes Neon (Bottom Left) */}
                <div className="absolute bottom-0 left-0 transform -translate-x-1/4 translate-y-1/4 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="text-canard-300 drop-shadow-[0_0_15px_rgba(103,211,224,0.8)] opacity-60">
                    {/* Corps de la chaussure sportive */}
                    <path d="M22 15 c0 2.2 -1.8 4 -4 4 H6 c-2.2 0 -4 -1.8 -4 -4 v-2 c0 -2 1.5 -3.5 3.5 -3.5 l2 -3.5 c0.5 -1 1.5 -1.5 2.5 -1.5 h2 c1 0 2 0.5 2.5 1.5 l2 3.5 c0.5 0.5 1 1 1.5 1 h1.5 c1.5 0 2.5 1 2.5 2.5 v2 Z" />
                    {/* Ligne de séparation de la semelle */}
                    <path d="M2 15 h20" />
                    {/* Crampons / Design de la semelle */}
                    <path d="M6 19 l1 -4" />
                    <path d="M10 19 l1 -4" />
                    <path d="M14 19 l1 -4" />
                    <path d="M18 19 l1 -4" />
                    {/* Logo/Ligne aérodynamique sur le côté */}
                    <path d="M7 12 l3 -2 l5 3" />
                    {/* Lignes de vitesse */}
                    <line x1="0" y1="10" x2="3" y2="10" />
                    <line x1="1" y1="13" x2="4" y2="13" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4 py-4">
                  <h3 className="text-2xl md:text-3xl font-bold mb-1">{about.sportTitle}</h3>
                  <p className="text-white/90 leading-relaxed text-lg max-w-2xl mx-auto">
                    {about.sport}
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline - Parcours */}
            <div id="parcours" className="mt-24 scroll-mt-24">
              <h3 className="text-3xl font-bold text-slate-900 mb-10 text-center">{education.title}</h3>

              <div className="relative border-l-2 border-brand-200 flex flex-col justify-center ml-2 md:ml-12 lg:ml-24 space-y-12">
                {education.items.map((item, index) => {
                  const isCurrent = index === 0;
                  return (
                    <div key={item.date} className="relative">
                      {isCurrent ? (
                        <div className="absolute -left-[11px] w-5 h-5 bg-brand-700 rounded-full flex items-center justify-center ring-4 ring-white">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                      ) : (
                        <div className="absolute -left-[11px] w-5 h-5 bg-slate-300 rounded-full ring-4 ring-white"></div>
                      )}
                      <div className="pl-10">
                        <span
                          className={
                            isCurrent
                              ? "inline-block px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-sm font-bold mb-2 tracking-wide uppercase"
                              : "inline-block px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-sm font-semibold mb-2"
                          }
                        >
                          {item.date}
                        </span>
                        <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                        <p className="text-slate-600 mt-2 font-medium">{item.place}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Conteneur Expériences */}
            <div id="experience" className="mt-24 scroll-mt-24 flex flex-col gap-10">

              {/* Titre de section */}
              <h3 className="text-3xl font-bold text-slate-900 text-center">{experience.title}</h3>

              {/* Expérience - Stage */}
              <article className="flex flex-col">

                {/* Image en haut */}
                <div className="w-full h-56 relative overflow-hidden rounded-xl border border-slate-200">
                  <Image
                    src="/images/i.png"
                    alt={experience.imageAlt}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Contenu texte en dessous */}
                <div className="pt-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{experience.internshipTitle}</h3>

                  <h4 className="text-xl font-bold text-canard-700 mb-6">
                    {experience.role}
                  </h4>

                  <div className="max-w-3xl space-y-4 text-slate-600 leading-relaxed text-[15px] sm:text-base">
                    {experience.paragraphs.map((paragraph, index) => (
                      <p key={index}>
                        <RichText text={paragraph} />
                      </p>
                    ))}
                    <div className="pt-4 mt-2">
                      <a href="https://www.ice-dev.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-canard-700 font-semibold hover:text-canard-900 transition-colors group">
                        {experience.seeResult}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </article>

            </div>
          </div>
        </section>

        {/* Section Compétences */}
        <section id="competences" className="min-h-screen flex flex-col items-center justify-center px-4 md:px-12 py-24 bg-slate-100 border-t border-slate-200 transition-colors">
          <div className="max-w-6xl w-full">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-canard-700 mb-6">{skills.title}</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {skills.subtitle}
              </p>
            </div>

            {/* Grille des compétences (C1 à C6) */}
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 mb-16">
              {competencies.map((comp) => (
                <li key={comp.id} className={`border-t-2 ${comp.line} pt-4`}>
                  <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-bold text-white mb-3 ${comp.badge}`}>
                    {comp.id}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{skills.competencies[comp.id]}</h3>
                </li>
              ))}
            </ul>

            {/* Réflexion et Parcours */}
            <div className="max-w-3xl mx-auto border-l-4 border-canard-700 pl-6 md:pl-8 space-y-4 text-slate-700 text-[15px] sm:text-base leading-relaxed">
              {skills.reflection.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Compétences personnelles - Stack technique */}
            <div className="mt-16">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-brand-800 mb-4">{skills.stackTitle}</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">{skills.stackSubtitle}</p>
              </div>

              {/* Terminal-style container */}
              <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
                {/* Barre de fenêtre terminal */}
                <div className="flex items-center gap-2 px-6 py-4 bg-slate-800 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="ml-4 text-slate-400 text-sm font-mono">~/mathieu/skills — bash</span>
                </div>

                {/* Contenu */}
                <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10">
                  {techStack.map((category) => (
                    <div key={category.folder}>
                      <div className="flex items-center gap-2 mb-5">
                        <span className="text-canard-400 font-mono text-sm select-none">$</span>
                        <span className="text-slate-300 font-mono text-sm">ls <span className={category.folderClass}>{category.folder}</span></span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <span key={item} className={`px-3 py-1.5 border rounded-lg text-sm font-mono font-medium ${category.badgeClass}`}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ligne de prompt finale */}
                <div className="px-8 md:px-12 pb-8 flex items-center gap-2">
                  <span className="text-canard-400 font-mono text-sm select-none">$</span>
                  <span className="w-2 h-4 bg-canard-400 rounded-sm animate-pulse inline-block"></span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Section Portfolio */}
        <section id="portfolio" className="min-h-screen flex flex-col items-center justify-center px-4 md:px-12 py-24 bg-white border-t border-slate-200">
          <div className="max-w-6xl w-full">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-800 mb-6">{portfolio.title}</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {portfolio.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Ce portfolio — lien vers le code source sur GitHub */}
              <a
                href="https://github.com/MathieuSUEUR/mon-portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-slate-50 rounded-3xl overflow-hidden shadow-md border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-brand-300 hover:-translate-y-2"
              >
                {/* Aperçu du projet */}
                <div className="w-full h-48 bg-slate-200 overflow-hidden relative">
                  <Image
                    src="/images/previewPortfolio.png"
                    alt={portfolio.portfolioImageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Informations */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-brand-700 transition-colors">
                    {portfolio.portfolioTitle}
                  </h3>

                  <div className="mt-auto pt-4 border-t border-slate-200">
                    <h4 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">{portfolio.technologies}</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((t) => (
                        <span key={t} className="px-3 py-1 bg-white text-slate-700 border border-slate-200 rounded-lg text-xs font-medium shadow-sm transition-colors group-hover:border-brand-200">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>

              {/* Projets avec une page de présentation (lib/projects.ts) */}
              {projects.map((project) => {
                const text = dict.projects[project.slug];
                const cover = project.images[0];
                return (
                  <Link
                    key={project.slug}
                    href={`/${lang}/projects/${project.slug}`}
                    className="group flex flex-col bg-slate-50 rounded-3xl overflow-hidden shadow-md border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-canard-300 hover:-translate-y-2"
                  >
                    {/* Aperçu : trois captures pour une appli mobile, sinon la première capture, sinon une icône */}
                    <div className="w-full h-48 bg-slate-100 overflow-hidden relative flex items-center justify-center">
                      {cover && project.screenshotFormat === "phone" ? (
                        <div className="absolute inset-0 bg-brand-950 flex items-end justify-center gap-3 px-6 pt-6">
                          {project.images.slice(0, 3).map((src) => (
                            <div key={src} className="relative w-1/4 h-full overflow-hidden rounded-t-xl border border-b-0 border-white/15 transition-transform duration-500 group-hover:-translate-y-1">
                              <Image src={src} alt="" fill sizes="120px" className="object-cover object-top" />
                            </div>
                          ))}
                        </div>
                      ) : cover ? (
                        <Image
                          src={cover}
                          alt={text.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-canard-500/10"></div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-canard-600/80 relative z-10 transition-transform duration-500 group-hover:scale-110">
                            <line x1="18" y1="20" x2="18" y2="10" />
                            <line x1="12" y1="20" x2="12" y2="4" />
                            <line x1="6" y1="20" x2="6" y2="14" />
                            <line x1="2" y1="20" x2="22" y2="20" />
                          </svg>
                        </>
                      )}
                    </div>

                    {/* Informations */}
                    <div className="p-8 flex flex-col flex-grow">
                      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-canard-700 transition-colors">
                        {text.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">{text.summary}</p>

                      <div className="mt-auto pt-4 border-t border-slate-200">
                        {project.technologies.length > 0 && (
                          <>
                            <h4 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">{portfolio.technologies}</h4>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.technologies.map((t) => (
                                <span key={t} className="px-3 py-1 bg-white text-slate-700 border border-slate-200 rounded-lg text-xs font-medium shadow-sm transition-colors group-hover:border-canard-200">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </>
                        )}
                        <span className="inline-flex items-center gap-2 text-accent-700 font-semibold">
                          {portfolio.seeProject}
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 md:px-12 py-24 bg-slate-50 border-t border-slate-200 overflow-hidden">

          {/* Décor : le même parcours de triathlon que l'accueil, en clair */}
          <TriathlonLines
            className="absolute bottom-0 left-0 w-full h-28 sm:h-36 lg:h-48 text-brand-300/40 pointer-events-none"
            gateClassName="text-accent-500/40"
          />

          <div className="relative z-10 max-w-3xl w-full text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-800">{contact.title}</h2>
            <p className="text-lg text-slate-600 mb-12">
              {contact.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Mail */}
              <a href="mailto:matsueur@outlook.fr" className="flex items-center gap-3 px-8 py-4 bg-brand-800 hover:bg-brand-900 text-white font-semibold rounded-2xl shadow-lg hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto justify-center group">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90 group-hover:opacity-100 transition-opacity"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                <span>{contact.email}</span>
              </a>

              {/* Conteneur pour les réseaux sociaux */}
              <div className="flex gap-4">
                {/* LinkedIn */}
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex items-center justify-center w-14 h-14 bg-white border border-slate-200 text-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:border-[#0a66c2] rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                </a>

                {/* GitHub */}
                <a href="https://github.com/MathieuSUEUR" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex items-center justify-center w-14 h-14 bg-white border border-slate-200 text-slate-900 hover:bg-slate-900 hover:text-white hover:border-slate-900 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
