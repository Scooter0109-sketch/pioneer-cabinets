"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        overHero ? "border-b border-transparent bg-transparent py-6" : "border-b border-line bg-ivory/90 py-3.5 backdrop-blur-xl",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="container-x flex items-center justify-between gap-6">
        <Logo light={overHero} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "link-underline pb-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors",
                      overHero ? "text-ivory/85 hover:text-ivory" : "text-ink/75 hover:text-charcoal",
                      active && (overHero ? "text-ivory" : "text-charcoal [background-size:100%_1px]"),
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/quote" size="sm" variant={overHero ? "light" : "solid"}>
              Get a Free Quote
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn("relative flex h-11 w-11 items-center justify-center lg:hidden", overHero ? "text-ivory" : "text-charcoal")}
          >
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-500", open ? "rotate-45" : "-translate-y-1")} />
            <span className={cn("absolute h-px w-6 bg-current transition-transform duration-500", open ? "-rotate-45" : "translate-y-1")} />
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[64px] z-40 overflow-y-auto border-t border-line bg-ivory lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-8">
              <ul className="divide-y divide-line border-y border-line">
                {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link href={item.href} className="flex items-baseline justify-between py-5 font-serif text-[2rem] text-charcoal">
                      {item.label}
                      <span className="font-sans text-[0.65rem] tracking-[0.2em] text-stone">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-3 pt-10">
                <ButtonLink href="/quote" className="w-full" arrow>
                  Get a Free Quote
                </ButtonLink>
                <ButtonLink href="/visualizer" variant="outline" className="w-full">
                  Envision Your Kitchen
                </ButtonLink>
                {site.phone && (
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="block pt-4 text-center text-sm text-stone">
                    Call {site.phone}
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
