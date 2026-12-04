import type { Metadata } from "next";
import { ArabicNavbar } from "@/components/ar/ArabicNavbar";
import { ArabicHero } from "@/components/ar/ArabicHero";
import { ArabicAbout } from "@/components/ar/ArabicAbout";
import { ArabicServices } from "@/components/ar/ArabicServices";
import { ArabicWorkPreview } from "@/components/ar/ArabicWorkPreview";
import { ArabicFaq } from "@/components/ar/ArabicFaq";
import { ArabicContact } from "@/components/ar/ArabicContact";
import { ArabicFooter } from "@/components/ar/ArabicFooter";
import { site } from "@/data/site";

const title = "Nat. | التسويق وبناء العلامات";
const description = "استراتيجية العلامة، والحضور الرقمي، والهوية والتغليف، وفعاليات العلامات، للعلامات الشخصية والأعمال المستعدة للظهور.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar" } },
  openGraph: { type: "website", siteName: site.name, locale: "ar_AR", url: "/ar", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function ArabicPage() {
  return <div lang="ar" dir="rtl" className="arabic-page">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-cream">انتقل إلى المحتوى</a>
    <ArabicNavbar />
    <main id="main" tabIndex={-1} className="page-sheet relative z-10 bg-cream outline-none">
      <ArabicHero /><ArabicAbout /><ArabicServices /><ArabicWorkPreview /><ArabicFaq /><ArabicContact />
    </main>
    <ArabicFooter />
  </div>;
}
