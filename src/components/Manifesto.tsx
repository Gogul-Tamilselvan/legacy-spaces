import { Reveal, SectionLabel } from "@/components/Reveal";

const pillars = ["Function", "Material", "Light", "Proportion", "Comfort", "Identity"];

export function Manifesto() {
  return (
    <section className="px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Manifesto</SectionLabel>
        </Reveal>

        <Reveal mask className="mt-12 max-w-5xl">
          <p className="display text-[clamp(2.25rem,5.5vw,5rem)]">
            We believe exceptional interiors are not decorated. They are thoughtfully
            composed.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-x-10 gap-y-8 border-t border-border pt-10 md:grid-cols-3 lg:ml-[33%]">
          {pillars.map((p, i) => (
            <Reveal key={p} delay={i * 0.05}>
              <p className="font-display text-3xl">{p}.</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
