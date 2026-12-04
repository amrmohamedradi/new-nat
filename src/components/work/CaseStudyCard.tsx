import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DemoBadge } from "@/components/ui/Demo";
import type { CaseStudy } from "@/data/caseStudies";
import { CaseCover } from "./CaseCover";
import { caseStudyPath, getCopy, serviceLabel, type Locale } from "@/lib/i18n";

/** Reusable case study card: cover, context, headline result and a link to the full story. */
export function CaseStudyCard({ study, headingLevel: H = "h3", locale = "en" }: { study: CaseStudy; headingLevel?: "h2" | "h3"; locale?: Locale }) {
  const c = getCopy(locale);
  const lead = study.results[0];
  return (
    <article className="group/case relative flex h-full flex-col">
      <div className="transition-transform duration-500 ease-(--ease-out-expo) group-hover/case:-translate-y-1">
        <CaseCover study={study} locale={locale} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-soft">
        {study.demo ? <DemoBadge label={c.ui.demoProject} /> : null}
        <span>
          {study.client} <span aria-hidden="true">·</span> {study.industry}
        </span>
      </div>
      <H className="mt-3 font-display text-2xl leading-tight font-semibold tracking-tight text-balance text-ink">
        <Link href={caseStudyPath(locale, study.slug)} className="rounded-sm after:absolute after:inset-0 after:content-['']">
          {study.title}
        </Link>
      </H>
      <p className="mt-3 text-base leading-relaxed text-ink-soft">{study.summary}</p>
      {lead ? (
        <p className="mt-5 flex items-baseline gap-3 border-t border-ink/15 pt-4">
          <span dir="ltr" className="font-display text-3xl leading-none font-light tracking-tight text-ink">{lead.value}</span>
          <span className="text-sm leading-snug text-ink-soft">
            {lead.label}
            {study.demo ? <span className="ms-1.5 text-pink-deep">{c.ui.illustrativeInline}</span> : null}
          </span>
        </p>
      ) : null}
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={c.ui.servicesDelivered}>
        {study.services.map((s) => (
          <li key={s} className="rounded-full px-3 py-1 text-xs text-ink ring-1 ring-ink/20">
            {serviceLabel(locale, s)}
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-ink">
        {c.ui.readCaseStudy}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/case:translate-x-0.5 group-hover/case:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/case:-translate-x-0.5" />
      </span>
    </article>
  );
}
