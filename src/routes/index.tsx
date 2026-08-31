import { createFileRoute } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { DesignerProfile } from "@/components/DesignerProfile";
import { LegacySection } from "@/components/LegacySection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Services } from "@/components/Services";
import { Philosophy } from "@/components/Philosophy";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Achievements } from "@/components/Achievements";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { ContactSection } from "@/components/ContactSection";
import { studio } from "@/data/studio";

const title = "Aadesh Interiors — Legacy, Experience, Contemporary Design";
const description =
  "A family-led interior design studio in India composing residences, villas, offices and hospitality interiors around light, material and proportion.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "InteriorDesignBusiness",
          name: studio.name,
          description,
          telephone: studio.contact.phone,
          email: studio.contact.email,
          address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Navigation overHero />
      <main>
        <h1 className="sr-only">
          {studio.name} — interior design studio for residences, villas and commercial
          spaces
        </h1>
        <Hero />
        <Manifesto />
        <DesignerProfile />
        <LegacySection />
        <LeadershipSection />
        <ProjectShowcase />
        <Services />
        <Philosophy />
        <ProcessTimeline />
        <Achievements />
        <Testimonials />
        <Gallery />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
