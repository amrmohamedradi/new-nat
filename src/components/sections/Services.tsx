import { ArrowUpRight, Check } from "lucide-react";
import { SignatureWrite } from "@/components/ui/SignatureWrite";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { NOT_SURE_ID, type ServiceAccent } from "@/data/services";
import { getCopy, type Locale } from "@/lib/i18n";
import { InquireLink, SelectServiceButton } from "./InquireLink";

// Static class names so Tailwind can see them.
const accentSurface: Record<ServiceAccent, string> = {
  butter: "bg-butter",
  lime: "bg-lime",
  sky: "bg-sky",
  lilac: "bg-lilac",
};

/**
 * Services as numbered stationery sheets, one pastel per service. Each card leads with the
 * problem it solves, then what Nat does and what the client receives. Nothing is hover-only.
 */
export function Services({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { services, servicesSection } = c;
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h2
              id="services-title"
              className="font-display text-[clamp(2.4rem,6.5vw,5rem)] leading-[1.02] font-medium tracking-tight text-balance text-ink"
            >
              {servicesSection.heading}{" "}
              {locale === "ar" ? (
                <span className="text-pink-deep">{servicesSection.headingScript}</span>
              ) : (
                <SignatureWrite className="font-script font-normal text-pink">{servicesSection.headingScript}</SignatureWrite>
              )}
            </h2>
          </div>
          <div className="md:col-span-4 md:pb-3">
            <p className="max-w-sm text-base leading-relaxed text-ink-soft md:ml-auto">
              {servicesSection.intro}
            </p>
          </div>
        </div>

        <ol className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-2">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 2) * 90} className="flex">
              <article
                aria-labelledby={`service-${service.id}`}
                className={`flex w-full flex-col rounded-[1.75rem] p-6 sm:rounded-[2.25rem] sm:p-9 ${accentSurface[service.accent]}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span aria-hidden="true" className="font-display text-5xl leading-none font-light tracking-tighter text-ink sm:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-12 place-items-center rounded-full bg-cream/70 text-ink ring-1 ring-ink/10">
                    <ServiceIcon name={service.icon} className="size-5" strokeWidth={1.6} />
                  </span>
                </div>

                <h3 id={`service-${service.id}`} className="mt-8 font-display text-2xl leading-tight font-semibold tracking-tight text-balance text-ink sm:text-[1.9rem]">
                  {service.title}
                </h3>
                <p className="mt-4 border-s-2 border-ink/30 ps-4 font-display text-lg leading-snug text-ink">
                  <span className="sr-only">{c.ui.theProblem}</span>
                  {service.problem}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{service.description}</p>

                <div className="mt-6 border-t border-ink/15 pt-5">
                  <p className="text-sm font-medium text-ink">{c.ui.whatYouGet}</p>
                  <ul className="mt-3 grid gap-2 text-[0.95rem] text-ink sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0" strokeWidth={2.25} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">{c.ui.bestFor}</span>
                  {service.forWho}
                </p>

                <div className="mt-auto pt-7">
                  <InquireLink serviceId={service.id} serviceTitle={service.title} locale={locale} />
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-start gap-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl leading-snug font-light tracking-tight text-ink sm:text-3xl">
            {servicesSection.notSure.lead} <span className="text-ink-soft">{servicesSection.notSure.rest}</span>
          </p>
          <SelectServiceButton serviceId={NOT_SURE_ID} className="shrink-0">
            {servicesSection.notSure.cta}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            />
          </SelectServiceButton>
        </div>
      </div>
    </section>
  );
}
