import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { KitchenScene } from "@/components/art/CabinetArt";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { n: "01", title: "Upload a photo", body: "Snap your current kitchen with your phone, or try our example kitchen." },
  { n: "02", title: "Choose your finishes", body: "Door styles, colors, wood, counters, hardware, backsplash and island." },
  { n: "03", title: "See it transformed", body: "Compare before and after, save your favorites, and request a quote." },
];

export function VisualizerTeaser() {
  return (
    <section id="visualizer" className="relative scroll-mt-20 overflow-hidden bg-charcoal py-24 text-ivory sm:py-32 lg:py-40">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4 text-sand">
              <span className="h-px w-8 bg-sand/60" aria-hidden />
              AI Kitchen Visualizer
            </p>
            <h2 className="text-headline text-balance text-ivory">
              Envision your kitchen <em className="italic text-sand">before a single cabinet is ordered.</em>
            </h2>
            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-ivory/65">
              Upload a photo of your space and our visualizer reimagines it with the cabinetry and finishes you choose — keeping your layout,
              windows and appliances where they are.
            </p>
          </Reveal>
          <ol className="mt-12 space-y-7">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={0.1 * i} className="flex gap-6 border-t border-line-light pt-6">
                <span className="font-serif text-xl text-sand">{s.n}</span>
                <div>
                  <h3 className="font-sans text-[0.95rem] font-medium text-ivory">{s.title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-ivory/55">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.3} className="mt-12">
            <ButtonLink href="/visualizer" variant="light" arrow>
              Try the Visualizer — Free
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.15}>
          <BeforeAfterSlider
            className="aspect-[4/3] w-full"
            initial={55}
            before={<KitchenScene variant="raised" palette={{ wall: "#D9CDB4", door: "#B98A52", counter: "#B7A68C", accent: "#7A5A3A", island: "#B98A52" }} className="h-full w-full" />}
            after={<KitchenScene variant="shaker" palette={{ wall: "#ECE6DB", door: "#9CA38D", counter: "#F1EEE8", accent: "#B08A5B", island: "#C49B68", upper: "#F2EEE6" }} className="h-full w-full" />}
          />
          <p className="mt-4 text-[0.72rem] leading-relaxed text-ivory/45">
            Illustration of the before-and-after experience. AI renderings are conceptual visualizations and do not guarantee exact product
            appearance, dimensions, pricing or installation feasibility.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
