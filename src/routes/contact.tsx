import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { studio } from "@/data/studio";

const title = "Contact — Start a Project with Aadesh Interiors";
const description =
  "Begin a private residence, villa, apartment, office or turnkey interior project with our family-led studio in Chennai.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <Navigation overHero />
      <main className="bg-ink text-on-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-16 px-6 pb-24 pt-36 md:px-10 md:pt-48 lg:grid-cols-[1fr_46%]">
          {/* Left: statement + details, sticky on desktop */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="label text-on-ink-muted">Enquiry</span>
            <Reveal mask className="mt-8">
              <h1 className="display text-[clamp(2.5rem,7vw,6rem)]">
                Let's begin
                <br />
                the conversation.
              </h1>
            </Reveal>

            <address className="mt-16 grid grid-cols-1 gap-10 not-italic sm:grid-cols-2 lg:mt-24">
              <div>
                <p className="label text-on-ink-muted">Studio</p>
                <p className="mt-3 text-sm leading-relaxed">{studio.contact.address}</p>
              </div>
              <div>
                <p className="label text-on-ink-muted">Direct</p>
                <p className="mt-3 flex flex-col gap-2 text-sm">
                  <a href={`tel:${studio.contact.phone}`} className="rule-link w-fit">
                    {studio.contact.phone}
                  </a>
                  <a href={`mailto:${studio.contact.email}`} className="rule-link w-fit">
                    {studio.contact.email}
                  </a>
                </p>
              </div>
              <div>
                <p className="label text-on-ink-muted">Elsewhere</p>
                <p className="mt-3 flex flex-col gap-2 text-sm">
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
                </p>
              </div>
              <div>
                <p className="label text-on-ink-muted">Response</p>
                <p className="mt-3 text-sm leading-relaxed">
                  We reply to every enquiry within two working days.
                </p>
              </div>
            </address>
          </div>

          {/* Right: the form */}
          <div className="mt-20 border-t border-on-ink/20 pt-14 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-2">
            <EnquiryForm />
            <p className="label mt-12 text-on-ink-muted/70">
              Placeholder contact details — replace before publishing.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
