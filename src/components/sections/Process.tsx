import { BookCallLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";

/** How a project runs: numbered steps joined by a fine ink line, with the call action beside them. */
export function Process({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { workProcess } = c;
  const steps = workProcess.steps;
  return (
    <section id="process" aria-labelledby="process-title" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="@container/process mx-auto grid max-w-7xl gap-12 rounded-[2rem] bg-paper px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:px-14 lg:py-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id="process-title" className="max-w-md font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance text-ink sm:text-5xl">
              {workProcess.heading}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-soft">{workProcess.intro}</p>
            <BookCallLink className="mt-8" locale={locale} />
          </div>
        </div>
        <ol className="lg:col-span-7">
          {steps.map((step, index) => (
            <li key={step.title} className="relative grid grid-cols-[minmax(0,1fr)] gap-4 pb-10 last:pb-0 @min-[17rem]/process:grid-cols-[3rem_minmax(0,1fr)]">
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-14 bottom-2 start-6 hidden w-px bg-ink/20 @min-[17rem]/process:block" />
              )}
              <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-full bg-cream font-display text-lg text-pink-deep ring-1 ring-ink/20">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-2xl leading-tight font-medium tracking-tight text-ink">
                  <span className="sr-only">{c.ui.step(index + 1)}</span>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
