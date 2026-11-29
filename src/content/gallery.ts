import type { DoorArtVariant } from "@/components/art/CabinetArt";

/**
 * Completed and in-progress Pioneer Cabinets & Flooring projects.
 * Add photos to /public/images/projects/<slug>/ and list them in `images`
 * (first image is the cover). Add `beforeImage` to enable the before/after slider.
 * Set `location` once confirmed (e.g. "Elyria, OH").
 */
export type ProjectCategory = "Painted White" | "Two-Tone" | "Natural Wood" | "Installations";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  styleSlug: string; // collection slug used for "request a similar quote"
  location: string | null;
  summary: string;
  images: string[];
  imageAlts: string[];
  beforeImage?: string;
  status: "Completed" | "In progress";
  aspect: "tall" | "wide" | "square";
  // Illustration fallback (only used if images is empty)
  art: DoorArtVariant;
  palette: { wall: string; door: string; counter: string; accent: string };
};

const base = "/images/projects";

export const projects: Project[] = [
  {
    slug: "white-shaker-island",
    title: "White Shaker Kitchen with Paneled Island",
    category: "Painted White",
    styleSlug: "shaker",
    location: null,
    summary:
      "Crisp white shaker cabinetry with crown molding, matte black bar pulls and a long paneled island with seating. Under-cabinet and toe-kick lighting give the whole room a soft glow in the evening.",
    images: [`${base}/white-shaker-island/1.jpg`, `${base}/white-shaker-island/2.jpg`, `${base}/white-shaker-island/3.jpg`],
    imageAlts: [
      "Open white shaker kitchen and dining area with under-cabinet lighting and a wine rack cabinet",
      "White shaker cabinets with black pulls beside a stainless refrigerator and a marble-look island",
      "Long white paneled kitchen island with quartz countertop and toe-kick lighting",
    ],
    status: "Completed",
    aspect: "wide",
    art: "shaker",
    palette: { wall: "#EFE9DF", door: "#F3EFE7", counter: "#E4E0D8", accent: "#C49B68" },
  },
  {
    slug: "two-tone-islands",
    title: "Two-Tone Kitchen with Twin Islands",
    category: "Two-Tone",
    styleSlug: "contemporary",
    location: null,
    summary:
      "White shaker perimeter cabinetry with glass-front uppers, paired with two soft blue-gray islands — one for prep and one for gathering — under speckled stone countertops.",
    images: [`${base}/two-tone-islands/1.jpg`, `${base}/two-tone-islands/2.jpg`],
    imageAlts: [
      "Kitchen with white shaker cabinets, glass-front uppers and two blue-gray islands",
      "Two blue-gray shaker islands with speckled stone countertops and a white tile backsplash",
    ],
    status: "Completed",
    aspect: "wide",
    art: "shaker",
    palette: { wall: "#E9ECEC", door: "#F3F2EE", counter: "#DDDAD3", accent: "#8E9CA6" },
  },
  {
    slug: "glass-front-shaker",
    title: "Glass-Front Shaker with Brass Pulls",
    category: "Painted White",
    styleSlug: "shaker",
    location: null,
    summary:
      "Staggered white shaker uppers with glass-front display cabinets, brushed brass pulls and marble-look countertops for a bright, elegant wall.",
    images: [`${base}/glass-front-shaker/1.jpg`],
    imageAlts: ["White shaker kitchen wall with glass-front upper cabinets and brass bar pulls"],
    status: "Completed",
    aspect: "tall",
    art: "shaker",
    palette: { wall: "#EEEAE3", door: "#F4F1EA", counter: "#ECE7DE", accent: "#B39257" },
  },
  {
    slug: "natural-oak",
    title: "Natural Wood Shaker Kitchen",
    category: "Natural Wood",
    styleSlug: "natural-wood",
    location: null,
    summary:
      "Warm natural-wood shaker cabinetry with a built-in oven tower, a stainless rangetop, a farmhouse sink and white quartz countertops — shown during installation.",
    images: [`${base}/natural-oak/1.jpg`, `${base}/natural-oak/2.jpg`, `${base}/natural-oak/3.jpg`, `${base}/natural-oak/4.jpg`],
    imageAlts: [
      "Natural wood shaker cabinets framing a double wall oven and microwave",
      "Natural wood shaker base cabinets beneath a stainless rangetop and hood",
      "White farmhouse sink set into natural wood shaker cabinets under a window",
      "L-shaped natural wood shaker cabinets with white quartz countertops",
    ],
    status: "In progress",
    aspect: "square",
    art: "wood",
    palette: { wall: "#F0E9DD", door: "#C49B68", counter: "#EEEAE3", accent: "#2B2925" },
  },
  {
    slug: "bay-window",
    title: "Glass-Front Hutch by the Bay Window",
    category: "Installations",
    styleSlug: "shaker",
    location: null,
    summary: "White shaker glass-front uppers and base cabinets fitted along a bay-window wall, with new flooring already in place — before countertops.",
    images: [`${base}/bay-window/1.jpg`],
    imageAlts: ["White shaker glass-front upper cabinets and base cabinets beside a bay window during installation"],
    status: "In progress",
    aspect: "tall",
    art: "shaker",
    palette: { wall: "#E9E3D9", door: "#F3EFE7", counter: "#E4E0D8", accent: "#2B2925" },
  },
  {
    slug: "open-concept",
    title: "Open-Concept Kitchen with Pantry Wall",
    category: "Installations",
    styleSlug: "shaker",
    location: null,
    summary: "Floor-to-ceiling white shaker pantry cabinets around a refrigerator opening and a peninsula under a stained wood beam, mid-installation.",
    images: [`${base}/open-concept/1.jpg`],
    imageAlts: ["White shaker pantry cabinets and peninsula under a wood beam during installation"],
    status: "In progress",
    aspect: "wide",
    art: "shaker",
    palette: { wall: "#EEE8DC", door: "#F3EFE7", counter: "#2B2925", accent: "#5B4330" },
  },
];

export const projectCategories = ["All", "Painted White", "Two-Tone", "Natural Wood", "Installations"] as const;
