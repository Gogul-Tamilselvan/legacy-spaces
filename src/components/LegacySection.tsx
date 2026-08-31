import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";
import father from "@/assets/portrait-father.jpg";

export function LegacySection() {
  return (
    <section id="legacy" className="scroll-mt-24 bg-ink py-28 text-on-ink md:py-44">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-y-14 px-6 md:px-10">
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <SectionLabel className="text-on-ink-muted">Our Legacy</SectionLabel>
          </Reveal>

          <Reveal mask className="mt-10 max-w-2xl">
            <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)]">
              Experience built the foundation. A new generation is shaping what comes
              next.
            </h2>
          </Reveal>

          <Reveal className="mt-14 max-w-lg">
            <p className="label text-on-ink-muted">{studio.founder.role}</p>
            <p className="mt-3 font-display text-4xl">{studio.founder.name}</p>
            <p className="label mt-3 text-on-ink-muted">{studio.founder.years}</p>
          </Reveal>

          <div className="mt-14 max-w-lg space-y-6 text-sm leading-relaxed text-on-ink-muted">
            <Reveal>
              <p>
                The practice began with site work — measuring, detailing and standing
                beside carpenters until the joint was right. That habit became the
                studio's standard, and it has not changed since.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p>
                Three decades of residential and commercial work built something that
                cannot be drawn: relationships with craftsmen, suppliers and clients who
                return with their second and third homes.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-display text-2xl leading-snug text-on-ink">
                "Build it as though you will be the one living in it."
              </p>
            </Reveal>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <Reveal y={40}>
            <img
              src={father}
              alt={`${studio.founder.name}, ${studio.founder.role}`}
              width={1024}
              height={1408}
              loading="lazy"
              className="w-full object-cover"
            />
            <p className="label mt-4 text-on-ink-muted">
              Fig. 02 — Founder's portrait, archival
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
