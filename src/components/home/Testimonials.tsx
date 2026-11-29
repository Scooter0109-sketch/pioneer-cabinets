"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { testimonials } from "@/content/testimonials";
import { PlaceholderBadge } from "@/components/ui/Placeholder";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 sm:py-32 lg:py-40" aria-roledescription="carousel" aria-label="Customer testimonials">
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-brand/60" aria-hidden />
            Client Stories
            <span className="h-px w-8 bg-brand/60" aria-hidden />
          </p>
          <svg width="44" height="34" viewBox="0 0 44 34" className="mx-auto mt-12 text-brand/50" aria-hidden>
            <path fill="currentColor" d="M0 34V20.4C0 9.6 5.6 2.8 16.8 0l2 4.2C12.6 6.4 9.6 10.4 9.4 16H18v18H0zm26 0V20.4C26 9.6 31.6 2.8 42.8 0l2 4.2C38.6 6.4 35.6 10.4 35.4 16H44v18H26z" />
          </svg>
          <div className="relative mt-10 min-h-[260px] sm:min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                <blockquote className="font-serif text-[1.7rem] leading-snug text-charcoal sm:text-[2.2rem]">“{t.quote}”</blockquote>
                <figcaption className="mt-10 flex flex-col items-center gap-3">
                  <span className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-charcoal">{t.name}</span>
                  <span className="text-sm text-stone">{t.detail}</span>
                  {t.placeholder && <PlaceholderBadge>Placeholder review — replace with an authentic customer review</PlaceholderBadge>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-12 flex items-center justify-center gap-6">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-charcoal">
              <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden><path d="M18 5H2M6 1L2 5l4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
            <span className="w-16 text-center text-[0.72rem] tracking-[0.2em] text-stone">
              0{i + 1} / 0{testimonials.length}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-charcoal">
              <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden><path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
