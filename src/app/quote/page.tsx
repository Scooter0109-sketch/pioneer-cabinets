import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageHero } from "@/components/ui/PageHero";
import { Fact } from "@/components/ui/Placeholder";
import { processSteps } from "@/components/home/Process";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Kitchen Cabinet Quote & Design Consultation",
  description:
    "Request a free kitchen cabinet quote or schedule a design consultation with Pioneer Cabinets & Flooring in Elyria, Ohio. Serving Lorain County and Northeast Ohio.",
  path: "/quote",
});

type SearchParams = { [key: string]: string | string[] | undefined };

export default async function QuotePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const type = first(sp.type) === "consultation" ? "consultation" : "quote";
  const style = first(sp.style);
  return (
    <>
      <PageHero
        eyebrow="Free Quote · Consultation"
        title={<>Let&rsquo;s start with <em className="italic text-brand-deep">your kitchen.</em></>}
        intro="Share a few details and we'll reach out personally to talk through your space, style and budget. There's no cost and no obligation."
        crumbs={[{ name: "Free Quote", path: "/quote" }]}
      />
      <section className="container-x grid gap-16 py-16 sm:py-24 lg:grid-cols-12 lg:gap-24">
        <div className="lg:col-span-7">
          <QuoteForm defaultType={type} defaultStyle={style} />
        </div>
        <aside className="lg:col-span-5">
          <div className="bg-cream p-8 sm:p-10 lg:sticky lg:top-28">
            <h2 className="eyebrow">What happens next</h2>
            <ol className="mt-8 space-y-7">
              {processSteps().map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span className="font-serif text-2xl text-brand">{s.n}</span>
                  <div>
                    <p className="font-medium text-charcoal">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-stone">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-line pt-8 text-sm">
              <p className="text-stone">Prefer to talk?</p>
              <p className="mt-2 font-serif text-2xl text-charcoal">
                {site.phone ? <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a> : <Fact value={null} placeholder="Phone number" />}
              </p>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
