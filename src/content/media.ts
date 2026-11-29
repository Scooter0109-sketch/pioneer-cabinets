/**
 * Site photography. Set a path (e.g. "/images/hero.jpg" placed in /public/images)
 * to replace the illustrated placeholder with real photography.
 * Use authentic Pioneer Cabinets project photos wherever possible.
 */
export const media = {
  hero: null as string | null,
  about: null as string | null,
  visualizerTeaserBefore: null as string | null,
  visualizerTeaserAfter: null as string | null,
  collections: {
    shaker: null,
    modern: null,
    traditional: null,
    "natural-wood": null,
    contemporary: null,
  } as Record<string, string | null>,
};
