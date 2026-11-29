import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image, noindex }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

/** LocalBusiness structured data. Unverified (null) fields are omitted, never invented. */
export function localBusinessJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.regionCode,
      addressCountry: site.country,
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
    },
    areaServed: [
      { "@type": "City", name: "Elyria, Ohio" },
      { "@type": "AdministrativeArea", name: "Lorain County, Ohio" },
      { "@type": "Place", name: "Northeast Ohio" },
    ],
    knowsAbout: ["Kitchen cabinets", "Kitchen cabinet design", "Kitchen remodeling cabinetry", "Shaker cabinets", "Modern cabinets"],
  };
  if (site.phone) data.telephone = site.phone;
  if (site.email) data.email = site.email;
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
