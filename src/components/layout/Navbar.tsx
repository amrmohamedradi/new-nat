"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LinkButton } from "@/components/ui/Button";
import { BookCallLink } from "@/components/ui/CtaLinks";
import { getCopy, type Locale } from "@/lib/i18n";
import { site } from "@/data/site";
import { INQUIRY_ANCHOR, selectStart } from "@/lib/select-service";
import { InstagramIcon } from "./InstagramIcon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Fixed top bar: transparent over the hero, translucent cream once scrolled. It slides away
 * while you read downward and returns the moment you scroll up (never near the top, while the
 * menu is open, or while keyboard focus is inside it). Mobile opens a full-width sheet.
 */
export function Navbar({ locale = "en" }: { locale?: Locale }) {
  const c = getCopy(locale);
  const navItems = c.site.nav;
  const rtl = c.dir === "rtl";
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Reading progress: a pink line under the bar fills as the page scrolls (a direct mapping, not decoration).
  useGSAP(() => {
    gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? true : 0.3 } },
    );
  });

  // Scrolled state, plus scroll direction for tucking the bar away while reading down.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y < 160) setTucked(false);
      else if (y > lastY + 8) setTucked(true);
      else if (y < lastY - 8) setTucked(false);
      if (Math.abs(y - lastY) > 8) lastY = y;
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Active section: whichever section crosses the middle band of the viewport.
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [navItems]);

  // While the sheet is open: lock scroll, make the page behind it inert, close on Escape, move focus into it.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const behind = document.querySelectorAll("main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    sheetRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const controls = Array.from(headerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)") ?? [])
          .filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    // Close if the viewport grows past the mobile breakpoint.
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (!mq.matches) return;
      setOpen(false);
      headerRef.current?.querySelector<HTMLElement>("nav a")?.focus();
    };

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      behind.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Sheet links: release the scroll lock first, then scroll — a plain anchor jump
  // can be swallowed while body overflow is still hidden.
  function goTo(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    document.body.style.removeProperty("overflow");
    setOpen(false);
    requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      history.replaceState(null, "", href);
    });
  }

  const solid = scrolled || open;
  const compact = scrolled && !open;
  const hidden = tucked && !open;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 ${compact ? "[--nav-height:4rem]" : "[--nav-height:4.5rem] sm:[--nav-height:5rem]"} transition-[background-color,border-color,backdrop-filter,translate] duration-500 ease-(--ease-out-quart) ${
        solid
          ? "border-b border-ink/10 bg-cream/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      } ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""}`}
    >
      <nav
        aria-label={c.ui.primaryNav}
        className="@container/navigation mx-auto flex h-(--nav-height) max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-300 ease-(--ease-out-quart) sm:px-8 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
      >
        <a href="#home" className="-ms-1 w-fit shrink-0 rounded-md p-1" onClick={(event) => { if (open) goTo(event, "#home"); }}>
          <Image
            src="/brand/logo.svg"
            alt={c.ui.logoAlt}
            width={1224}
            height={728}
            unoptimized
            loading="eager"
            className="h-10 w-auto sm:h-11"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex md:justify-self-center">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative flex h-11 items-center rounded-full px-3 font-display text-[0.95rem] tracking-wide transition-colors duration-300 lg:px-4 ${
                    isActive ? "bg-paper text-ink" : "text-ink-soft hover:bg-paper/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-end gap-2 md:justify-self-end">
          <a href={c.ui.language.href} lang={c.ui.language.lang} className="rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-paper" aria-label={c.ui.language.ariaLabel}>{c.ui.language.label}</a>
          <BookCallLink
            short
            locale={locale}
            className={`@max-xs/navigation:max-md:hidden max-md:min-h-11 max-md:px-4 max-md:text-sm ${open ? "max-md:hidden" : ""}`}
          />

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.ui.closeMenu : c.ui.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="relative -me-2 grid size-12 place-items-center rounded-full transition-colors hover:bg-ink/5 md:hidden"
          >
            {/* Two-line burger that folds into an × */}
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-ink transition-transform duration-500 ease-(--ease-out-expo) ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] rounded-full bg-ink transition-[transform,width] duration-500 ease-(--ease-out-expo) ${
                  open ? "top-1/2 w-full -translate-y-1/2 -rotate-45" : "bottom-0 w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <span
        ref={progressRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 scale-x-0 bg-pink ${rtl ? "origin-right" : "origin-left"}`}
      />

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        ref={sheetRef}
        hidden={!open}
        className="h-[calc(100dvh_-_var(--nav-height))] overflow-y-auto border-t border-ink/10 bg-cream motion-safe:animate-[nat-sheet-open_0.5s_var(--ease-out-expo)_both] md:hidden"
      >
        <div className="flex min-h-full flex-col px-4 pt-8 pb-10">
          <ul className="flex flex-col">
            {navItems.map((item, i) => {
              const isActive = active === item.href.slice(1);
              return (
                <li
                  key={item.href}
                  className="motion-safe:animate-[nat-sheet-in_0.7s_var(--ease-out-expo)_both] border-b border-ink/10"
                  style={{ animationDelay: `${60 + i * 70}ms` }}
                >
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => goTo(e, item.href)}
                    className={`group grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-5 ${isActive ? "text-pink-deep" : "text-ink"}`}
                  >
                    <span className={`min-w-0 break-words font-display text-[clamp(2rem,11vw,3.5rem)] font-light tracking-tight ${rtl ? "leading-[1.4]" : "leading-none"}`}>
                      {item.label}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto flex flex-col gap-6 pt-12">
            <p className="font-display text-2xl leading-snug font-light text-ink-soft">
              {c.site.tagline}{" "}
              <span dir="ltr" className="inline-block font-script text-4xl leading-none font-normal text-pink">Nat.</span>
            </p>
            {site.cta.bookingUrl ? (
              <BookCallLink className="w-full" locale={locale} />
            ) : (
              <LinkButton
                href={`#${INQUIRY_ANCHOR}`}
                onClick={(e) => {
                  selectStart("call");
                  goTo(e, `#${INQUIRY_ANCHOR}`);
                }}
                className="w-full"
              >
                <CalendarCheck aria-hidden="true" className="size-4" />
                {c.site.cta.primary.label}
              </LinkButton>
            )}
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 self-start text-sm text-ink-soft underline decoration-ink/20 underline-offset-4 hover:text-pink-deep hover:decoration-pink-deep"
            >
              <InstagramIcon aria-hidden="true" className="size-4" />
              <span dir="ltr">{site.instagram.handle}</span>
              <span className="sr-only">{c.ui.instagramNewTab}</span>
            </a>
          </div>
        </div>
      </div>

    </header>
  );
}
