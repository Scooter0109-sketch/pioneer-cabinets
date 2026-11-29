"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { media } from "@/content/media";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal">
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y }}
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <MediaFrame
          src={media.hero}
          alt="A warm, light-filled kitchen with painted shaker cabinetry and a natural oak island"
          variant="shaker"
          palette={{ wall: "#E9E2D5", door: "#F1ECE3", counter: "#E7E3DB", accent: "#B08A5B", island: "#9B7A52" }}
          priority
          label={false}
          className="h-full w-full"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/20" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/70 via-charcoal/10 to-transparent" aria-hidden />

      {!media.hero && (
        <span className="absolute right-5 top-28 bg-ivory/80 px-2 py-1 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-stone backdrop-blur sm:right-8 lg:right-14">
          Hero photography placeholder
        </span>
      )}

      <div className="container-x relative pb-16 pt-40 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <motion.p
            className="eyebrow mb-7 flex items-center gap-4 text-sand"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
          >
            <span className="h-px w-10 bg-sand/70" aria-hidden />
            Kitchen Cabinetry · Elyria, Ohio
          </motion.p>
          <motion.h1
            className="text-display text-balance text-ivory"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.45, ease }}
          >
            Exceptional Kitchens.{" "}
            <em className="font-serif italic text-sand">Designed Around You.</em>
          </motion.h1>
          <motion.p
            className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-ivory/80 sm:text-[1.15rem]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease }}
          >
            Transform the heart of your home with beautiful cabinetry, timeless design, and personalized service.
          </motion.p>
          <motion.div
            className="mt-11 flex flex-col gap-3 sm:flex-row sm:gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease }}
          >
            <ButtonLink href="/visualizer" variant="light" arrow>
              Design Your Dream Kitchen
            </ButtonLink>
            <ButtonLink href="/collections" variant="outline-light">
              Explore Our Cabinets
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 hidden items-end justify-between border-t border-line-light pt-6 text-ivory/70 md:flex"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.3 }}
        >
          <ul className="flex gap-12 text-[0.7rem] uppercase tracking-[0.2em]">
            <li>Shaker</li>
            <li>Modern</li>
            <li>Traditional</li>
            <li>Natural Wood</li>
            <li>Contemporary</li>
          </ul>
          <a href="#collections" className="group flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] hover:text-ivory">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/25">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[indeterminate_2.4s_ease-in-out_infinite] bg-ivory [transform-origin:top]" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
