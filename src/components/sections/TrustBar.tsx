import Image from "next/image";
import { DemoBadge, DemoNote } from "@/components/ui/Demo";
import { getCopy, type Locale } from "@/lib/i18n";

/** Headline numbers and client logos, straight after the hero. Every demo item is labelled. */
export function TrustBar({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { trust } = c;
  const visibleStats = trust.stats;
  const visibleLogos = trust.logos;
  const anyDemo = [...visibleStats, ...visibleLogos].some((item) => item.demo);
  return (
    <section aria-labelledby="trust-title" className="px-4 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-t border-ink/15 pt-8 md:flex-row md:items-end md:justify-between">
          <h2 id="trust-title" className="max-w-md font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
            {trust.heading}
          </h2>
          {anyDemo ? <DemoNote className="md:max-w-md">{trust.demoNote}</DemoNote> : null}
        </div>

        {visibleStats.length ? (
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {visibleStats.map((stat) => (
              <div key={stat.id} className="flex flex-col border-l border-ink/15 pl-5">
                <dt className="order-2 mt-2 text-sm leading-snug text-ink-soft">{stat.label}</dt>
                <dd className="order-1 flex items-start gap-2 font-display text-[clamp(2.6rem,6vw,4rem)] leading-none font-light tracking-tight text-ink">
                  <span dir="ltr">{stat.value}</span>
                  {stat.demo ? <DemoBadge label={c.ui.sample} className="mt-1" /> : null}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {visibleLogos.length ? (
          <div className="mt-14">
            <p className="text-sm font-medium text-ink">{trust.logosLabel}</p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {visibleLogos.map((logo) => {
                const content = logo.logo ? (
                  <Image src={logo.logo} alt={logo.name} width={160} height={64} className="h-10 w-auto object-contain" />
                ) : (
                  <span className="text-sm text-ink-soft">{logo.name}</span>
                );
                return (
                  <li
                    key={logo.id}
                    className={`relative flex h-20 items-center sm:h-24 justify-center rounded-2xl px-4 ${logo.logo ? "bg-paper" : "border border-dashed border-ink/30"}`}
                  >
                    {logo.url ? (
                      <a href={logo.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-md">
                        {content}
                        <span className="sr-only">{c.ui.newTab}</span>
                      </a>
                    ) : (
                      content
                    )}
                    {logo.demo ? <DemoBadge label={c.ui.placeholder} className="absolute top-2 end-2" /> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
