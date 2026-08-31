import { useState } from "react";
import { useGsap } from "@/lib/motion";
import { SectionLabel, Reveal } from "@/components/Reveal";
import { studio } from "@/data/studio";
import { projects } from "@/data/projects";
import detailSite from "@/assets/detail-site.jpg";
import detailMaterials from "@/assets/detail-materials.jpg";

const stepImages = [
  projects[0]!.heroImage,
  detailMaterials,
  projects[3]!.heroImage,
  projects[2]!.heroImage,
  detailSite,
  projects[4]!.heroImage,
];

export function ProcessTimeline() {
  const [active, setActive] = useState(0);

  const scope = useGsap(({ gsap }) => {
    gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        },
      });
    });

    gsap.fromTo(
      "[data-progress]",
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: "[data-process]",
          start: "top 60%",
          end: "bottom 70%",
          scrub: true,
        },
      },
    );
  });

  return (
    <section
      id="process"
      data-process
      ref={scope as React.RefObject<HTMLDivElement>}
      className="scroll-mt-24 px-6 py-28 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Process</SectionLabel>
        </Reveal>

        <div className="mt-14 grid grid-cols-12 gap-x-0 md:gap-x-10">
          <div className="relative col-span-12 lg:col-span-6">
            <div aria-hidden className="absolute left-0 top-0 h-full w-px bg-border" />
            <div
              aria-hidden
              data-progress
              className="absolute left-0 top-0 h-full w-px bg-bronze"
            />

            {studio.process.map((s, i) => (
              <div
                key={s.no}
                data-step
                className={`border-b border-border py-10 pl-8 transition-opacity duration-700 md:py-14 ${
                  active === i ? "opacity-100" : "opacity-40"
                }`}
              >
                <span className="label text-bronze">{s.no}</span>
                <h3
                  className={`mt-4 font-display leading-none transition-all duration-700 ${
                    active === i
                      ? "text-[clamp(2rem,4.5vw,3.75rem)]"
                      : "text-[clamp(1.75rem,3.6vw,3rem)]"
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-12 hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="sticky top-32 overflow-hidden">
              {stepImages.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  aria-hidden
                  width={1600}
                  height={1100}
                  loading="lazy"
                  className={`h-[62vh] w-full object-cover transition-opacity duration-[900ms] ${
                    active === i ? "opacity-100" : "absolute inset-0 opacity-0"
                  }`}
                />
              ))}
              <p className="label mt-4 text-muted-foreground">
                {studio.process[active]?.no} — {studio.process[active]?.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
