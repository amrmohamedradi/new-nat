import { ArrowRight } from "lucide-react";
import { DemoBadge, DemoNote } from "@/components/ui/Demo";
import { getCopy, type Locale } from "@/lib/i18n";

/** How performance is reported, on an ink sheet. Demo metrics are labelled one by one and as a whole. */
export function Results({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { results } = c;
  const visibleMetrics = results.metrics;
  const anyDemo = visibleMetrics.some((m) => m.demo);
  return (
    <section aria-labelledby="results-title" className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-ink px-6 py-14 text-cream sm:rounded-[2.5rem] sm:px-10 sm:py-20 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="results-title" className="max-w-2xl font-display text-[clamp(2.2rem,5.2vw,4rem)] leading-[1.04] font-light tracking-tight text-balance lg:col-span-7">
            {results.heading}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-cream/80 lg:col-span-5">{results.intro}</p>
        </div>
        {anyDemo ? <DemoNote tone="cream" className="mt-8">{results.demoNote}</DemoNote> : null}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] bg-cream/15 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMetrics.map((metric) => (
            <div key={metric.id} className="flex flex-col bg-ink p-6 sm:p-8">
              <dt className="order-2 mt-3 font-medium text-cream">{metric.label}</dt>
              <dd className="order-1 flex items-start justify-between gap-3">
                <span className="font-display text-[clamp(2.6rem,5vw,3.75rem)] leading-none font-light tracking-tight" dir="ltr">{metric.value}</span>
                {metric.demo ? <DemoBadge label={c.ui.illustrative} tone="cream" /> : null}
              </dd>
              {metric.from && metric.to ? (
                <dd className="order-3 mt-3 flex items-center gap-2 text-sm text-cream/75">
                  <span className="sr-only">{c.ui.from}</span>
                  {metric.from}
                  <ArrowRight aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
                  <span className="sr-only">{c.ui.to}</span>
                  {metric.to}
                </dd>
              ) : null}
              <dd className="order-4 mt-2 text-sm leading-relaxed text-cream/70">{metric.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
