import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { KitchenScene } from "@/components/art/CabinetArt";

export function FinalCta({
  title = (
    <>
      Let&rsquo;s design the kitchen <em className="italic text-sand">you&rsquo;ve been imagining.</em>
    </>
  ),
}: {
  title?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-walnut py-28 text-ivory sm:py-36">
      <KitchenScene
        variant="slab"
        palette={{ wall: "#5B4330", door: "#4A372A", counter: "#6E5644", accent: "#8A6A43", island: "#3F2F24" }}
        className="absolute inset-0 -z-10 h-full w-full opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal/85" aria-hidden />
      <div className="container-x text-center">
        <Reveal>
          <p className="eyebrow flex items-center justify-center gap-4 text-sand">
            <span className="h-px w-8 bg-sand/60" aria-hidden />
            Free Quote · Design Consultation
            <span className="h-px w-8 bg-sand/60" aria-hidden />
          </p>
          <h2 className="mx-auto mt-8 max-w-4xl text-headline text-balance text-ivory">{title}</h2>
          <p className="mx-auto mt-7 max-w-xl text-[1.05rem] leading-relaxed text-ivory/70">
            Request a free, no-obligation quote or book a design consultation. We&rsquo;ll respond personally to talk through your project.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/quote" variant="light" arrow>
              Request a Free Quote
            </ButtonLink>
            <ButtonLink href="/quote?type=consultation" variant="outline-light">
              Schedule a Consultation
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
