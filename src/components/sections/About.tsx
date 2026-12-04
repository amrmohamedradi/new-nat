import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/layout/InstagramIcon";
import { about } from "@/data/experience";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="about-sheet bg-butter px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-start md:gap-16">
        <h2 id="about-title" className="max-w-xl font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.98] font-light tracking-tight text-balance text-ink md:col-span-6">{about.heading}</h2>
        <div className="max-w-xl border-t border-ink/25 pt-6 md:col-span-6 md:mt-3 md:ml-auto">
          <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">{about.intro}</p>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">{about.body}</p>
          <p className="mt-6 text-sm font-medium text-ink">{about.closing}</p>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-ink/40 pb-1 text-sm font-medium text-ink transition-colors hover:border-pink-deep hover:text-pink-deep">
            <InstagramIcon aria-hidden="true" className="size-4 shrink-0" />
            {about.instagramLead}: <span dir="ltr">{site.instagram.handle}</span>
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
