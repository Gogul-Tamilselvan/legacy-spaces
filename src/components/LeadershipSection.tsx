import { useGsap } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { studio } from "@/data/studio";
import father from "@/assets/portrait-father.jpg";
import designer from "@/assets/portrait-designer.jpg";
import together from "@/assets/portrait-legacy.jpg";

const concepts = ["Legacy", "Trust", "Experience", "Innovation", "Continuity"];

export function LeadershipSection() {
  const scope = useGsap(({ gsap }) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "[data-leadership]",
        start: "top 70%",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });

    tl.fromTo(
      "[data-lead-a]",
      { yPercent: 8, opacity: 0.15 },
      { yPercent: 0, opacity: 1, duration: 1 },
    )
      .fromTo(
        "[data-lead-line]",
        { scaleY: 0 },
        { scaleY: 1, duration: 1, transformOrigin: "top" },
        "-=0.4",
      )
      .fromTo(
        "[data-lead-b]",
        { yPercent: 12, opacity: 0.15, clipPath: "inset(0 0 40% 0)" },
        { yPercent: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1.2 },
        "-=0.7",
      );
  });

  return (
    <section
      data-leadership
      ref={scope as React.RefObject<HTMLDivElement>}
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal mask>
          <h2 className="display text-[clamp(2rem,6vw,5.5rem)]">
            Experience <span className="text-bronze">×</span> Vision{" "}
            <span className="text-bronze">×</span> Design
          </h2>
        </Reveal>

        <div className="relative mt-20 grid grid-cols-12 gap-y-10">
          <figure data-lead-a className="col-span-8 md:col-span-5">
            <img
              src={father}
              alt={`${studio.founder.name}, founder`}
              width={1024}
              height={1408}
              loading="lazy"
              className="w-full object-cover"
            />
            <figcaption className="label mt-4 text-muted-foreground">
              {studio.founder.name} — Founder
            </figcaption>
          </figure>

          {/* continuity line */}
          <div
            aria-hidden
            data-lead-line
            className="absolute left-1/2 top-[18%] hidden h-[64%] w-px bg-bronze md:block"
          />

          <figure
            data-lead-b
            className="col-span-9 col-start-4 -mt-24 md:col-span-5 md:col-start-7 md:-mt-40"
          >
            <img
              src={designer}
              alt={`${studio.designer.name}, interior designer`}
              width={1024}
              height={1408}
              loading="lazy"
              className="w-full object-cover"
            />
            <figcaption className="label mt-4 text-muted-foreground">
              {studio.designer.name} — {studio.designer.role}
            </figcaption>
          </figure>
        </div>

        <div className="mt-24 grid grid-cols-12 gap-y-12">
          <Reveal className="col-span-12 md:col-span-6">
            <p className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-tight">
              One generation built the foundation. The next is expanding its vision.
            </p>
          </Reveal>
          <div className="col-span-12 flex flex-wrap gap-x-10 gap-y-3 md:col-span-5 md:col-start-8 md:justify-end">
            {concepts.map((c, i) => (
              <Reveal key={c} delay={i * 0.05}>
                <span className="label text-muted-foreground">{c}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal y={40} className="mt-24">
          <img
            src={together}
            alt={`${studio.founder.name} and ${studio.designer.name} on site`}
            width={1408}
            height={1024}
            loading="lazy"
            className="w-full object-cover"
          />
          <p className="label mt-4 text-muted-foreground">
            Fig. 03 — Two generations, on site
          </p>
        </Reveal>
      </div>
    </section>
  );
}
