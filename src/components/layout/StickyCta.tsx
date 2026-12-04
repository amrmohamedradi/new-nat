"use client";

import { useEffect, useState } from "react";
import { BookCallLink } from "@/components/ui/CtaLinks";
import { INQUIRY_ANCHOR } from "@/lib/select-service";
import type { Locale } from "@/lib/i18n";

/**
 * Phones only: a bottom bar with the main action whenever the hero's own buttons are off screen
 * (including on arrival, when they sit below the fold). It steps
 * aside while the contact form is on screen and while the mobile menu is open.
 */
export function StickyCta({ locale = "en" }: { locale?: Locale }) {
  const [heroActionsOff, setHeroActionsOff] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    const contact = document.getElementById("contact");
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroActionsOff(!entry.isIntersecting);
      }
    });
    const formIo = new IntersectionObserver(
      (entries) => setFormVisible(entries.some((e) => e.isIntersecting)),
      { rootMargin: "0px 0px -20% 0px" },
    );
    if (hero) io.observe(hero);
    [contact, footer, document.getElementById(INQUIRY_ANCHOR)].forEach((el) => el && formIo.observe(el));
    return () => {
      io.disconnect();
      formIo.disconnect();
    };
  }, []);

  const shown = heroActionsOff && !formVisible;
  return (
    <div
      className={`sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-[transform,opacity] duration-300 ease-(--ease-out-quart) md:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!shown}
      inert={!shown}
    >
      <BookCallLink className="w-full" locale={locale} />
    </div>
  );
}
