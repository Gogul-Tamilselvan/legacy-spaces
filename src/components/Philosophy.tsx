import { useGsap } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import philosophy from "@/assets/philosophy-light.jpg";

const responds = [
  "Lifestyle",
  "Personality",
  "Architecture",
  "Functionality",
  "Comfort",
  "Light",
  "Material",
  "Proportion",
];

export function Philosophy() {
  const scope = useGsap(({ gsap }) => {
    gsap.to("[data-philosophy-image]", {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-philosophy]",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section
      data-philosophy
      ref={scope as React.RefObject<HTMLDivElement>}
      className="relative overflow-hidden bg-ink text-on-ink"
    >
      <div className="relative h-[120vh] md:h-[110vh]">
        <img
          data-philosophy-image
          src={philosophy}
          alt="Light falling across a plaster wall and a timber bench"
          width={1600}
          height={1100}
          loading="lazy"
          className="absolute inset-0 h-[115%] w-full object-cover opacity-55"
        />

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 py-28 md:px-10 md:py-40">
          <Reveal mask>
            <h2 className="display text-[clamp(2rem,7vw,6.5rem)]">
              Function <span className="text-bronze">×</span> Beauty{" "}
              <span className="text-bronze">×</span> Life
            </h2>
          </Reveal>

          <div className="grid grid-cols-12 gap-y-10">
            <Reveal className="col-span-12 md:col-span-5">
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight">
                Every project begins with understanding the people who will inhabit it.
              </p>
            </Reveal>
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <ul className="grid grid-cols-2 gap-y-3">
                {responds.map((r, i) => (
                  <Reveal as="li" key={r} delay={i * 0.04}>
                    <span className="label text-on-ink-muted">{r}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
