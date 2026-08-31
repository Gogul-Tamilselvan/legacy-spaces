import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";
import { projects } from "@/data/projects";

const title = "Services — Interiors, Villas & Commercial | Aadesh Interiors";
const description =
  "Residential interiors, luxury villas, apartments, offices, space planning, 3D visualisation and turnkey delivery from one accountable studio.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const detail = [
  "Whole-home interiors resolved from plan to final styling.",
  "Large private residences where architecture and interior are designed as one.",
  "Compact plans reworked for light, storage and calm.",
  "Environments that carry a brand without shouting it.",
  "Workplaces built around how a team actually works.",
  "Zoning, circulation and proportion, settled before finishes.",
  "Photoreal visualisation so decisions are made with confidence.",
  "Furniture, fabric, stone and hardware selected as one palette.",
  "One studio accountable from first drawing to handover.",
  "Site coordination, programme and quality control.",
];

function ServicesPage() {
  const [active, setActive] = useState(0);

  return (
    <>
      <Navigation overHero />
      <main>
        {/* Ink masthead */}
        <section className="bg-ink px-6 pb-20 pt-36 text-on-ink md:px-10 md:pb-28 md:pt-48">
          <div className="mx-auto max-w-[1600px]">
            <SectionLabel className="text-on-ink-muted">Capability</SectionLabel>
            <Reveal mask className="mt-10">
              <h1 className="display max-w-5xl text-[clamp(2.5rem,8vw,7rem)]">
                Ten disciplines, one studio.
              </h1>
            </Reveal>
          </div>
        </section>

        {/* Sticky plate left, index right */}
        <section className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-16 lg:grid-cols-[38%_1fr]">
            <div className="hidden lg:block">
              <div className="sticky top-32">
                <div className="relative overflow-hidden">
                  {projects.map((p, i) => (
                    <img
                      key={p.slug}
                      src={p.heroImage}
                      alt=""
                      aria-hidden
                      width={1600}
                      height={1100}
                      loading="lazy"
                      className={`h-[58vh] w-full object-cover transition-opacity duration-[900ms] ${
                        active % projects.length === i
                          ? "opacity-100"
                          : "absolute inset-0 opacity-0"
                      }`}
                    />
                  ))}
                </div>
                <p className="label mt-4 text-muted-foreground">
                  {String(active + 1).padStart(2, "0")} — {studio.services[active]}
                </p>
              </div>
            </div>

            <ol className="border-t border-border">
              {studio.services.map((s, i) => (
                <li key={s} className="border-b border-border">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group grid w-full grid-cols-[3rem_1fr] items-start gap-x-4 py-8 text-left transition-[padding] duration-700 hover:pl-3 md:py-10"
                  >
                    <span
                      className={`label pt-2 transition-colors duration-500 ${
                        active === i ? "text-bronze" : "text-muted-foreground"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[clamp(1.5rem,3.4vw,2.75rem)] leading-none">
                        {s}
                      </span>
                      <span className="mt-4 block max-w-md text-sm leading-relaxed text-muted-foreground">
                        {detail[i % detail.length]}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Closing band */}
        <section className="border-t border-border px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="display max-w-2xl text-[clamp(1.75rem,4vw,3.5rem)]">
              Not sure which of these your project needs?
            </p>
            <Link to="/contact" className="label rule-link shrink-0">
              Speak with the studio
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
