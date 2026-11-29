import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { media } from "@/content/media";

export const pillars = [
  { title: "Quality you can feel", body: "Cabinetry chosen for how it looks on day one and how it holds up to years of daily family life." },
  { title: "Personalized service", body: "You work with people who listen — and design around your home, your habits and your budget." },
  { title: "Beautiful, considered design", body: "Proportion, finish and detail planned with the care of an interior design studio." },
  { title: "Competitive pricing", body: "Transparent quotes and options at a range of price points, so beautiful doesn't have to mean out of reach." },
  { title: "Local expertise", body: "Based in Elyria and serving Lorain County and Northeast Ohio — with cabinetry and flooring coordinated by one team." },
];

export function WhyPioneer() {
  return (
    <section className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-brand/60" aria-hidden />
              Why Pioneer Cabinets & Flooring
            </p>
            <h2 className="text-headline text-balance">
              Crafted for the way <em className="italic text-brand-deep">you</em> live.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mt-12">
            <MediaFrame
              src={media.about}
              alt={media.aboutAlt}
              variant="wood"
              palette={{ wall: "#EAE2D4", door: "#C49B68", counter: "#3F3D3A", accent: "#2B2925", island: "#2F3B33" }}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        </div>
        <ul className="lg:col-span-7 lg:pt-28">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={0.06 * i} className="grid gap-3 border-t border-line py-9 sm:grid-cols-[3rem_1fr_1.3fr] sm:gap-8 last:border-b">
              <span className="text-[0.7rem] tracking-[0.2em] text-brand-deep">0{i + 1}</span>
              <h3 className="font-serif text-[1.7rem] leading-tight text-charcoal">{p.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-stone">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
