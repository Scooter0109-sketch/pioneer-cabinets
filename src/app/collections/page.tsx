import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/content/collections";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "Kitchen Cabinet Collections — Shaker, Modern & More",
  description:
    "Browse Pioneer Cabinets & Flooring's kitchen cabinet collections: shaker, modern, traditional, natural wood and contemporary styles in curated finishes. Serving Elyria, Lorain County and Northeast Ohio.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cabinet Collections"
        title={<>Find the style that <em className="italic text-brand-deep">feels like home.</em></>}
        intro="Five collections, each offered in a curated palette of painted, stained and natural wood finishes. Exact door profiles, species and colors are finalized together during your consultation."
        crumbs={[{ name: "Collections", path: "/collections" }]}
      />
      <div className="container-x py-20 sm:py-28">
        <div className="space-y-24 sm:space-y-36">
          {collections.map((c, i) => (
            <article key={c.slug} id={c.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-20">
              <Reveal className={cn("lg:col-span-7", i % 2 && "lg:order-2")}>
                <Link href={`/collections/${c.slug}`} className="group block overflow-hidden" aria-label={`Explore ${c.name} cabinets`}>
                  <div className="aspect-[4/3] transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <MediaFrame
                      src={media.collections[c.slug]}
                      position={media.collectionPosition[c.slug]}
                      alt={`${c.name} style kitchen cabinets`}
                      variant={c.art}
                      palette={{ wall: c.tone.bg, door: c.tone.door, counter: "#ECE8E1", accent: c.tone.accent, island: c.tone.door }}
                      sizes="(min-width:1024px) 58vw, 100vw"
                      className="h-full w-full"
                    />
                  </div>
                </Link>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <p className="text-[0.7rem] tracking-[0.2em] text-brand-deep">{c.index} — Collection</p>
                <h2 className="mt-4 text-headline">{c.name}</h2>
                <p className="mt-3 font-serif text-[1.5rem] italic text-stone">{c.tagline}</p>
                <p className="mt-6 text-[1rem] leading-relaxed text-stone">{c.intro}</p>
                <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
                  {c.characteristics.slice(0, 3).map((ch) => (
                    <div key={ch.label} className="flex justify-between gap-6 py-3.5">
                      <dt className="text-stone">{ch.label}</dt>
                      <dd className="text-right text-charcoal">{ch.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex items-center gap-2" aria-label="Representative finishes">
                  {c.finishes.map((f) => (
                    <span key={f.name} title={f.name} className="h-8 w-8 rounded-full border border-line" style={{ background: f.hex }} />
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <ButtonLink href={`/collections/${c.slug}`} arrow>Explore {c.name}</ButtonLink>
                  <ButtonLink href={`/visualizer?style=${c.slug}`} variant="ghost" arrow>Visualize it</ButtonLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
      <FinalCta />
    </>
  );
}
