/**
 * Business information — single source of truth.
 *
 * ⚠️  Anything set to `null` is UNVERIFIED and renders on the site as a
 * clearly marked placeholder (and is left out of structured data).
 * Replace each null with the real value before launch.
 */

export type Hours = { days: string; hours: string };

export const site = {
  name: "Pioneer Cabinets",
  legalName: "Pioneer Cabinets",
  tagline: "Exceptional Kitchens. Designed Around You.",
  description:
    "Pioneer Cabinets designs and supplies beautiful kitchen cabinetry for homeowners in Elyria, Lorain County and Northeast Ohio — shaker, modern, traditional, natural wood and contemporary styles with personalized design service.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  city: "Elyria",
  region: "Ohio",
  regionCode: "OH",
  country: "US",

  // ── UNVERIFIED — replace before launch ─────────────────────
  phone: null as string | null, // e.g. "(440) 555-0123"
  email: null as string | null, // e.g. "hello@pioneercabinets.com"
  address: {
    street: null as string | null,
    postalCode: null as string | null,
  },
  hours: null as Hours[] | null, // e.g. [{ days: "Mon – Fri", hours: "9:00 – 5:00" }]
  showroomByAppointment: null as boolean | null,
  offersInstallation: null as boolean | null, // controls "installation" wording
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    houzz: null as string | null,
    pinterest: null as string | null,
  },

  // Confirmed in the project brief
  primaryServiceAreas: ["Elyria", "Lorain County", "Northeast Ohio"],
  // Suggested nearby communities — CONFIRM before launch
  nearbyCommunities: [
    "Lorain",
    "Avon",
    "Avon Lake",
    "North Ridgeville",
    "Amherst",
    "Oberlin",
    "Grafton",
    "Sheffield Lake",
  ],
} as const;

export const nav = [
  { href: "/collections", label: "Cabinet Collections" },
  { href: "/gallery", label: "Project Gallery" },
  { href: "/visualizer", label: "Kitchen Visualizer" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const isPlaceholder = (v: unknown) => v === null || v === undefined || v === "";
