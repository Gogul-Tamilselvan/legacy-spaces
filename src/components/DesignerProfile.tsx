import { useGsap } from "@/lib/motion";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";
import portrait from "@/assets/portrait-designer.jpg";

export function DesignerProfile() {
  const scope = useGsap(({ gsap }) => {
    gsap.to("[data-parallax-portrait]", {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-designer-section]",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section
      id="designer"
      data-designer-section
      ref={scope as React.RefObject<HTMLDivElement>}
      className="scroll-mt-24 px-6 pb-28 md:px-10 md:pb-44"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-y-12">
        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <div className="overflow-hidden">
            <img
              data-parallax-portrait
              src={portrait}
              alt={`${studio.designer.name}, ${studio.designer.role}`}
              width={1024}
              height={1408}
              loading="lazy"
              className="h-[70vh] w-full scale-110 object-cover object-top"
            />
          </div>
          <p className="label mt-4 text-muted-foreground">
            Fig. 01 — {studio.designer.name}, studio, Chennai
          </p>
        </div>

        <div className="col-span-12 md:col-span-6 md:pl-10 lg:col-span-6 lg:col-start-7 lg:pl-0">
          <Reveal>
            <SectionLabel>The Designer</SectionLabel>
          </Reveal>

          <Reveal mask className="mt-8">
            <h2 className="display text-[clamp(3rem,7vw,6rem)]">{studio.designer.name}</h2>
          </Reveal>

          <Reveal className="mt-3">
            <p className="label text-muted-foreground">{studio.designer.role}</p>
          </Reveal>

          <Reveal className="mt-14 max-w-xl">
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
              Designing spaces that balance architectural clarity with the way people
              actually live.
            </p>
          </Reveal>

          <div className="mt-14 grid max-w-xl gap-10 sm:grid-cols-2">
            <Reveal>
              <p className="label text-muted-foreground">Approach</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Every project begins on site, not on a moodboard. Orientation, light and
                circulation are resolved before a single finish is chosen.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="label text-muted-foreground">Expertise</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Residential and hospitality interiors, bespoke joinery, material design
                and turnkey delivery alongside the studio's execution teams.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="label text-muted-foreground">Journey</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Trained in interior architecture, then formed by years on the studio's own
                sites — drawing in the morning, supervising in the afternoon.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="label text-muted-foreground">Philosophy</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Restraint is a decision. A room is finished when nothing further can be
                removed without losing something.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
