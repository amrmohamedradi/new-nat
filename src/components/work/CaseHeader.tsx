import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookCallLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";

/** Slim header for pages outside the one-page home: logo, way back, and the main action. */
export function CaseHeader({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-md">
      <nav aria-label={c.ui.primaryNav} className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-8">
        <Link href={c.home} className="-ms-1 shrink-0 rounded-md p-1">
          <Image src="/brand/logo.svg" alt={c.ui.logoHomeAlt} width={1224} height={728} unoptimized loading="eager" className="h-9 w-auto sm:h-10" />
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`${c.home}#work`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink hover:bg-paper max-sm:hidden">
            <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            {c.ui.allCaseStudies}
          </Link>
          <BookCallLink short fromOtherPage locale={locale} className="max-sm:min-h-11 max-sm:px-4 max-sm:text-sm" />
        </div>
      </nav>
    </header>
  );
}
