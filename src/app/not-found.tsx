import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 text-display">This page has moved <em className="italic text-brand-deep">or never existed.</em></h1>
      <p className="mt-6 max-w-lg text-stone">Let&rsquo;s get you back to something beautiful.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/" arrow>Return home</ButtonLink>
        <ButtonLink href="/collections" variant="outline">Explore cabinets</ButtonLink>
      </div>
    </section>
  );
}
