import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { LegacySection } from "@/components/LegacySection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { Achievements } from "@/components/Achievements";
import { studio } from "@/data/studio";
import portrait from "@/assets/portrait-designer.jpg";
import together from "@/assets/portrait-legacy.jpg";

const title = "About the Studio — Aadesh Interiors";
const description =
  "A family-led interior design practice: three decades of building experience carried forward by a contemporary design eye.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const ledger = [
  ["Founded", "A family practice, second generation in studio"],
  ["Discipline", "Interior architecture, interiors, turnkey delivery"],
  ["Geography", "Chennai and across South India"],
  ["Method", "One studio accountable from first drawing to handover"],
];

function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Split portrait hero — image left, oversized statement right */}
        <section className="grid grid-cols-1 lg:min-h-screen lg:grid-cols-[42%_1fr]">
          <div className="relative h-[60vh] overflow-hidden lg:h-auto">
            <img
              src={portrait}
              alt={`${studio.designer.name}, ${studio.designer.role}`}
              width={1024}
              height={1408}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-end px-6 pb-16 pt-24 md:px-14 md:pb-24 md:pt-40">
            <SectionLabel>The Studio</SectionLabel>
            <Reveal mask className="mt-10">
              <h1 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
                Experience inherited.
                <br />
                Design renewed.
              </h1>
            </Reveal>
            <Reveal className="mt-12 max-w-xl">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {studio.name} is a family-led practice. The founder spent three decades
                learning how buildings are actually made; the next generation brings a
                contemporary interior eye to that knowledge. Every project is drawn,
                detailed and delivered inside one studio.
              </p>
            </Reveal>

            <dl className="mt-16 border-t border-border">
              {ledger.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[7rem_1fr] gap-6 border-b border-border py-5 md:grid-cols-[10rem_1fr]"
                >
                  <dt className="label text-muted-foreground">{k}</dt>
                  <dd className="text-sm leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <LegacySection />
        <LeadershipSection />
        <Achievements />

        <section className="px-6 pb-28 md:px-10 md:pb-44">
          <Reveal y={40}>
            <img
              src={together}
              alt="Two generations of the studio on site"
              width={1408}
              height={1024}
              loading="lazy"
              className="w-full object-cover"
            />
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
