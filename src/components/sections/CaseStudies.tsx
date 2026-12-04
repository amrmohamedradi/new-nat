import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { DemoNote } from "@/components/ui/Demo";
import { Reveal } from "@/components/ui/Reveal";
import { getCopy, type Locale } from "@/lib/i18n";

/** Home page case study grid. Each card opens /work/[slug]. */
export function CaseStudies({ locale = "en" }: { locale?: Locale }) {
  const { caseStudies: visibleCaseStudies, caseStudiesSection } = getCopy(locale);
  const anyDemo = visibleCaseStudies.some((c) => c.demo);
  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="work-title" className="font-display text-[clamp(2.4rem,6.5vw,5rem)] leading-[1.02] font-medium tracking-tight text-balance text-ink md:col-span-7">
            {caseStudiesSection.heading}
          </h2>
          <div className="md:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-ink-soft">{caseStudiesSection.intro}</p>
          </div>
        </div>
        {anyDemo ? <DemoNote className="mt-8">{caseStudiesSection.demoNote}</DemoNote> : null}
        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {visibleCaseStudies.map((study, i) => (
            <Reveal as="li" key={study.slug} delay={(i % 3) * 90}>
              <CaseStudyCard study={study} locale={locale} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
