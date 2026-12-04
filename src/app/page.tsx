import { HomePage } from "@/components/HomePage";
import { hero } from "@/data/hero";
import { services } from "@/data/services";
import { site } from "@/data/site";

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

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HomePage locale="en" />
    </>
  );
}
