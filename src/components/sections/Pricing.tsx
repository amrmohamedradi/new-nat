import { Check } from "lucide-react";
import { BookCallLink, InquiryLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";

function columns(count: number) {
  if (count >= 4) return "md:grid-cols-2 xl:grid-cols-4";
  if (count === 3) return "lg:grid-cols-3";
  return "md:grid-cols-2";
}

/** Engagement models. Prices show only when pricing.showPrices is on and a model has one. */
export function Pricing({ locale = "en" }: { locale?: Locale }) {
  const { pricing } = getCopy(locale);
  const visibleModels = pricing.models;
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="pricing-title" className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-medium tracking-tight text-balance text-ink md:col-span-7">
            {pricing.heading}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-ink-soft md:col-span-5">{pricing.intro}</p>
        </div>
        <ul className={`mt-12 grid gap-5 ${columns(visibleModels.length)}`}>
          {visibleModels.map((model) => {
            const price = pricing.showPrices && model.price ? model.price : pricing.priceFallback;
            return (
              <li key={model.id}>
                <article
                  aria-labelledby={`model-${model.id}`}
                  className={`flex h-full flex-col rounded-[1.75rem] p-7 sm:p-8 ${model.featured ? "bg-ink text-cream" : "bg-paper text-ink"}`}
                >
                  <h3 id={`model-${model.id}`} className="font-display text-2xl leading-tight font-semibold tracking-tight text-balance">
                    {model.name}
                  </h3>
                  <p className={`mt-3 text-base leading-relaxed ${model.featured ? "text-cream/80" : "text-ink-soft"}`}>{model.description}</p>
                  <p className={`mt-6 border-t pt-5 ${model.featured ? "border-cream/20" : "border-ink/15"}`}>
                    <span className="font-display text-3xl font-light tracking-tight">{price}</span>
                    <span className={`ms-2 text-sm ${model.featured ? "text-cream/75" : "text-ink-soft"}`}>{model.billing}</span>
                  </p>
                  <ul className="mt-5 grid gap-2.5 text-[0.95rem]">
                    {model.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check aria-hidden="true" className={`mt-1 size-4 shrink-0 ${model.featured ? "text-butter" : "text-pink-deep"}`} strokeWidth={2.25} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    {model.featured ? (
                      <BookCallLink variant="onInk" className="w-full" serviceId={model.serviceId} locale={locale} />
                    ) : (
                      <InquiryLink label={model.cta} className="w-full" serviceId={model.serviceId} locale={locale} />
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-soft">{pricing.note}</p>
      </div>
    </section>
  );
}
