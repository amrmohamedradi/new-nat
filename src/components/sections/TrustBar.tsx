import Image from "next/image";
import type { ClientLogo } from "@/data/statistics";
import { DemoBadge, DemoNote } from "@/components/ui/Demo";
import { getCopy, type Locale } from "@/lib/i18n";

/** Headline numbers and a moving banner of client logos, straight after the hero. Every demo item is labelled. */
export function TrustBar({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { trust } = c;
  const visibleStats = trust.stats;
  const visibleLogos = trust.logos;
  const anyDemo = [...visibleStats, ...visibleLogos].some((item) => item.demo);
  // One or two verified stats sit beside the heading instead of in a half-empty grid.
  const compactStats = !anyDemo && visibleStats.length > 0 && visibleStats.length <= 2;
  return (
    <section aria-labelledby="trust-title" className="px-4 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-t border-ink/15 pt-8 md:flex-row md:items-end md:justify-between">
          <h2 id="trust-title" className="max-w-md font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
            {trust.heading}
          </h2>
          {anyDemo ? <DemoNote className="md:max-w-md">{trust.demoNote}</DemoNote> : null}
          {compactStats ? (
            <dl className="flex gap-10">
              {visibleStats.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <dt className="order-2 mt-2 text-sm leading-snug text-ink-soft">{stat.label}</dt>
                  <dd className="order-1 font-display text-[clamp(2.6rem,6vw,4rem)] leading-none font-light tracking-tight text-ink">
                    <span dir="ltr">{stat.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {visibleStats.length && !compactStats ? (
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
            <LogoMarquee logos={visibleLogos} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Logo height in px, scaled by shape so wide wordmarks and square marks look about the same size. */
function logoHeight(logo: ClientLogo) {
  const aspect = logo.width && logo.height ? logo.width / logo.height : 2;
  return Math.round(Math.min(72, Math.max(30, 64 * aspect ** -0.4)) * (logo.scale ?? 1));
}

/**
 * A slow, endless banner of client logos. The list is rendered twice and the track moves by
 * half its width, so the loop is seamless; the copy is hidden from assistive tech.
 * Pauses on hover and focus. With reduced motion it becomes a static, wrapped row.
 */
function LogoMarquee({ logos }: { logos: ClientLogo[] }) {
  const row = (copy: boolean) => (
    <ul className="logo-marquee-row" aria-hidden={copy || undefined}>
      {logos.map((logo) => {
        const h = logoHeight(logo);
        const content = logo.logo ? (
          <Image
            src={logo.logo}
            alt={copy ? "" : logo.name}
            width={logo.width ?? 200}
            height={logo.height ?? 100}
            sizes="320px"
            style={{ height: h, width: "auto" }}
            className="max-w-none object-contain"
          />
        ) : (
          <span className="text-base font-medium whitespace-nowrap text-ink-soft">{logo.name}</span>
        );
        return (
          <li key={logo.id} className="flex h-24 shrink-0 items-center">
            {logo.url && !copy ? (
              <a href={logo.url} target="_blank" rel="noopener noreferrer" className="rounded-md">
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="logo-marquee mt-6" dir="ltr">
      <div className="logo-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
