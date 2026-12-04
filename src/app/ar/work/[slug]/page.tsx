import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyArticle } from "@/components/work/CaseStudyArticle";
import { caseStudies } from "@/data/caseStudies";
import { caseStudyPath, getCopy, getLocalizedCaseStudy } from "@/lib/i18n";

// Every case study in the data is listed (Cache Components needs at least one param);
// hidden and demo-off studies render as 404 through getLocalizedCaseStudy.
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ar/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getLocalizedCaseStudy("ar", slug);
  const c = getCopy("ar");
  if (!study) return { title: c.ui.caseNotFound };
  return {
    title: `${study.title}${study.demo ? c.ui.demoTitleSuffix : ""}`,
    description: study.summary,
    alternates: { canonical: caseStudyPath("ar", slug), languages: { en: caseStudyPath("en", slug), ar: caseStudyPath("ar", slug) } },
    // Demo projects should never be indexed as if they were real work.
    robots: study.demo ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", url: caseStudyPath("ar", slug), locale: "ar_AR", title: study.title, description: study.summary },
  };
}

export default async function ArabicCaseStudyPage({ params }: PageProps<"/ar/work/[slug]">) {
  const { slug } = await params;
  const study = getLocalizedCaseStudy("ar", slug);
  if (!study) notFound();
  return (
    <div lang="ar" dir="rtl" className="arabic-page">
      <CaseStudyArticle study={study} locale="ar" />
    </div>
  );
}
