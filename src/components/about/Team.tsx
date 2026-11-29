import Image from "next/image";
import { team } from "@/content/media";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";

export function Team() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="team-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Leadership</p>
            <h2 id="team-title" className="mt-5 text-headline">The people behind <em className="italic text-brand-deep">your kitchen.</em></h2>
          </div>
          <p className="max-w-md leading-relaxed text-stone">A small, hands-on team — so the people you meet at your consultation are the people who see your project through.</p>
        </div>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {team.map((m, i) => (
            <Reveal as="li" key={m.role} delay={0.08 * i}>
              <div className="group relative aspect-[4/5] overflow-hidden bg-cream">
                {m.photo ? (
                  <Image
                    src={m.photo}
                    alt={m.name ? `${m.name}, ${m.role}` : `Pioneer Cabinets & Flooring ${m.role}`}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-5 border border-dashed border-brand/40">
                    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden className="text-stone/50">
                      <circle cx="36" cy="26" r="13" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M12 64c2-14 12-22 24-22s22 8 24 22" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <PlaceholderBadge>{`${m.role} photo`}</PlaceholderBadge>
                  </div>
                )}
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <p className="eyebrow text-stone">{m.role}</p>
                <h3 className="mt-2 font-serif text-[1.8rem] leading-tight text-charcoal">
                  {m.name ?? <PlaceholderBadge className="align-middle text-[0.75rem]">Name</PlaceholderBadge>}
                </h3>
                {m.bio && <p className="mt-3 leading-relaxed text-stone">{m.bio}</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
