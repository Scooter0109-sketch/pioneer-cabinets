/**
 * Business information — single source of truth.
 *
 * ⚠️  Anything set to `null` is UNVERIFIED and renders on the site as a
 * clearly marked placeholder (and is left out of structured data).
 * Replace each null with the real value before launch.
 */

export type Hours = { days: string; hours: string };

export const site = {
  name: "Pioneer Cabinets & Flooring",
  legalName: "Pioneer Cabinets & Flooring",
  tagline: "Built on Craftsmanship",
  headline: "Exceptional Kitchens. Designed Around You.",
  description:
    "Pioneer Cabinets & Flooring designs and supplies beautiful kitchen cabinetry and flooring for homeowners in Elyria, Lorain County and Northeast Ohio — shaker, modern, traditional, natural wood and contemporary styles with personalized design service.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  city: "Elyria",
  region: "Ohio",
  regionCode: "OH",
  country: "US",

  // ── UNVERIFIED — replace before launch ─────────────────────
  phone: "(216) 323-6483" as string | null,
  email: "pioneercabinetsandflooring@gmail.com" as string | null,
  address: {
    street: null as string | null,
    postalCode: null as string | null,
  },
  hours: null as Hours[] | null, // e.g. [{ days: "Mon – Fri", hours: "9:00 – 5:00" }]
  showroomByAppointment: true as boolean | null,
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
