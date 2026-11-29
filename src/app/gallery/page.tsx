import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kitchen Cabinet Project Gallery",
  description:
    "Browse kitchen cabinetry projects and before-and-after transformations by Pioneer Cabinets in Elyria, Lorain County and Northeast Ohio. Filter by shaker, modern, traditional, natural wood and contemporary styles.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Gallery"
        title={<>Transformations, <em className="italic text-oak-deep">room by room.</em></>}
        intro="Filter by style or view before-and-after transformations. Select any project to see it up close."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <section className="container-x py-16 sm:py-20">
        <GalleryGrid />
      </section>
      <FinalCta />
    </>
  );
}
