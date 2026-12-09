"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectGalleryProps = {
  images: string[];
  title: string;
  labels: { screenshot: string; open: string; close: string; previous: string; next: string };
};

function wrap(index: number, delta: number, count: number) {
  return (index + delta + count) % count;
}

export default function ProjectGallery({ images, title, labels }: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;
  const count = images.length;
  const altFor = (index: number) => `${title} — ${labels.screenshot} ${index + 1}`;

  function step(delta: number) {
    setOpenIndex((index) => (index === null ? index : wrap(index, delta, count)));
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenIndex(null);
      else if (event.key === "ArrowRight") setOpenIndex((index) => (index === null ? index : wrap(index, 1, count)));
      else if (event.key === "ArrowLeft") setOpenIndex((index) => (index === null ? index : wrap(index, -1, count)));
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, count]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`${labels.open} : ${altFor(index)}`}
            className="group relative aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md transition hover:shadow-xl hover:border-brand-300"
          >
            <Image
              src={src}
              alt={altFor(index)}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={altFor(openIndex)}
          onClick={() => setOpenIndex(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4 md:p-12"
        >
          <div className="relative h-full w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Image src={images[openIndex]} alt={altFor(openIndex)} fill sizes="100vw" className="object-contain" />
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => setOpenIndex(null)}
            aria-label={labels.close}
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/80 text-slate-200 hover:bg-slate-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(-1);
                }}
                aria-label={labels.previous}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/80 text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(1);
                }}
                aria-label={labels.next}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/80 text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
              </button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-slate-800/80 px-3 py-1 text-sm font-medium text-slate-200">
                {openIndex + 1} / {count}
              </span>
            </>
          )}
        </div>
      )}
    </>
  );
}
