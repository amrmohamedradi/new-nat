import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { site } from "@/data/site";
import { getCopy } from "@/lib/i18n";

const c = getCopy("ar");
const title = "Nat. | استراتيجية التسويق والعلامات للعلامات الشخصية والأعمال";
const description = c.hero.subtitle;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar" } },
  openGraph: { type: "website", siteName: site.name, locale: "ar_AR", url: "/ar", title, description },
  twitter: { card: "summary_large_image", title, description },
};

/** The Arabic site: the same page as "/", with Arabic copy from src/data/arabic.ts. */
export default function ArabicPage() {
  return (
    <div lang="ar" dir="rtl" className="arabic-page">
      <HomePage locale="ar" />
    </div>
  );
}
