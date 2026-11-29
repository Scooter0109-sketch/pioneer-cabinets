/**
 * Site photography (files live in /public/images). Set a value to null to
 * fall back to the illustrated placeholder.
 */
export const media = {
  hero: "/images/hero.jpg" as string | null,
  heroAlt: "Bright white shaker kitchen with glowing under-cabinet lighting, a stainless range hood and a large island",
  about: "/images/projects/glass-front-shaker/1.jpg" as string | null,
  aboutAlt: "White shaker cabinets with glass-front uppers, brass pulls and marble-look counters",
  aboutStory: "/images/projects/white-shaker-island/3.jpg" as string | null,
  aboutStoryAlt: "White shaker kitchen with a paneled island, quartz counters and black hardware",
  collections: {
    shaker: "/images/projects/white-shaker-island/2.jpg",
    modern: null,
    traditional: null,
    "natural-wood": "/images/projects/natural-oak/1.jpg",
    contemporary: "/images/projects/two-tone-islands/1.jpg",
  } as Record<string, string | null>,
  collectionPosition: {
    shaker: "50% 55%",
    "natural-wood": "50% 45%",
  } as Record<string, string>,
};

export type TeamMember = { role: string; name: string | null; photo: string | null; bio: string | null };

/** ⚠️ Names and bios are placeholders until provided. */
export const team: TeamMember[] = [
  { role: "Chief Executive Officer", name: null, photo: null, bio: null },
  { role: "Chief Operating Officer", name: null, photo: "/images/team/coo.jpg", bio: null },
  { role: "Head of Marketing & Sales", name: null, photo: "/images/team/marketing-sales.jpg", bio: null },
];
