import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="border-b border-line pb-16 pt-36 sm:pb-20 sm:pt-44 lg:pb-24">
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-stone">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? (
                  <>
                    <Link href={c.path} className="link-underline pb-0.5 hover:text-charcoal">{c.name}</Link>
                    <span aria-hidden className="text-stone/50">/</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-charcoal">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-brand/60" aria-hidden />
              {eyebrow}
            </p>
            <h1 className="text-display text-balance">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.15} className="lg:col-span-4">
              <p className="text-[1.05rem] leading-relaxed text-stone">{intro}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </section>
  );
}
