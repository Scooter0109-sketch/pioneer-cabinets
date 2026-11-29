"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { collections } from "@/content/collections";
import { media } from "@/content/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { DoorSwatch } from "@/components/art/CabinetArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function CollectionsShowcase() {
  const [active, setActive] = useState(0);
  const c = collections[active];

  return (
    <section id="collections" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Cabinet Collections"
            title={<>Five design languages. <em className="italic text-brand-deep">One standard of care.</em></>}
            intro="From timeless shaker to sleek modern slab, every collection is offered in a curated range of painted, stained and natural wood finishes."
          />
          <ButtonLink href="/collections" variant="ghost" arrow className="self-start lg:self-auto">
            View all collections
          </ButtonLink>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Index list */}
          <ol className="lg:col-span-5" aria-label="Cabinet collections">
            {collections.map((item, i) => (
              <li key={item.slug} className="border-t border-line last:border-b">
                <Link
                  href={`/collections/${item.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-6 py-6 sm:py-7"
                >
                  <span className={cn("w-8 text-[0.7rem] tracking-[0.2em] transition-colors duration-500", active === i ? "text-brand-deep" : "text-stone/60")}>
                    {item.index}
                  </span>
                  <span className="flex-1">
                    <span
                      className={cn(
                        "block font-serif text-[2rem] leading-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[2.6rem]",
                        active === i ? "translate-x-2 text-charcoal" : "text-charcoal/45 group-hover:text-charcoal/80",
                      )}
                    >
                      {item.name}
                    </span>
                    <span className={cn("mt-2 block text-sm text-stone transition-opacity duration-500 lg:hidden")}>{item.tagline}</span>
                  </span>
                  <DoorSwatch variant={item.art} color={item.tone.door} accent={item.tone.accent} className="h-14 w-10 shrink-0 lg:hidden" />
                  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className={cn("hidden transition-all duration-500 lg:block", active === i ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0")}>
                    <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </Link>
              </li>
            ))}
          </ol>

          {/* Preview */}
          <div className="relative hidden lg:col-span-7 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[5/4] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={c.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <MediaFrame
                      src={media.collections[c.slug]}
                      position={media.collectionPosition[c.slug]}
                      alt={`${c.name} kitchen cabinets`}
                      variant={c.art}
                      palette={{ wall: c.tone.bg, door: c.tone.door, counter: "#ECE8E1", accent: c.tone.accent, island: c.tone.door }}
                      sizes="(min-width:1024px) 58vw, 100vw"
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-8 flex items-start justify-between gap-10">
                <div>
                  <p className="font-serif text-[1.65rem] italic text-charcoal">{c.tagline}</p>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-stone">{c.intro}</p>
                </div>
                <ul className="flex shrink-0 gap-2 pt-2" aria-label={`${c.name} representative finishes`}>
                  {c.finishes.map((f) => (
                    <li key={f.name} title={f.name} className="h-7 w-7 rounded-full border border-line shadow-inner" style={{ background: f.hex }}>
                      <span className="sr-only">{f.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
