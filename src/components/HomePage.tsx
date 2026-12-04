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
import { sectionShown } from "@/lib/content";
import { getCopy, type Locale } from "@/lib/i18n";

/**
 * The one-page site, shared by "/" (English) and "/ar" (Arabic) so both languages always show
 * the same sections in the same order, driven by the same switches in src/data/site.ts.
 * Order follows the visitor's questions: what is it, can I trust it, what exactly, how,
 * proof, cost, doubts, then the ask.
 */
export function HomePage({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-cream"
      >
        {c.ui.skipToContent}
      </a>
      <Navbar locale={locale} />
      <main id="main" tabIndex={-1} className="page-sheet relative z-10 bg-cream outline-none">
        <Hero locale={locale} />
        {sectionShown("trust") && <TrustBar locale={locale} />}
        {sectionShown("services") && <Services locale={locale} />}
        {sectionShown("about") && <About locale={locale} />}
        {sectionShown("process") && <Process locale={locale} />}
        {sectionShown("caseStudies") && <CaseStudies locale={locale} />}
        {sectionShown("results") && <Results locale={locale} />}
        {sectionShown("testimonials") && <Testimonials locale={locale} />}
        {sectionShown("pricing") && <Pricing locale={locale} />}
        {sectionShown("faq") && <Faq locale={locale} />}
        {sectionShown("finalCta") && <FinalCta locale={locale} />}
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
      {sectionShown("stickyMobileCta") && <StickyCta locale={locale} />}
    </>
  );
}
