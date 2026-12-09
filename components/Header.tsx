"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { locales, type Locale } from "@/i18n-config";

const sections = [
  "accueil",
  "apropos",
  "parcours",
  "experience",
  "competences",
  "portfolio",
  "contact",
] as const;

type HeaderProps = {
  lang: Locale;
  nav: Dictionary["nav"];
  labels: Dictionary["header"];
};

function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  // Every page lives under /fr or /en (the proxy redirects the rest), so the first segment is the locale.
  const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "");

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-zinc-200 bg-zinc-100 p-0.5 text-xs font-semibold"
    >
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${pathWithoutLocale}`}
          hrefLang={locale}
          aria-current={locale === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            locale === lang
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-zinc-500 hover:text-zinc-900"
          }`}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export default function Header({ lang, nav, labels }: HeaderProps) {
  const [cvOpen, setCvOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown si on clique en dehors
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCvOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-900/80 transition-all duration-300">
      {/* 3 columns: the nav stays centered and can never overlap the sides. */}
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 md:px-12">

        {/* Logo + langue - Left */}
        <div className="col-start-1 justify-self-start flex items-center gap-3">
          <Link
            href={`/${lang}`}
            aria-label={labels.home}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-md transition-transform hover:scale-105"
          >
            <span className="text-sm font-bold text-white leading-none">MS</span>
          </Link>
          <LanguageSwitcher lang={lang} label={labels.language} />
        </div>

        {/* Navigation - Middle */}
        <nav className="col-start-2 hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8 whitespace-nowrap text-sm font-medium">
            {sections.map((section) => (
              <li key={section}>
                <Link
                  href={`/${lang}#${section}`}
                  className="relative text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400
                             after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {nav[section]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right - Bouton CV */}
        <div className="col-start-3 justify-self-end flex items-center">
          <div className="hidden lg:flex items-center" ref={dropdownRef}>
            <div className="relative">
              <button
                id="cv-btn"
                onClick={() => setCvOpen((o) => !o)}
                aria-expanded={cvOpen}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm font-semibold shadow-md hover:from-amber-500 hover:to-orange-600 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {/* Icône document */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                {labels.cv}
                {/* Chevron */}
                <svg
                  xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  className={`transition-transform duration-200 ${cvOpen ? "rotate-180" : "rotate-0"}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Dropdown */}
              <div
                className={`absolute right-0 mt-3 flex flex-col items-center gap-3 p-3 bg-zinc-900/95 backdrop-blur-sm border border-zinc-700/60 rounded-2xl shadow-xl transition-all duration-200 origin-top ${cvOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
                  }`}
              >
                {/* Bouton Voir */}
                <a
                  href={labels.cvFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={labels.cvViewTitle}
                  className="group flex flex-col items-center gap-1"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-300 group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:text-white transition-all duration-200 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors">{labels.cvView}</span>
                </a>

                {/* Bouton Télécharger */}
                <a
                  href={labels.cvFile}
                  download
                  title={labels.cvDownloadTitle}
                  className="group flex flex-col items-center gap-1"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-300 group-hover:bg-amber-500 group-hover:border-amber-400 group-hover:text-white transition-all duration-200 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors">{labels.cvDownload}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={labels.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-700 lg:hidden text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-zinc-200/50 bg-white px-6 pb-6 md:px-12">
          <ul className="flex flex-col text-base font-medium">
            {sections.map((section) => (
              <li key={section} className="border-b border-zinc-100">
                <Link
                  href={`/${lang}#${section}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-zinc-700 transition-colors hover:text-indigo-600"
                >
                  {nav[section]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href={labels.cvFile}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-zinc-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
              {labels.cvViewTitle}
            </a>
            <a
              href={labels.cvFile}
              download
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:from-amber-500 hover:to-orange-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              {labels.cvDownloadTitle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
