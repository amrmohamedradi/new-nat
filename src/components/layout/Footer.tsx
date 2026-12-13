import Image from "next/image";
import { CopyrightYear } from "./CopyrightYear";
import { ArrowUp, Mail } from "lucide-react";
import { SignatureWrite } from "@/components/ui/SignatureWrite";
import { site } from "@/data/site";
import { BookCallLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";
import { FooterCurtain } from "./FooterCurtain";
import { InstagramIcon } from "./InstagramIcon";

/**
 * The letter's last page. On large screens the page lifts off it like a curtain (see
 * .footer-curtain in globals.css); the closing line ends with the final "Nat." signature.
 */
export function Footer({ locale = "en", onOtherPage = false }: { locale?: Locale; onOtherPage?: boolean }) {
  const c = getCopy(locale);
  // On the home page links are in-page anchors; elsewhere they lead back to the home page.
  const prefix = onOtherPage ? c.home : "";
  return (
    <FooterCurtain className="footer-curtain relative isolate overflow-hidden bg-ink text-cream [&_:focus-visible]:outline-cream">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-8 sm:pt-28">
        {/* Closing line */}
        <p className="max-w-5xl font-display text-[clamp(2.4rem,6.4vw,6rem)] leading-[1.02] font-light tracking-tight text-balance">
          {c.ui.footerLead}{" "}
          <SignatureWrite className="font-script font-normal text-pink">Nat.</SignatureWrite>
        </p>

        <div className="mt-14 grid gap-12 border-t border-cream/15 pt-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <a href={onOtherPage ? c.home : "#home"} className="inline-block rounded-md">
              <Image
                src="/brand/logo-white.svg"
                alt={c.ui.logoAlt}
                width={1224}
                height={728}
                unoptimized
                className="h-14 w-auto sm:h-16"
              />
            </a>
            <div className="mt-8">
            <BookCallLink variant="onInk" fromOtherPage={onOtherPage} locale={locale} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-16 lg:col-span-6">
            <nav aria-label={c.ui.footerNav}>
              <p className="text-[0.7rem] font-medium tracking-[0.22em] text-cream/65 uppercase">{c.ui.explore}</p>
              <ul className="mt-4 flex flex-col">
                {[...c.site.nav, c.site.contactLink].map((item) => (
                  <li key={item.href}>
                    <a
                      href={`${prefix}${item.href}`}
                      className="group inline-flex h-11 items-center font-display text-lg text-cream/85 transition-colors hover:text-butter"
                    >
                      <span className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="text-[0.7rem] font-medium tracking-[0.22em] text-cream/65 uppercase">{c.ui.follow}</p>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 max-w-full items-center gap-2 text-cream/85 transition-colors hover:text-butter"
              >
                <InstagramIcon aria-hidden="true" className="size-4 shrink-0" />
                <span dir="ltr" className="min-w-0 break-words">{site.instagram.handle}</span>
                <span className="sr-only">{c.ui.instagramNewTab}</span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-11 max-w-full items-center gap-2 text-cream/85 transition-colors hover:text-butter"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                <span dir="ltr" className="whitespace-nowrap text-[clamp(0.875rem,0.8rem+0.3vw,1rem)]">{site.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-cream/15 pt-6 text-sm text-cream/60 sm:mt-24">
          <p>
            © <CopyrightYear /> {c.ui.rights}
          </p>
          <a
            href={onOtherPage ? "#main" : "#home"}
            aria-label={c.ui.backToTop}
            className="group grid size-12 shrink-0 place-items-center rounded-full ring-1 ring-cream/25 transition-[background-color,color,box-shadow] duration-300 ease-(--ease-out-quart) hover:bg-cream hover:text-ink hover:ring-cream"
          >
            <ArrowUp
              aria-hidden="true"
              className="size-4 transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </FooterCurtain>
  );
}
