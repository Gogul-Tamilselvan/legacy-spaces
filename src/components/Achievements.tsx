import { useState } from "react";
import { useGsap } from "@/lib/motion";
import { SectionLabel, Reveal } from "@/components/Reveal";
import { studio } from "@/data/studio";

export function Achievements() {
  const [values, setValues] = useState(studio.figures.map(() => 0));

  const scope = useGsap(({ gsap }) => {
    const target = studio.figures.map((f) => f.value);
    const counter = { t: 0 };
    gsap.to(counter, {
      t: 1,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: "[data-figures]", start: "top 80%", once: true },
      onUpdate: () => setValues(target.map((v) => Math.round(v * counter.t))),
    });
  });

  return (
    <section
      ref={scope as React.RefObject<HTMLDivElement>}
      className="border-y border-border px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>By the numbers</SectionLabel>
        </Reveal>

        <dl data-figures className="mt-12 grid grid-cols-2 gap-x-10 gap-y-12 lg:grid-cols-4">
          {studio.figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06}>
              <dt className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none">
                {values[i] || f.value}
                {f.suffix}
              </dt>
              <dd className="label mt-4 text-muted-foreground">{f.label}</dd>
            </Reveal>
          ))}
        </dl>

        <p className="label mt-12 text-muted-foreground/70">
          Placeholder figures — to be replaced with verified studio numbers.
        </p>
      </div>
    </section>
  );
}
