"use client";

import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { site } from "@/data/site";
import { getCopy, type Locale } from "@/lib/i18n";
import { INQUIRY_ANCHOR, selectService, selectStart } from "@/lib/select-service";

type Variant = "primary" | "ghost" | "onInk";

/**
 * "Book a Free Discovery Call". With site.cta.bookingUrl set it opens the scheduler;
 * otherwise it jumps to the inquiry form with "Book a free discovery call" chosen.
 */
export function BookCallLink({
  variant = "primary",
  short = false,
  className = "",
  serviceId,
  fromOtherPage = false,
  locale = "en",
}: {
  variant?: Variant;
  short?: boolean;
  className?: string;
  serviceId?: string;
  /** On pages other than home: link to the home page form (the start option can't be preset). */
  fromOtherPage?: boolean;
  locale?: Locale;
}) {
  const c = getCopy(locale);
  const { bookingUrl } = site.cta;
  const { primary } = c.site.cta;
  const label = short ? primary.short : primary.label;
  const icon = <CalendarCheck aria-hidden="true" className="size-4 shrink-0" />;
  if (bookingUrl) {
    return (
      <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, className)}>
        {icon}
        {label}
        <span className="sr-only">{c.ui.newTab}</span>
      </a>
    );
  }
  if (fromOtherPage) {
    return (
      <a href={`${c.home}#${INQUIRY_ANCHOR}`} className={buttonClasses(variant, className)}>
        {icon}
        {label}
      </a>
    );
  }
  return (
    <a
      href={`#${INQUIRY_ANCHOR}`}
      onClick={() => {
        selectStart("call");
        if (serviceId) selectService(serviceId);
      }}
      className={buttonClasses(variant, className)}
    >
      {icon}
      {label}
    </a>
  );
}

/** "Send an Inquiry": jumps to the form with "Reply by email first" chosen. */
export function InquiryLink({
  variant = "ghost",
  className = "",
  label,
  serviceId,
  locale = "en",
}: {
  variant?: Variant;
  className?: string;
  label?: string;
  serviceId?: string;
  locale?: Locale;
}) {
  return (
    <a
      href={`#${INQUIRY_ANCHOR}`}
      onClick={() => {
        selectStart("email");
        if (serviceId) selectService(serviceId);
      }}
      className={buttonClasses(variant, className)}
    >
      {label ?? getCopy(locale).site.cta.inquiry.label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
      />
    </a>
  );
}
