"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

type StaggerInProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A panel that rises into place when it scrolls into view. Only opacity and transform are
 * animated (never visibility), so everything inside stays reachable by keyboard before the
 * reveal fires. With reduced motion it is simply there.
 */
export function StaggerIn({ id, className = "", children }: StaggerInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const entrance = gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          paused: true,
        });
        const observer = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          entrance.play();
          observer.disconnect();
        }, { rootMargin: "0px 0px -12% 0px" });
        observer.observe(el);
        const show = () => {
          observer.disconnect();
          entrance.progress(1).pause();
        };
        el.addEventListener("focusin", show);
        return () => {
          observer.disconnect();
          el.removeEventListener("focusin", show);
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
