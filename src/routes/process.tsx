import { createFileRoute, Link } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";
import { projects } from "@/data/projects";
import detailMaterials from "@/assets/detail-materials.jpg";
import detailSite from "@/assets/detail-site.jpg";

const title = "Process — From Consultation to Final Reveal | Aadesh Interiors";
const description =
  "Six chapters: consultation, concept, design development, 3D visualisation, execution and final reveal — how the studio delivers a finished interior.";

export const Route = createFileRoute("/process")({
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
  component: ProcessPage,
});

const images = [
  projects[0]!.heroImage,
  detailMaterials,
  projects[3]!.heroImage,
  projects[2]!.heroImage,
  detailSite,
  projects[4]!.heroImage,
];

function ProcessPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className="px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
          <div className="mx-auto max-w-[1600px]">
            <SectionLabel>Method</SectionLabel>
            <Reveal mask className="mt-10">
              <h1 className="display max-w-4xl text-[clamp(2.5rem,8vw,7rem)]">
                Six chapters, in order.
              </h1>
            </Reveal>
            <Reveal className="mt-10 max-w-lg">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Nothing is improvised on site. Each stage closes before the next begins,
                so decisions are made once and made properly.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Alternating full-bleed bands */}
        {studio.process.map((s, i) => {
          const flip = i % 2 === 1;
          const dark = i % 3 === 2;
          return (
            <section
              key={s.no}
              className={`border-t border-border ${dark ? "bg-ink text-on-ink" : ""}`}
            >
              <div
                className={`mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-y-8 lg:grid-cols-2 ${
                  flip ? "lg:[&>figure]:order-2" : ""
                }`}
              >
                <figure className="relative overflow-hidden">
                  <img
                    src={images[i]}
                    alt=""
                    aria-hidden
                    width={1600}
                    height={1100}
                    loading="lazy"
                    className="h-[46vh] w-full object-cover lg:h-[74vh]"
                  />
                </figure>

                <div className="px-6 pb-16 lg:px-16 lg:py-24">
                  <span className="display block text-[clamp(3rem,10vw,8rem)] leading-none text-bronze">
                    {s.no}
                  </span>
                  <Reveal className="mt-6">
                    <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-none">
                      {s.title}
                    </h2>
                  </Reveal>
                  <p
                    className={`mt-6 max-w-md text-sm leading-relaxed ${
                      dark ? "text-on-ink-muted" : "text-muted-foreground"
                    }`}
                  >
                    {s.body}
                  </p>
                </div>
              </div>
            </section>
          );
        })}

        <section className="border-t border-border px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="display max-w-2xl text-[clamp(1.75rem,4vw,3.5rem)]">
              Chapter one starts with a conversation.
            </p>
            <Link to="/contact" className="label rule-link shrink-0">
              Begin an enquiry
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
