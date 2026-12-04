import Image from "next/image";
import { User } from "lucide-react";
import { DemoBadge, DemoNote } from "@/components/ui/Demo";
import { getCopy, type Locale } from "@/lib/i18n";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
}

/** Client words. Placeholders are labelled on every card; the section hides when nothing is left to show. */
export function Testimonials({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const { testimonialsSection, testimonials: visibleTestimonials } = c;
  if (!visibleTestimonials.length) return null;
  const anyDemo = visibleTestimonials.some((t) => t.demo);
  return (
    <section aria-labelledby="testimonials-title" className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="testimonials-title" className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-medium tracking-tight text-ink">
          {testimonialsSection.heading}
        </h2>
        {anyDemo ? <DemoNote className="mt-6">{testimonialsSection.demoNote}</DemoNote> : null}
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((item) => (
            <li key={item.id}>
              <figure className={`flex h-full flex-col rounded-[1.75rem] p-7 sm:p-8 ${item.demo ? "border border-dashed border-ink/30" : "bg-paper"}`}>
                {item.demo ? <DemoBadge label={c.ui.placeholder} className="self-start" /> : null}
                <blockquote className={`mt-5 font-display text-xl leading-relaxed ${item.demo ? "text-ink-soft" : "text-ink"}`}>
                  <p>{locale === "ar" ? `«${item.quote}»` : `“${item.quote}”`}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-8">
                  {item.photo ? (
                    <Image src={item.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-paper font-display text-base text-ink ring-1 ring-ink/10">
                      {locale === "ar" ? <User className="size-5" strokeWidth={1.6} /> : initials(item.name)}
                    </span>
                  )}
                  <span className="min-w-0 text-sm">
                    <span className="block font-medium text-ink">{item.name}</span>
                    <span className="block text-ink-soft">
                      {item.position}, {item.company}
                    </span>
                  </span>
                  {item.companyLogo ? (
                    <Image src={item.companyLogo} alt={item.company} width={96} height={32} className="ms-auto h-8 w-auto object-contain" />
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
