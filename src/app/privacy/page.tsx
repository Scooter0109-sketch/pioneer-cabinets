import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Pioneer Cabinets & Flooring collects, uses and protects information submitted through this website, including the AI kitchen visualizer.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ name: "Privacy Policy", path: "/privacy" }]} />
      <article className="container-x max-w-3xl py-16 sm:py-24">
        <div className="mb-10 border-l-2 border-brand/50 bg-cream/60 p-5 text-sm leading-relaxed text-stone">
          <PlaceholderBadge>Template — review required</PlaceholderBadge>
          <p className="mt-3">
            This is a starting template written to match how this website works. Have it reviewed by a qualified professional and update the effective
            date and contact details before launch.
          </p>
        </div>
        <div className="space-y-10 leading-relaxed text-stone [&_h2]:mb-4 [&_h2]:font-serif [&_h2]:text-[1.9rem] [&_h2]:text-charcoal [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          <p>Effective date: <PlaceholderBadge>Date</PlaceholderBadge></p>
          <section>
            <h2>Information we collect</h2>
            <ul>
              <li><strong className="font-medium text-charcoal">Quote and consultation requests:</strong> name, email, phone number, ZIP code, budget range, timeline, project details and any photos you choose to upload.</li>
              <li><strong className="font-medium text-charcoal">Kitchen visualizer:</strong> photos you upload, the design options you select, generated design images, and (if you choose to unlock more designs) your email address.</li>
              <li><strong className="font-medium text-charcoal">Technical data:</strong> a random visitor identifier stored in a cookie, a one-way hashed version of your IP address used for abuse prevention, and basic analytics if enabled.</li>
            </ul>
          </section>
          <section>
            <h2>How we use it</h2>
            <ul>
              <li>To respond to your request, prepare quotes and schedule consultations.</li>
              <li>To create AI-generated kitchen visualizations you request.</li>
              <li>To prevent spam, abuse and excessive use of the visualizer.</li>
              <li>To understand how the website is used so we can improve it.</li>
            </ul>
            <p className="mt-4">We do not sell your personal information.</p>
          </section>
          <section>
            <h2>AI image processing</h2>
            <p>
              When you generate a design, your kitchen photo and selections are sent to a third-party AI image service (currently OpenAI) to produce the
              visualization. Please do not upload photos that include people or personal documents. Generated images are conceptual visualizations only
              and do not represent exact products, colors, dimensions, pricing or installation feasibility.
            </p>
          </section>
          <section>
            <h2>Storage & retention</h2>
            <p>
              Submissions and images are stored securely with our hosting and database providers. Visualizer photos and designs that are not attached to
              a quote request are automatically deleted after a limited retention period. Photos attached to a quote request are kept for as long as
              needed to serve your project. You may ask us to delete your information at any time.
            </p>
          </section>
          <section>
            <h2>Service providers</h2>
            <p>We use trusted providers to operate this site, which may include Vercel (hosting), Supabase (database and storage), OpenAI (image generation), Resend (email delivery), Cloudflare (spam protection) and Google (analytics).</p>
          </section>
          <section>
            <h2>Contact us</h2>
            <p>
              Questions or deletion requests: {site.email ? <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> : <PlaceholderBadge>Privacy contact email</PlaceholderBadge>}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
