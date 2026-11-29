"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { projects, projectStyles, type Project } from "@/content/gallery";
import { ProjectCard } from "./ProjectCard";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { KitchenScene } from "@/components/art/CabinetArt";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

const DATED_PALETTE = { wall: "#D9CDB4", door: "#B98A52", counter: "#B7A68C", accent: "#7A5A3A", island: "#B98A52" };

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof projectStyles)[number]>("All");
  const [beforeAfterOnly, setBeforeAfterOnly] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);

  const list = useMemo(
    () => projects.filter((p) => (filter === "All" || p.style === filter) && (!beforeAfterOnly || p.hasBeforeAfter)),
    [filter, beforeAfterOnly],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by style" className="-mx-1 flex flex-wrap gap-1">
          {projectStyles.map((s) => (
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
        <label className="flex cursor-pointer items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-stone">
          <input type="checkbox" checked={beforeAfterOnly} onChange={(e) => setBeforeAfterOnly(e.target.checked)} className="h-4 w-4 accent-[#1f1d1a]" />
          Before &amp; after only
        </label>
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
              <ProjectCard project={p} onOpen={() => setOpen(p)} />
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
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm sm:p-8"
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
              <div className="relative aspect-[4/3] bg-cream lg:aspect-auto lg:min-h-[560px]">
                {open.hasBeforeAfter ? (
                  <BeforeAfterSlider
                    className="!absolute inset-0"
                    before={
                      open.beforeImage ? (
                        <Image src={open.beforeImage} alt={`${open.title} before`} fill className="object-cover" sizes="70vw" />
                      ) : (
                        <KitchenScene variant="raised" palette={DATED_PALETTE} className="h-full w-full" />
                      )
                    }
                    after={
                      open.image ? (
                        <Image src={open.image} alt={`${open.title} after`} fill className="object-cover" sizes="70vw" />
                      ) : (
                        <KitchenScene variant={open.art} palette={open.palette} className="h-full w-full" />
                      )
                    }
                  />
                ) : (
                  <div className="absolute inset-0">
                    <MediaFrame src={open.image} alt={open.title} variant={open.art} palette={open.palette} className="h-full w-full" label={false} />
                  </div>
                )}
              </div>
              <div className="flex flex-col p-8 sm:p-10">
                <p className="eyebrow">{open.style}</p>
                <h2 className="mt-3 font-serif text-[2.2rem] leading-tight">{open.title}</h2>
                <p className="mt-2 text-sm text-stone">{open.location ?? "Location placeholder"}</p>
                <p className="mt-6 leading-relaxed text-stone">{open.summary}</p>
                {open.placeholder && (
                  <div className="mt-6">
                    <PlaceholderBadge>Sample — replace with a real completed project</PlaceholderBadge>
                  </div>
                )}
                <div className="mt-auto space-y-3 pt-10">
                  <ButtonLink href={`/quote?style=${open.style.toLowerCase().replace(/\s+/g, "-")}`} className="w-full" arrow>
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
