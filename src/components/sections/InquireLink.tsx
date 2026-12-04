"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { INQUIRY_ANCHOR, selectService } from "@/lib/select-service";
import { getCopy, type Locale } from "@/lib/i18n";

type InquireLinkProps = {
  serviceId: string;
  serviceTitle: string;
  locale?: Locale;
};

/** Jumps to the inquiry form itself (not the section top) and preselects this service there. */
export function InquireLink({ serviceId, serviceTitle, locale = "en" }: InquireLinkProps) {
  return (
    <a
      href={`#${INQUIRY_ANCHOR}`}
      onClick={() => selectService(serviceId)}
      className="group/inquire inline-flex h-12 items-center gap-3 rounded-full py-1 pe-1 ps-5 text-[0.95rem] font-medium text-ink ring-1 ring-ink/60 transition-[background-color,box-shadow] duration-300 ease-(--ease-out-quart) hover:bg-ink hover:text-cream hover:ring-ink active:scale-[0.97]"
    >
      {getCopy(locale).ui.inquire}<span className="sr-only">{getCopy(locale).ui.inquireAbout}{serviceTitle}</span>
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full bg-ink text-cream transition-[background-color,color,transform] duration-500 ease-(--ease-out-expo) group-hover/card:rotate-45 group-hover/inquire:bg-pink group-hover/inquire:text-ink"
      >
        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
      </span>
    </a>
  );
}

type SelectServiceButtonProps = {
  serviceId: string;
  className?: string;
  children: ReactNode;
};

/** A primary pill that jumps to the form with a service (or "not sure yet") already chosen. */
export function SelectServiceButton({ serviceId, className, children }: SelectServiceButtonProps) {
  return (
    <a
      href={`#${INQUIRY_ANCHOR}`}
      onClick={() => selectService(serviceId)}
      className={buttonClasses("primary", className)}
    >
      {children}
    </a>
  );
}
