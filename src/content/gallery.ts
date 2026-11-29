import type { DoorArtVariant } from "@/components/art/CabinetArt";

/**
 * ⚠️ PLACEHOLDER PROJECTS
 * These entries exist only to demonstrate the gallery layout. Replace
 * them with real completed Pioneer Cabinets projects and photography:
 *   1. Add images to /public/images/projects/<slug>/ (e.g. after.jpg, before.jpg)
 *   2. Set `image` / `beforeImage` to those paths and `placeholder: false`
 */
export type Project = {
  slug: string;
  title: string;
  style: "Shaker" | "Modern" | "Traditional" | "Natural Wood" | "Contemporary";
  location: string | null;
  summary: string;
  art: DoorArtVariant;
  palette: { wall: string; door: string; counter: string; accent: string };
  image?: string;
  beforeImage?: string;
  hasBeforeAfter: boolean;
  aspect: "tall" | "wide" | "square";
  placeholder: boolean;
};

export const projects: Project[] = [
  { slug: "project-01", title: "Placeholder Project 01", style: "Shaker", location: null, summary: "Example layout: painted white shaker perimeter with an oak island.", art: "shaker", palette: { wall: "#EFE9DF", door: "#F3EFE7", counter: "#E4E0D8", accent: "#C49B68" }, hasBeforeAfter: true, aspect: "tall", placeholder: true },
  { slug: "project-02", title: "Placeholder Project 02", style: "Modern", location: null, summary: "Example layout: matte charcoal slab doors with integrated pulls.", art: "slab", palette: { wall: "#E4DFD7", door: "#38362F", counter: "#D9D4CC", accent: "#B9925F" }, hasBeforeAfter: false, aspect: "wide", placeholder: true },
  { slug: "project-03", title: "Placeholder Project 03", style: "Natural Wood", location: null, summary: "Example layout: rift white oak cabinetry with soapstone counters.", art: "wood", palette: { wall: "#F0E9DD", door: "#C49B68", counter: "#4A4845", accent: "#2B2925" }, hasBeforeAfter: true, aspect: "square", placeholder: true },
  { slug: "project-04", title: "Placeholder Project 04", style: "Traditional", location: null, summary: "Example layout: cherry raised-panel cabinetry with granite.", art: "raised", palette: { wall: "#EDE3D2", door: "#8A4E33", counter: "#CFC6B6", accent: "#C8975A" }, hasBeforeAfter: false, aspect: "square", placeholder: true },
  { slug: "project-05", title: "Placeholder Project 05", style: "Contemporary", location: null, summary: "Example layout: forest green fluted island, light oak uppers.", art: "fluted", palette: { wall: "#E8E2D6", door: "#3C4A3E", counter: "#EEEAE3", accent: "#D2B285" }, hasBeforeAfter: true, aspect: "tall", placeholder: true },
  { slug: "project-06", title: "Placeholder Project 06", style: "Shaker", location: null, summary: "Example layout: sage shaker with brass hardware and zellige tile.", art: "shaker", palette: { wall: "#EEE8DC", door: "#9CA38D", counter: "#F0EDE6", accent: "#B08A5B" }, hasBeforeAfter: false, aspect: "wide", placeholder: true },
  { slug: "project-07", title: "Placeholder Project 07", style: "Modern", location: null, summary: "Example layout: greige slab cabinetry with a waterfall island.", art: "slab", palette: { wall: "#EAE6DF", door: "#BDB3A3", counter: "#F2F0EB", accent: "#5E4433" }, hasBeforeAfter: true, aspect: "square", placeholder: true },
  { slug: "project-08", title: "Placeholder Project 08", style: "Natural Wood", location: null, summary: "Example layout: walnut cabinetry with warm white quartz.", art: "wood", palette: { wall: "#EFE8DC", door: "#6B4A33", counter: "#EEEBE5", accent: "#C9A574" }, hasBeforeAfter: false, aspect: "square", placeholder: true },
];

export const projectStyles = ["All", "Shaker", "Modern", "Traditional", "Natural Wood", "Contemporary"] as const;
