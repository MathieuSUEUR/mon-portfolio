import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ProjectGallery from "@/components/ProjectGallery";
import RichText from "@/components/RichText";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/i18n-config";
import { getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  const text = getDictionary(lang).projects[project.slug];
  return { title: `${text.title} | Mathieu SUEUR`, description: text.summary };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();

  const dict = getDictionary(lang);
  const { projectPage } = dict;
  const text = dict.projects[project.slug];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50">
      <Header lang={lang} nav={dict.nav} labels={dict.header} />

      <main className="flex-1 w-full px-4 md:px-12 py-16">
        <article className="mx-auto max-w-5xl">
          <Link
            href={`/${lang}#portfolio`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:-translate-x-1 transition-transform"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
            {projectPage.back}
          </Link>

          <header className="mt-8 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-canard-700 mb-6">
              {text.title}
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">{text.summary}</p>

            {(project.technologies.length > 0 || project.repoUrl) && (
              <div className="mt-8 flex flex-wrap items-center gap-6">
                {project.technologies.length > 0 && (
                  <div>
                    <h2 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">{projectPage.technologies}</h2>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="px-3 py-1 bg-white text-slate-700 border border-slate-200 rounded-lg text-xs font-medium shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-800 text-white text-sm font-semibold rounded-xl shadow-md hover:bg-brand-900 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    {projectPage.sourceCode}
                  </a>
                )}
              </div>
            )}
          </header>

          <section aria-labelledby="gallery-title" className="mb-16">
            <h2 id="gallery-title" className="text-2xl font-bold text-slate-900 mb-6">{projectPage.gallery}</h2>
            {project.images.length > 0 ? (
              <ProjectGallery
                images={project.images.map((src, index) => ({ src, caption: text.imageCaptions[index] }))}
                format={project.screenshotFormat}
                title={text.title}
                labels={projectPage}
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 h-56 rounded-3xl border-2 border-dashed border-slate-300 bg-white text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                <p className="font-medium">{projectPage.galleryEmpty}</p>
              </div>
            )}
          </section>

          <div className="grid gap-12">
            {text.sections.map((section) => (
              <section key={section.heading} className="max-w-3xl border-t border-slate-300 pt-8">
                <h2 className="text-2xl font-semibold text-slate-900 mb-4">{section.heading}</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
