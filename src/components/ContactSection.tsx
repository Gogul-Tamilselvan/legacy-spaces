import { useState } from "react";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";

const fields = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "location", label: "Location", type: "text", required: false },
  { name: "size", label: "Approximate project size", type: "text", required: false },
] as const;

const projectTypes = [
  "Private residence",
  "Villa",
  "Apartment",
  "Commercial",
  "Office",
  "Hospitality",
  "Custom interiors",
];

const budgets = ["Under ₹25L", "₹25L – ₹75L", "₹75L – ₹1.5Cr", "Above ₹1.5Cr", "To be discussed"];

export function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Begin</SectionLabel>
        </Reveal>

        <Reveal mask className="mt-12">
          <h2 className="display max-w-5xl text-[clamp(2.5rem,8vw,7rem)]">
            Let's create something extraordinary.
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-16">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                Whether it is a private residence, a villa, a commercial environment or a
                complete turnkey project, begin the conversation with our studio.
              </p>
            </Reveal>

            {sent ? (
              <p className="mt-14 font-display text-3xl">
                Thank you — we'll be in touch within two working days.
              </p>
            ) : (
              <form
                className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                {fields.map((f) => (
                  <label key={f.name} className="block">
                    <span className="label text-muted-foreground">{f.label}</span>
                    <input
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      className="mt-3 w-full border-0 border-b border-border bg-transparent pb-3 text-base outline-none transition-colors focus:border-bronze"
                    />
                  </label>
                ))}

                <label className="block">
                  <span className="label text-muted-foreground">Project type</span>
                  <select
                    name="projectType"
                    required
                    defaultValue=""
                    className="mt-3 w-full border-0 border-b border-border bg-transparent pb-3 text-base outline-none transition-colors focus:border-bronze"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="label text-muted-foreground">Budget range</span>
                  <select
                    name="budget"
                    defaultValue=""
                    className="mt-3 w-full border-0 border-b border-border bg-transparent pb-3 text-base outline-none transition-colors focus:border-bronze"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>

                <label className="block sm:col-span-2">
                  <span className="label text-muted-foreground">Message</span>
                  <textarea
                    name="message"
                    rows={3}
                    className="mt-3 w-full resize-none border-0 border-b border-border bg-transparent pb-3 text-base outline-none transition-colors focus:border-bronze"
                  />
                </label>

                <button
                  type="submit"
                  className="label mt-4 justify-self-start border border-foreground/30 px-8 py-4 transition-colors duration-500 hover:bg-foreground hover:text-background sm:col-span-2"
                >
                  Start your project
                </button>
              </form>
            )}
          </div>

          <address className="col-span-12 not-italic lg:col-span-4 lg:col-start-9">
            <dl className="space-y-8">
              <div>
                <dt className="label text-muted-foreground">Studio</dt>
                <dd className="mt-2 text-sm leading-relaxed">{studio.contact.address}</dd>
              </div>
              <div>
                <dt className="label text-muted-foreground">Telephone</dt>
                <dd className="mt-2 text-sm">
                  <a href={`tel:${studio.contact.phone}`} className="rule-link">
                    {studio.contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-muted-foreground">Email</dt>
                <dd className="mt-2 text-sm">
                  <a href={`mailto:${studio.contact.email}`} className="rule-link">
                    {studio.contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-muted-foreground">Elsewhere</dt>
                <dd className="mt-2 flex flex-col gap-2 text-sm">
                  <a
                    href={studio.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rule-link w-fit"
                  >
                    Instagram {studio.contact.instagram}
                  </a>
                  <a
                    href={studio.contact.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="rule-link w-fit"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={studio.contact.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="rule-link w-fit"
                  >
                    Google Maps
                  </a>
                </dd>
              </div>
            </dl>
            <p className="label mt-10 text-muted-foreground/70">
              Placeholder contact details — replace before publishing.
            </p>
          </address>
        </div>
      </div>
    </section>
  );
}
