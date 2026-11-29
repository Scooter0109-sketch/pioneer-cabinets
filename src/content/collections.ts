import type { DoorArtVariant } from "@/components/art/CabinetArt";

export type Finish = { name: string; hex: string; kind: "paint" | "stain" | "wood" };

export type Collection = {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  intro: string;
  description: string[];
  characteristics: { label: string; value: string }[];
  idealFor: string[];
  finishes: Finish[];
  art: DoorArtVariant;
  tone: { bg: string; door: string; accent: string };
  seoTitle: string;
  seoDescription: string;
};

/**
 * Style descriptions are general design characteristics, not product
 * specifications. Exact door profiles, wood species, construction and
 * finish availability must be confirmed with Pioneer Cabinets & Flooring' suppliers.
 */
export const collections: Collection[] = [
  {
    slug: "shaker",
    name: "Shaker",
    index: "01",
    tagline: "Quiet lines. Enduring character.",
    intro:
      "The five-piece recessed-panel door that never goes out of style — equally at home in a farmhouse or a crisp transitional kitchen.",
    description: [
      "Shaker cabinetry is defined by restraint: a flat center panel framed by clean square rails and stiles. Its simplicity is exactly why it adapts so gracefully — painted in a soft white it feels fresh and airy; in deep green or navy it becomes rich and tailored.",
      "It is the most versatile door style we offer, and a reliable choice when you want a kitchen that will still feel right twenty years from now.",
    ],
    characteristics: [
      { label: "Door profile", value: "Five-piece frame, recessed flat panel" },
      { label: "Character", value: "Timeless, versatile, understated" },
      { label: "Pairs with", value: "Cup pulls, knobs, slim bar pulls" },
      { label: "Counters", value: "Quartz, marble-look, butcher block" },
    ],
    idealFor: ["Transitional homes", "Modern farmhouse", "Family kitchens", "Resale-minded remodels"],
    finishes: [
      { name: "Warm White", hex: "#F1ECE2", kind: "paint" },
      { name: "Alabaster", hex: "#E9E1D2", kind: "paint" },
      { name: "Sage", hex: "#9CA38D", kind: "paint" },
      { name: "Deep Navy", hex: "#2E3A4E", kind: "paint" },
      { name: "Natural Oak", hex: "#C49B68", kind: "wood" },
    ],
    art: "shaker",
    tone: { bg: "#ECE5D8", door: "#F4F0E8", accent: "#B08A5B" },
    seoTitle: "Shaker Kitchen Cabinets in Elyria, Ohio",
    seoDescription:
      "Explore shaker kitchen cabinets in timeless painted and natural wood finishes. Personalized design for homeowners in Elyria, Lorain County and Northeast Ohio.",
  },
  {
    slug: "modern",
    name: "Modern",
    index: "02",
    tagline: "Seamless surfaces. Nothing extra.",
    intro:
      "Flat slab doors, tight reveals and integrated hardware for a kitchen that reads as calm, architectural and uncluttered.",
    description: [
      "Modern cabinetry removes ornament so that proportion, material and light do the work. Full-overlay slab doors create long uninterrupted lines, and hardware can disappear entirely with edge pulls or push-to-open hardware.",
      "In matte charcoal, warm greige or rift-cut wood, the effect is quietly luxurious — the look of a European kitchen tailored to an Ohio home.",
    ],
    characteristics: [
      { label: "Door profile", value: "Flat slab, full overlay" },
      { label: "Character", value: "Minimal, architectural, sleek" },
      { label: "Pairs with", value: "Edge pulls, long bar pulls, handleless" },
      { label: "Counters", value: "Solid quartz, concrete-look, sintered stone" },
    ],
    idealFor: ["Open-concept homes", "Condos & new builds", "Minimalists", "Statement islands"],
    finishes: [
      { name: "Matte Charcoal", hex: "#34322F", kind: "paint" },
      { name: "Greige", hex: "#BDB3A3", kind: "paint" },
      { name: "Soft White", hex: "#EEEAE2", kind: "paint" },
      { name: "Rift Oak", hex: "#B9925F", kind: "wood" },
      { name: "Smoked Walnut", hex: "#5E4433", kind: "wood" },
    ],
    art: "slab",
    tone: { bg: "#E3DED6", door: "#3A3835", accent: "#B9925F" },
    seoTitle: "Modern Kitchen Cabinets in Elyria, Ohio",
    seoDescription:
      "Sleek modern slab-door kitchen cabinets with clean lines and minimal hardware. Kitchen cabinet design for Elyria, Lorain County and Northeast Ohio.",
  },
  {
    slug: "traditional",
    name: "Traditional",
    index: "03",
    tagline: "Crafted detail. Gracious warmth.",
    intro:
      "Raised panels, layered moldings and furniture-inspired details for kitchens with a sense of heritage.",
    description: [
      "Traditional cabinetry celebrates craftsmanship. Raised or beveled panels catch the light, crown moldings finish the room, and details like decorative end panels and turned legs give an island the presence of fine furniture.",
      "Whether in a rich stained wood or a soft glazed paint, traditional styling brings warmth and a feeling of permanence to classic homes.",
    ],
    characteristics: [
      { label: "Door profile", value: "Raised or beveled center panel" },
      { label: "Character", value: "Ornate, warm, classic" },
      { label: "Pairs with", value: "Knobs, bin pulls, bronze & nickel" },
      { label: "Counters", value: "Granite, marble, honed stone" },
    ],
    idealFor: ["Classic & historic homes", "Formal kitchens", "Furniture-style islands", "Rich wood lovers"],
    finishes: [
      { name: "Antique White", hex: "#E8DFCC", kind: "paint" },
      { name: "Cherry", hex: "#8A4E33", kind: "stain" },
      { name: "Espresso", hex: "#3E2C22", kind: "stain" },
      { name: "Linen Glaze", hex: "#DCD1BC", kind: "paint" },
      { name: "Honey Maple", hex: "#C8975A", kind: "stain" },
    ],
    art: "raised",
    tone: { bg: "#E9E0D0", door: "#8A5A3C", accent: "#C8975A" },
    seoTitle: "Traditional Kitchen Cabinets in Elyria, Ohio",
    seoDescription:
      "Traditional raised-panel kitchen cabinets with classic detailing in painted and stained finishes. Serving Elyria, Lorain County and Northeast Ohio.",
  },
  {
    slug: "natural-wood",
    name: "Natural Wood",
    index: "04",
    tagline: "Honest grain. Lasting warmth.",
    intro:
      "Clear and lightly stained finishes that let the character of oak, walnut and maple take center stage.",
    description: [
      "Nothing brings warmth into a kitchen like real wood grain. Natural finishes highlight the individual figure of every board, so no two kitchens are ever quite alike.",
      "Light white oak feels Scandinavian and airy, walnut is deep and sophisticated, and hickory brings rustic texture. Wood also pairs beautifully with painted cabinetry for a balanced two-tone design.",
    ],
    characteristics: [
      { label: "Door profile", value: "Shaker, slab or slim-rail" },
      { label: "Character", value: "Warm, organic, textural" },
      { label: "Pairs with", value: "Brass, matte black, leather pulls" },
      { label: "Counters", value: "White quartz, soapstone, marble" },
    ],
    idealFor: ["Two-tone kitchens", "Warm minimalism", "Islands & feature walls", "Mid-century homes"],
    finishes: [
      { name: "White Oak", hex: "#C9A574", kind: "wood" },
      { name: "Walnut", hex: "#6B4A33", kind: "wood" },
      { name: "Natural Maple", hex: "#DDBE8F", kind: "wood" },
      { name: "Rustic Hickory", hex: "#A57C52", kind: "wood" },
      { name: "Weathered Oak", hex: "#A99A85", kind: "stain" },
    ],
    art: "wood",
    tone: { bg: "#EFE7DA", door: "#C49B68", accent: "#6B4A33" },
    seoTitle: "Natural Wood Kitchen Cabinets in Elyria, Ohio",
    seoDescription:
      "Natural wood kitchen cabinets in oak, walnut, maple and hickory finishes. Custom kitchen cabinetry design for Lorain County and Northeast Ohio homes.",
  },
  {
    slug: "contemporary",
    name: "Contemporary",
    index: "05",
    tagline: "Of the moment. Made to last.",
    intro:
      "Slim-rail frames, fluted textures and confident color — today's design language, refined and livable.",
    description: [
      "Contemporary cabinetry sits between modern and transitional. Think slim five-piece doors, reeded and fluted details, glass-front uppers, and two-tone palettes that pair moody lowers with lighter uppers.",
      "It is the style for homeowners who want a kitchen that feels current and personal, without chasing a trend that fades in a season.",
    ],
    characteristics: [
      { label: "Door profile", value: "Slim shaker, fluted, glass inserts" },
      { label: "Character", value: "Fresh, tailored, expressive" },
      { label: "Pairs with", value: "Knurled pulls, brass, mixed metals" },
      { label: "Counters", value: "Bold veining, zellige, terrazzo" },
    ],
    idealFor: ["Design-forward homes", "Two-tone palettes", "Statement hoods", "Bar & coffee stations"],
    finishes: [
      { name: "Forest", hex: "#3C4A3E", kind: "paint" },
      { name: "Clay", hex: "#B78B6E", kind: "paint" },
      { name: "Mushroom", hex: "#A79C8E", kind: "paint" },
      { name: "Ink Black", hex: "#1E1E1D", kind: "paint" },
      { name: "Light Oak", hex: "#D2B285", kind: "wood" },
    ],
    art: "fluted",
    tone: { bg: "#E2DCD0", door: "#3C4A3E", accent: "#D2B285" },
    seoTitle: "Contemporary Kitchen Cabinets in Elyria, Ohio",
    seoDescription:
      "Contemporary kitchen cabinets with slim profiles, fluted details and two-tone color. Kitchen cabinet design in Elyria, Lorain County and Northeast Ohio.",
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
