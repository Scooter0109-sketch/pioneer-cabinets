import Link from "next/link";
import { projects } from "@/content/gallery";
import { ProjectCard } from "@/components/gallery/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryPreview() {
  const [a, b, c] = projects;
  return (
    <section className="bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Project Gallery"
            title={<>Real kitchens, <em className="italic text-brand-deep">built on craftsmanship.</em></>}
            intro="Painted white shaker, two-tone islands and warm natural wood — a look at kitchens our team has designed and installed."
          />
          <ButtonLink href="/gallery" variant="ghost" arrow className="self-start lg:self-auto">
            View the full gallery
          </ButtonLink>
        </div>
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-20">
          {[a, b, c].map((p, i) => (
            <Reveal as="li" key={p.slug} delay={0.08 * i}>
              <Link href="/gallery" aria-label={`View ${p.title} in the gallery`}>
                <ProjectCard project={p} aspect="square" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
