import type { ReactNode } from "react";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { collections } from "@/content/collections";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { LogoFull } from "./Logo";

const socials = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "houzz", label: "Houzz" },
  { key: "pinterest", label: "Pinterest" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-ivory/75">
      <div className="container-x grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-4">
          <LogoFull light className="!mx-0 max-w-[280px]" />
          <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-ivory/60">
            Kitchen cabinetry, flooring and personalized design for homeowners in {site.city}, {site.primaryServiceAreas.slice(1).join(" and ")}.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.7rem] uppercase tracking-[0.18em]">
            {socials.map((s) => {
              const href = site.social[s.key];
              return (
                <li key={s.key}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-ivory/80 hover:text-ivory">
                      {s.label}
                    </a>
                  ) : (
                    <span className="text-ivory/35" title="Add social profile URL in src/content/site.ts">
                      {s.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <FooterCol title="Explore" className="lg:col-span-2">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="link-underline pb-0.5 hover:text-ivory">
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/quote" className="link-underline pb-0.5 hover:text-ivory">
              Free Quote
            </Link>
          </li>
        </FooterCol>

        <FooterCol title="Collections" className="lg:col-span-2">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link href={`/collections/${c.slug}`} className="link-underline pb-0.5 hover:text-ivory">
                {c.name}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Visit & Contact" className="lg:col-span-2">
          <li>
            {site.address.street ? (
              <address className="not-italic">
                {site.address.street}
                <br />
                {site.city}, {site.regionCode} {site.address.postalCode}
              </address>
            ) : (
              <span className="flex flex-col items-start gap-2">
                {site.city}, {site.region}
                <PlaceholderBadge className="border-sand/40 bg-transparent text-sand">Street address</PlaceholderBadge>
              </span>
            )}
          </li>
          <li>
            {site.phone ? (
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="hover:text-ivory">{site.phone}</a>
            ) : (
              <PlaceholderBadge className="border-sand/40 bg-transparent text-sand">Phone</PlaceholderBadge>
            )}
          </li>
          <li>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="break-all hover:text-ivory">{site.email}</a>
            ) : (
              <PlaceholderBadge className="border-sand/40 bg-transparent text-sand">Email</PlaceholderBadge>
            )}
          </li>
        </FooterCol>

        <FooterCol title="Hours" className="lg:col-span-2">
          {site.hours ? (
            site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-ivory/55">{h.hours}</span>
              </li>
            ))
          ) : (
            <li>
              <PlaceholderBadge className="border-sand/40 bg-transparent text-sand">Business hours</PlaceholderBadge>
            </li>
          )}
        </FooterCol>
      </div>

      <div className="border-t border-line-light">
        <div className="container-x py-8">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ivory/45">Serving</p>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/65">
            {site.primaryServiceAreas.join(" · ")}
          </p>
        </div>
      </div>

      <div className="border-t border-line-light">
        <div className="container-x flex flex-col gap-4 py-7 text-[0.75rem] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/contact" className="hover:text-ivory">Service Areas</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-6 font-sans text-[0.68rem] font-medium uppercase tracking-[0.22em] text-sand">{title}</h2>
      <ul className="space-y-3 text-[0.92rem]">{children}</ul>
    </div>
  );
}
