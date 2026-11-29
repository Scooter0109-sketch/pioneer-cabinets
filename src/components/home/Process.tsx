import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function processSteps() {
  const install =
    site.offersInstallation === true
      ? { title: "Delivery & installation", body: "We coordinate delivery and professional installation, keeping you informed at every stage." }
      : site.offersInstallation === false
        ? { title: "Delivery & handoff", body: "We coordinate delivery of your cabinetry and help line up the next steps with your contractor." }
        : { title: "Delivery & installation", body: "We coordinate delivery and, where offered, installation — so your new kitchen comes together smoothly." };
  return [
    { n: "01", title: "Schedule a consultation", body: "Tell us about your home, how you cook and live, your budget and your timeline. Every project starts with listening." },
    { n: "02", title: "Explore styles & finishes", body: "Compare door styles, colors, wood species and hardware — in person or with our AI visualizer using a photo of your own kitchen." },
    { n: "03", title: "Design your kitchen", body: "We plan a layout and cabinet selection around your space and priorities, then refine it with you until it feels right." },
    { n: "04", ...install },
  ];
}

export function Process() {
  const steps = processSteps();
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Process"
          title={<>A clear path from <em className="italic text-brand-deep">first idea</em> to finished kitchen.</>}
        />
        <ol className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={0.08 * i} className="group relative bg-ivory p-8 transition-colors duration-700 hover:bg-cream sm:p-10">
              <span className="font-serif text-[4.5rem] leading-none text-stone/30 transition-colors duration-700 group-hover:text-brand">{s.n}</span>
              <h3 className="mt-10 font-serif text-title text-charcoal">{s.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
