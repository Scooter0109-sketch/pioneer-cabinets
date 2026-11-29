import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kitchen Cabinet Project Gallery",
  description:
    "Browse real kitchen cabinetry projects by Pioneer Cabinets & Flooring in Elyria, Lorain County and Northeast Ohio — painted white shaker, two-tone and natural wood kitchens, plus installations in progress.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Gallery"
        title={<>Real kitchens, <em className="italic text-brand-deep">real craftsmanship.</em></>}
        intro="A look at finished kitchens and installations in progress. Filter by style and select any project to see every photo."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <section className="container-x py-16 sm:py-20">
        <GalleryGrid />
      </section>
      <FinalCta />
    </>
  );
}
