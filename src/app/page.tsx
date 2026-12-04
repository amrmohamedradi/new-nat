import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StickyCta } from "@/components/layout/StickyCta";
import { About } from "@/components/sections/About";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ContactSection } from "@/components/sections/ContactSection";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustBar } from "@/components/sections/TrustBar";
import { hero } from "@/data/hero";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { sectionShown } from "@/lib/content";

// Structured data for search engines: only facts that are true today (no ratings or reviews).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: hero.subtitle,
  url: site.url,
  image: `${site.url}${site.heroPhoto.src}`,
  sameAs: [site.instagram.url],
  knowsLanguage: ["en", "ar"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.description } })),
  },
};

// Order follows the visitor's questions: what is it, can I trust it, what exactly, how,
// proof, cost, doubts, then the ask.
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-cream"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="page-sheet relative z-10 bg-cream outline-none">
        <Hero />
        {sectionShown("trust") && <TrustBar />}
        {sectionShown("services") && <Services />}
        {sectionShown("about") && <About />}
        {sectionShown("process") && <Process />}
        {sectionShown("caseStudies") && <CaseStudies />}
        {sectionShown("results") && <Results />}
        {sectionShown("testimonials") && <Testimonials />}
        {sectionShown("pricing") && <Pricing />}
        {sectionShown("faq") && <Faq />}
        {sectionShown("finalCta") && <FinalCta />}
        <ContactSection />
      </main>
      <Footer />
      {sectionShown("stickyMobileCta") && <StickyCta />}
    </>
  );
}
