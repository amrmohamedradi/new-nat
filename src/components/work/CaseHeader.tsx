import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookCallLink } from "@/components/ui/CtaLinks";

/** Slim header for pages outside the one-page home: logo, way back, and the main action. */
export function CaseHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-8">
        <Link href="/" className="-ml-1 shrink-0 rounded-md p-1">
          <Image src="/brand/logo.svg" alt="Nat. — marketing with Nat, home" width={1224} height={728} unoptimized loading="eager" className="h-9 w-auto sm:h-10" />
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/#work" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink hover:bg-paper max-sm:hidden">
            <ArrowLeft aria-hidden="true" className="size-4" />
            All case studies
          </Link>
          <BookCallLink short fromOtherPage className="max-sm:min-h-11 max-sm:px-4 max-sm:text-sm" />
        </div>
      </nav>
    </header>
  );
}
