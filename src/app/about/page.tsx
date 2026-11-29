import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { Process } from "@/components/home/Process";
import { pillars } from "@/components/home/WhyPioneer";
import { Testimonials } from "@/components/home/Testimonials";
import { Team } from "@/components/about/Team";
import { FinalCta } from "@/components/home/FinalCta";
import { media } from "@/content/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Pioneer Cabinets & Flooring — Kitchen Cabinetry in Elyria, Ohio",
  description:
    "Pioneer Cabinets & Flooring is an Elyria, Ohio kitchen cabinetry and flooring business focused on craftsmanship, quality, affordability and personalized service for Lorain County and Northeast Ohio homeowners.",
  path: "/about",
});

const values = [
  { k: "Craftsmanship", v: "We care about the details most people never notice — door alignment, clean reveals, finishes that wear beautifully." },
  { k: "Quality", v: "Cabinetry is one of the hardest-working parts of a home. We recommend products we believe will stand up to real life." },
  { k: "Affordability", v: "Great design shouldn't require an unlimited budget. We'll show you options and be straightforward about trade-offs." },
  { k: "Personal service", v: "You'll work with real people who return calls, answer questions and stay with you from first sketch to final door." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Built on craftsmanship, <em className="italic text-brand-deep">close to home.</em></>}
        intro="Pioneer Cabinets & Flooring helps Northeast Ohio homeowners create kitchens that are beautiful, practical and personal — with the attentive service of a local business."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="container-x grid gap-16 py-20 sm:py-28 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <MediaFrame
            src={media.aboutStory}
            alt={media.aboutStoryAlt}
            variant="shaker"
            palette={{ wall: "#ECE4D6", door: "#2E3A4E", counter: "#EDE9E2", accent: "#B08A5B", island: "#C49B68", upper: "#F1ECE2" }}
            className="aspect-[4/5] w-full"
          />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:pt-16">
          <p className="eyebrow">Our story</p>
          <h2 className="mt-5 text-headline">The heart of the home deserves a thoughtful partner.</h2>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-stone">
            <p>
              A kitchen is where mornings start, homework gets done and every gathering seems to end up. Choosing cabinetry for it should feel exciting
              — not overwhelming. That&rsquo;s why we take the time to understand how you live before recommending a single door style.
            </p>
            <p>
              Based in Elyria, we work with homeowners across Lorain County and Northeast Ohio, pairing well-made cabinetry and flooring with design guidance that
              fits your home, your taste and your budget.
            </p>
          </div>
          <div className="mt-8 border-l-2 border-brand/50 bg-cream/60 p-5 text-sm leading-relaxed text-stone">
            <PlaceholderBadge>Founder story</PlaceholderBadge>
            <p className="mt-3">
              Add the real Pioneer Cabinets & Flooring story here: who founded the business and when, years of experience, suppliers or product lines
              carried, and any verified certifications or warranties.
            </p>
          </div>
        </Reveal>
      </section>

      <Team />

      <section className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="container-x">
          <p className="eyebrow text-sand">What we stand for</p>
          <ul className="mt-12 grid gap-px bg-line-light sm:grid-cols-2 lg:grid-cols-4">
            {values.map((x, i) => (
              <Reveal as="li" key={x.k} delay={0.06 * i} className="bg-charcoal p-8 sm:p-10">
                <span className="text-[0.7rem] tracking-[0.2em] text-sand">0{i + 1}</span>
                <h3 className="mt-8 font-serif text-[2rem] text-ivory">{x.k}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/60">{x.v}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Why homeowners choose us</p>
            <h2 className="mt-5 text-headline">Five reasons, one promise.</h2>
          </div>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {pillars.map((p) => (
              <li key={p.title} className="border-t border-line pt-6">
                <h3 className="font-serif text-[1.6rem]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Testimonials />
      <FinalCta />
    </>
  );
}
