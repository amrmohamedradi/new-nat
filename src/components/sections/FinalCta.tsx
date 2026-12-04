import { BookCallLink, InquiryLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";

/** The closing invitation before the contact form. */
export function FinalCta({ locale = "en" }: { locale?: Locale }) {
  const { finalCta } = getCopy(locale);
  return (
    <section aria-labelledby="final-cta-title" className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2 id="final-cta-title" className="font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.02] font-medium tracking-tight text-balance text-ink">
          {finalCta.heading}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{finalCta.body}</p>
        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <BookCallLink locale={locale} />
          <InquiryLink locale={locale} />
        </div>
      </div>
    </section>
  );
}
