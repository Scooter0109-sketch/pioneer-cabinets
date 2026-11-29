import type { ReactNode } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Fact, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Pioneer Cabinets & Flooring — Elyria, Ohio",
  description:
    "Contact Pioneer Cabinets & Flooring for kitchen cabinets in Elyria, Ohio. Hours, contact information and service areas across Lorain County and Northeast Ohio.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We&rsquo;d love to <em className="italic text-brand-deep">hear from you.</em></>}
        intro="Questions about cabinetry, timelines or the visualizer? Reach out, or send a request below and we'll respond personally."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="border-b border-line">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4">
        <Info label="Visit">
          {site.address.street ? (
            <address className="not-italic">{site.address.street}<br />{site.city}, {site.regionCode} {site.address.postalCode}</address>
          ) : (
            <span className="flex flex-col items-start gap-2">{site.city}, {site.region}<PlaceholderBadge>Street address</PlaceholderBadge></span>
          )}
          {site.showroomByAppointment === null ? (
            <PlaceholderBadge className="mt-2">Showroom / appointment details</PlaceholderBadge>
          ) : site.showroomByAppointment ? (
            <p className="mt-2 text-sm text-stone">Showroom visits by appointment.</p>
          ) : null}
        </Info>
        <Info label="Call">
          {site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="link-underline pb-1">{site.phone}</a> : <Fact value={null} placeholder="Phone number" />}
        </Info>
        <Info label="Email">
          {site.email ? <a href={`mailto:${site.email}`} className="link-underline break-all pb-1">{site.email}</a> : <Fact value={null} placeholder="Email address" />}
        </Info>
        <Info label="Hours">
          {site.hours ? (
            <ul className="space-y-1">{site.hours.map((h) => <li key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span className="text-stone">{h.hours}</span></li>)}</ul>
          ) : (
            <PlaceholderBadge>Business hours</PlaceholderBadge>
          )}
        </Info>
        </div>
      </section>

      <section className="container-x grid gap-16 py-20 sm:py-28 lg:grid-cols-12 lg:gap-24">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Service areas</p>
          <h2 className="mt-5 text-headline">Proudly serving Northeast Ohio</h2>
          <p className="mt-6 leading-relaxed text-stone">
            Based in Elyria, we design kitchen cabinetry for homeowners throughout Lorain County and the greater Northeast Ohio region.
          </p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {site.primaryServiceAreas.map((a) => (
              <li key={a} className="flex items-center justify-between py-4 font-serif text-[1.6rem] text-charcoal">
                {a}
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <p className="text-sm text-stone">Nearby communities</p>
            <p className="mt-2 leading-relaxed text-charcoal">{site.nearbyCommunities.join(" · ")}</p>
            <PlaceholderBadge className="mt-3">Confirm community list before launch</PlaceholderBadge>
          </div>
          <div className="mt-12 aspect-[4/3] w-full overflow-hidden border border-line bg-cream">
            <iframe
              title="Map of Elyria, Ohio"
              className="h-full w-full grayscale-[0.6] sepia-[0.15]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.street ? `${site.address.street}, ${site.city}, ${site.regionCode}` : "Elyria, Ohio")}&output=embed`}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="eyebrow">Send a request</p>
          <h2 className="mt-5 mb-10 text-headline">Start the conversation</h2>
          <QuoteForm defaultType="consultation" />
        </Reveal>
      </section>
    </>
  );
}

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-line py-8 pr-6 sm:py-10 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
      <p className="eyebrow mb-4">{label}</p>
      <div className="text-[1.05rem] text-charcoal">{children}</div>
    </div>
  );
}
