import { Link } from "@tanstack/react-router";
import { useGsap } from "@/lib/motion";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { projects } from "@/data/projects";
import transition from "@/assets/transition-architecture.jpg";

export function ProjectShowcase() {
  const scope = useGsap(({ gsap }) => {
    const track = document.querySelector<HTMLElement>("[data-project-track]");
    const viewport = document.querySelector<HTMLElement>("[data-project-viewport]");
    if (!track || !viewport) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const distance = () => track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    gsap.to("[data-transition-image]", {
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-transition-slab]",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <div ref={scope as React.RefObject<HTMLDivElement>} id="projects" className="scroll-mt-0">
      {/* Transition slab */}
      <section
        data-transition-slab
        className="relative flex h-[85vh] items-end overflow-hidden bg-ink text-on-ink"
      >
        <img
          data-transition-image
          src={transition}
          alt="Concrete corridor with a shaft of daylight"
          width={1920}
          height={1080}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <SectionLabel className="text-on-ink-muted">Selected Work</SectionLabel>
          <p className="display mt-8 max-w-3xl text-[clamp(2.25rem,6vw,5.5rem)]">
            Spaces with a point of view.
          </p>
        </div>
      </section>

      {/* Horizontal project journey (desktop) / stacked chapters (mobile) */}
      <section
        data-project-viewport
        className="relative overflow-hidden bg-background lg:h-screen"
      >
        <div
          data-project-track
          className="flex flex-col lg:h-screen lg:flex-row lg:flex-nowrap lg:items-center"
        >
          <div className="hidden shrink-0 px-10 lg:block lg:w-[36vw]">
            <SectionLabel>Portfolio</SectionLabel>
            <p className="display mt-6 text-6xl">
              {projects.length} chapters
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Scroll to move through the work. Each project is a chapter — architecture,
              material and light resolved for one specific family or brand.
            </p>
          </div>

          {projects.map((p) => (
            <article
              key={p.slug}
              className="shrink-0 border-t border-border px-6 py-16 lg:w-[62vw] lg:border-none lg:px-10 lg:py-0"
            >
              <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block">
                <div className="flex items-baseline justify-between">
                  <span className="label text-bronze">{p.index}</span>
                  <span className="label text-muted-foreground">{p.year}</span>
                </div>

                <div className="mt-5 overflow-hidden">
                  <img
                    src={p.heroImage}
                    alt={`${p.title}, ${p.location}`}
                    width={1600}
                    height={1100}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] lg:h-[58vh] lg:aspect-auto"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none">
                    <span className="rule-link">{p.title}</span>
                  </h3>
                  <p className="label text-muted-foreground">
                    {p.location} · {p.category}
                  </p>
                </div>
              </Link>
            </article>
          ))}

          <div className="shrink-0 px-6 py-16 lg:w-[26vw] lg:px-10 lg:py-0">
            <Link to="/projects" className="label rule-link">
              View all projects
            </Link>
          </div>
        </div>
      </section>

      <div className="px-6 pb-4 pt-10 md:px-10 lg:hidden">
        <Reveal>
          <Link to="/projects" className="label rule-link">
            View all projects
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
