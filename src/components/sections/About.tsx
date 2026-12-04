import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/layout/InstagramIcon";
import { getCopy, type Locale } from "@/lib/i18n";
import { site } from "@/data/site";

/** "Why work with Nat": her introduction on the butter sheet, then the benefits as a numbered list. */
export function About({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { about } = c;
  return (
    <section id="about" aria-labelledby="about-title" className="about-sheet bg-butter px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-12 md:items-start md:gap-16">
          <h2 id="about-title" className="max-w-xl font-display text-[clamp(3rem,7vw,6rem)] leading-[0.98] font-light tracking-tight text-balance text-ink md:col-span-6">
            {about.heading}
          </h2>
          <div className="max-w-xl border-t border-ink/25 pt-6 md:col-span-6 md:mt-3 md:ms-auto">
            <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">{about.intro}</p>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">{about.body}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-ink/40 pb-1 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <InstagramIcon aria-hidden="true" className="size-4 shrink-0" />
              {about.instagramLead}: <span dir="ltr">{site.instagram.handle}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              <span className="sr-only">{c.ui.newTab}</span>
            </a>
          </div>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-9 border-t border-ink/25 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {about.benefits.map((benefit, i) => (
            <li key={benefit.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
              <span aria-hidden="true" className="font-display text-lg leading-7 text-ink-soft tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl leading-7 font-semibold tracking-tight text-ink">{benefit.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-soft">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
