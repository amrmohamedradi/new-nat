import Image from "next/image";
import type { CaseStudy } from "@/data/caseStudies";
import type { ServiceAccent } from "@/data/services";
import type { Locale } from "@/lib/i18n";

const accentSurface: Record<ServiceAccent, string> = { butter: "bg-butter", lime: "bg-lime", sky: "bg-sky", lilac: "bg-lilac" };

/**
 * A case study's cover: the project photo when `thumbnail.src` is set, otherwise a typeset
 * stationery sheet built from `cover` (decorative, so it is hidden from screen readers).
 */
export function CaseCover({
  study,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  locale = "en",
}: {
  study: CaseStudy;
  priority?: boolean;
  sizes?: string;
  locale?: Locale;
}) {
  if (study.thumbnail?.src) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-paper">
        <Image src={study.thumbnail.src} alt={study.thumbnail.alt} fill sizes={sizes} preload={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={`@container/cover relative aspect-[4/3] overflow-hidden rounded-[1.75rem] ${accentSurface[study.cover.accent]}`}>
      <div className="absolute inset-0 flex flex-col justify-between p-[7cqw]">
      <div className="flex justify-between gap-4 border-b border-ink/20 pb-[2.5cqw] text-[clamp(10px,3.2cqw,13px)] text-ink-soft">
        <span>{study.industry}</span>
        <span>{study.duration}</span>
      </div>
      <p className="font-display text-[clamp(1.6rem,12cqw,4.5rem)] leading-[0.95] font-light tracking-tight text-balance text-ink">{study.cover.headline}</p>
      <div className="flex items-end justify-between gap-4 border-t border-ink/20 pt-[2.5cqw]">
        <p className="max-w-[60%] text-[clamp(10px,3.2cqw,13px)] leading-snug text-ink-soft">{study.cover.caption}</p>
        <span className="font-display text-[clamp(1.2rem,8cqw,2.5rem)] leading-none font-light text-ink">{locale === "ar" ? "أب" : "Aa"}</span>
      </div>
      </div>
    </div>
  );
}
