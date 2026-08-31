import { Link } from "@tanstack/react-router";
import { useGsap, EASE } from "@/lib/motion";
import { studio } from "@/data/studio";
import heroInterior from "@/assets/hero-interior.jpg";
import portrait from "@/assets/portrait-designer.jpg";

export function Hero() {
  const scope = useGsap(({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: EASE } });
    tl.fromTo(
      "[data-hero-image]",
      { scale: 1.06, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8 },
    )
      .fromTo(
        "[data-hero-line]",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.09 },
        "-=1.25",
      )
      .fromTo(
        "[data-hero-portrait]",
        { opacity: 0, y: 40, clipPath: "inset(0 0 12% 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.4 },
        "-=0.9",
      )
      .fromTo(
        "[data-hero-meta]",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
        "-=0.8",
      )
      .fromTo(
        "[data-hero-cta]",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
        "-=0.4",
      );
  });

  return (
    <section
      ref={scope as React.RefObject<HTMLDivElement>}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-on-ink"
    >
      <img
        data-hero-image
        src={heroInterior}
        alt="Contemporary living room with travertine wall at dusk"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/45" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1600px] grid-cols-12 items-end gap-y-10 px-6 pb-14 pt-32 md:px-10 md:pb-20">
        <div className="col-span-12 lg:col-span-7">
          <div data-hero-meta className="label mb-8 text-on-ink-muted">
            Interior Design · Architectural Spaces
          </div>

          <h1 className="display text-[clamp(4.5rem,15vw,13rem)]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                {studio.designer.name}
                <span className="sr-only">
                  {" "}
                  — interior design studio for residences, villas and commercial spaces
                </span>
              </span>
            </span>
          </h1>

          <div data-hero-meta className="mt-6 max-w-md">
            <p className="label text-on-ink-muted">{studio.designer.role}</p>
            <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">
              Transforming architecture, material and light into spaces that feel
              timeless.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Link
              data-hero-cta
              to="/projects"
              className="label border border-on-ink/40 px-7 py-4 transition-colors duration-500 hover:bg-on-ink hover:text-ink"
            >
              Explore Our Work
            </Link>
            <Link data-hero-cta to="/" hash="contact" className="label rule-link">
              Start a Conversation
            </Link>
          </div>
        </div>

        {/* Portrait composed into the layout, overlapping the type column */}
        <div className="col-span-12 lg:col-span-5 lg:-mb-20 lg:pl-10">
          <div data-hero-portrait className="relative ml-auto w-[62%] max-w-[380px] lg:w-full">
            <img
              src={portrait}
              alt={`${studio.designer.name}, ${studio.designer.role}`}
              width={1024}
              height={1408}
              className="w-full object-cover grayscale-[0.15]"
            />
            <p className="label vertical-label absolute -left-8 top-0 hidden text-on-ink-muted lg:block">
              {studio.designer.line}
            </p>
          </div>
        </div>
      </div>

      <span className="label absolute bottom-6 right-6 hidden text-on-ink-muted md:block md:right-10">
        Scroll
      </span>
    </section>
  );
}
