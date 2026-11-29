import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CollectionsShowcase } from "@/components/home/CollectionsShowcase";
import { VisualizerTeaser } from "@/components/home/VisualizerTeaser";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Process } from "@/components/home/Process";
import { WhyPioneer } from "@/components/home/WhyPioneer";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCta } from "@/components/home/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Kitchen Cabinets in Elyria, Ohio | Pioneer Cabinets & Flooring",
    description:
      "Premium kitchen cabinets and personalized design in Elyria, Lorain County and Northeast Ohio. Explore shaker, modern and natural wood cabinetry, visualize your kitchen with AI, and request a free quote.",
    path: "/",
  }),
  title: { absolute: "Kitchen Cabinets in Elyria, Ohio | Pioneer Cabinets & Flooring" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionsShowcase />
      <VisualizerTeaser />
      <GalleryPreview />
      <Process />
      <WhyPioneer />
      <Testimonials />
      <FinalCta />
    </>
  );
}
