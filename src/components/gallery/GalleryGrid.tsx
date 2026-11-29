"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { projects, projectCategories, type Project } from "@/content/gallery";
import { ProjectCard } from "./ProjectCard";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const [beforeAfterOnly, setBeforeAfterOnly] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const [photo, setPhoto] = useState(0);
  const anyBeforeAfter = projects.some((p) => p.beforeImage);

  const list = useMemo(
    () => projects.filter((p) => (filter === "All" || p.category === filter) && (!beforeAfterOnly || p.beforeImage)),
    [filter, beforeAfterOnly],
  );

  const openProject = (p: Project) => {
    setPhoto(0);
    setOpen(p);
  };

  const step = useCallback(
    (d: number) => {
      if (!open) return;
      setPhoto((i) => (i + d + open.images.length) % open.images.length);
    },
    [open],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-1">
          {projectCategories.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
              className={cn(
                "px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300",
                filter === s ? "bg-charcoal text-ivory" : "text-stone hover:text-charcoal",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {anyBeforeAfter && (
          <label className="flex cursor-pointer items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-stone">
            <input type="checkbox" checked={beforeAfterOnly} onChange={(e) => setBeforeAfterOnly(e.target.checked)} className="h-4 w-4 accent-[#1f1d1a]" />
            Before &amp; after only
          </label>
        )}
      </div>

      <p className="mt-6 text-sm text-stone" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "project" : "projects"}
      </p>

      <motion.ul layout className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-12 break-inside-avoid"
            >
              <ProjectCard project={p} onOpen={() => openProject(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="py-20 text-center text-stone">No projects match this filter yet.</p>}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-3 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="relative grid max-h-full w-full max-w-6xl overflow-auto bg-ivory lg:grid-cols-[1fr_340px]"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col bg-charcoal">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[560px] lg:flex-1">
                  {open.beforeImage && photo === 0 ? (
                    <BeforeAfterSlider
                      className="!absolute inset-0"
                      before={<Image src={open.beforeImage} alt={`${open.title} before`} fill className="object-contain" sizes="70vw" />}
                      after={<Image src={open.images[0]} alt={open.imageAlts[0] ?? open.title} fill className="object-contain" sizes="70vw" />}
                    />
                  ) : (
                    <Image
                      key={open.images[photo]}
                      src={open.images[photo]}
                      alt={open.imageAlts[photo] ?? open.title}
                      fill
                      sizes="(min-width:1024px) 70vw, 100vw"
                      className="animate-fade-in object-contain"
                    />
                  )}
                  {open.images.length > 1 && (
                    <>
                      <ArrowButton side="left" onClick={() => step(-1)} />
                      <ArrowButton side="right" onClick={() => step(1)} />
                      <span className="absolute bottom-3 left-3 bg-charcoal/70 px-2 py-1 text-[0.62rem] tracking-[0.14em] text-ivory">
                        {photo + 1} / {open.images.length}
                      </span>
                    </>
                  )}
                </div>
                {open.images.length > 1 && (
                  <ul className="flex gap-2 overflow-x-auto p-3">
                    {open.images.map((src, i) => (
                      <li key={src} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setPhoto(i)}
                          aria-label={`Show photo ${i + 1}`}
                          aria-pressed={photo === i}
                          className={cn("relative block h-14 w-20 overflow-hidden ring-1 transition-opacity", photo === i ? "ring-sand" : "opacity-60 ring-transparent hover:opacity-100")}
                        >
                          <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex flex-col p-8 sm:p-10">
                <p className="eyebrow">{open.category}</p>
                <h2 className="mt-3 font-serif text-[2.1rem] leading-tight">{open.title}</h2>
                <p className="mt-2 text-sm text-stone">
                  {open.status}
                  {open.location ? ` · ${open.location}` : ""}
                </p>
                <p className="mt-6 leading-relaxed text-stone">{open.summary}</p>
                <div className="mt-auto space-y-3 pt-10">
                  <ButtonLink href={`/quote?style=${open.styleSlug}`} className="w-full" arrow>
                    Request a similar quote
                  </ButtonLink>
                  <button type="button" onClick={() => setOpen(null)} className="w-full py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal">
                    Close
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ArrowButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={cn(
        "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/85 text-charcoal shadow transition-colors hover:bg-ivory",
        side === "left" ? "left-3" : "right-3",
      )}
    >
      <svg width="16" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className={side === "left" ? "rotate-180" : ""}>
        <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </button>
  );
}
