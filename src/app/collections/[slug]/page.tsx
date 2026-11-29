import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, getCollection } from "@/content/collections";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DoorSwatch } from "@/components/art/CabinetArt";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.seoDescription, path: `/collections/${c.slug}` });
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  const others = collections.filter((o) => o.slug !== c.slug);
  const palette = { wall: c.tone.bg, door: c.tone.door, counter: "#ECE8E1", accent: c.tone.accent, island: c.tone.door };

  return (
    <>
      <PageHero
        eyebrow={`${c.index} — ${c.name} Collection`}
        title={<>{c.name} <em className="italic text-brand-deep">cabinets</em></>}
        intro={c.intro}
        crumbs={[
          { name: "Collections", path: "/collections" },
          { name: c.name, path: `/collections/${c.slug}` },
        ]}
      />

      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <MediaFrame
            src={media.collections[c.slug]}
                      position={media.collectionPosition[c.slug]}
            alt={`${c.name} kitchen cabinets in a bright kitchen`}
            variant={c.art}
            palette={palette}
            priority
            className="aspect-[16/9] w-full"
          />
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <p className="font-serif text-[2rem] italic leading-snug text-charcoal">{c.tagline}</p>
            {c.description.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-[1.05rem] leading-relaxed text-stone">{p}</p>
            ))}
            <h2 className="mt-14 font-serif text-title">Ideal for</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.idealFor.map((x) => (
                <li key={x} className="border border-line px-4 py-2 text-sm text-ink">{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="bg-cream p-8 sm:p-10">
              <h2 className="eyebrow">Style details</h2>
              <dl className="mt-6 divide-y divide-line text-[0.95rem]">
                {c.characteristics.map((ch) => (
                  <div key={ch.label} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
                    <dt className="text-stone">{ch.label}</dt>
                    <dd className="text-charcoal">{ch.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex justify-center bg-ivory py-8">
                <DoorSwatch variant={c.art} color={c.tone.door} accent={c.tone.accent} className="h-48 w-32 drop-shadow-sm" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Finishes & colors</p>
              <h2 className="mt-4 text-headline">A curated palette</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-stone">
              Representative finishes shown on screen. Colors vary by display and material; final selections and availability are confirmed with
              physical samples during your consultation.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {c.finishes.map((f, i) => (
              <Reveal as="li" key={f.name} delay={0.05 * i} className="group">
                <div className="flex aspect-[3/4] items-center justify-center bg-ivory p-6 transition-colors duration-700 group-hover:bg-linen">
                  <DoorSwatch variant={c.art} color={f.hex} accent={c.tone.accent} className="h-full w-auto drop-shadow-sm transition-transform duration-700 group-hover:-translate-y-1" />
                </div>
                <p className="mt-4 font-serif text-xl text-charcoal">{f.name}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-stone">{f.kind === "wood" ? "Natural wood" : f.kind === "stain" ? "Stain" : "Paint"}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-4">
            <ButtonLink href={`/visualizer?style=${c.slug}`} arrow>See {c.name} in your kitchen</ButtonLink>
            <ButtonLink href={`/quote?style=${c.slug}`} variant="outline">Request a quote</ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-x py-20 sm:py-28">
        <h2 className="eyebrow">Explore other collections</h2>
        <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <li key={o.slug} className="bg-ivory">
              <Link href={`/collections/${o.slug}`} className="group flex items-center justify-between gap-4 p-6 transition-colors duration-500 hover:bg-cream">
                <span>
                  <span className="block text-[0.68rem] tracking-[0.2em] text-stone">{o.index}</span>
                  <span className="mt-1 block font-serif text-[1.7rem] text-charcoal">{o.name}</span>
                </span>
                <DoorSwatch variant={o.art} color={o.tone.door} accent={o.tone.accent} className="h-16 w-11 transition-transform duration-700 group-hover:-translate-y-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
