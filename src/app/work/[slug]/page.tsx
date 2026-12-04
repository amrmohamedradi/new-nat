import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { BookCallLink } from "@/components/ui/CtaLinks";
import { buttonClasses } from "@/components/ui/Button";
import { DemoBadge, DemoNote } from "@/components/ui/Demo";
import { CaseCover } from "@/components/work/CaseCover";
import { CaseHeader } from "@/components/work/CaseHeader";
import { serviceLabel } from "@/components/work/serviceLabel";
import { caseStudies, caseStudiesSection } from "@/data/caseStudies";
import { getCaseStudy, visibleCaseStudies } from "@/lib/content";

// Every case study in the data is listed (Cache Components needs at least one param);
// hidden and demo-off studies render as 404 through getCaseStudy.
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: `${study.title}${study.demo ? " (demo)" : ""}`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    // Demo projects should never be indexed as if they were real work.
    robots: study.demo ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", url: `/work/${study.slug}`, title: study.title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = visibleCaseStudies.indexOf(study);
  const next = visibleCaseStudies[(index + 1) % visibleCaseStudies.length];

  return (
    <>
      <CaseHeader />
      <main id="main" tabIndex={-1} className="page-sheet relative z-10 bg-cream outline-none">
        <article className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-28">
          <Link href="/#work" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink">
            <ArrowLeft aria-hidden="true" className="size-4" />
            All case studies
          </Link>

          {study.demo ? <DemoNote className="mt-6">{caseStudiesSection.demoNote}</DemoNote> : null}

          <header className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {study.demo ? <DemoBadge label="Demo project" /> : null}
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-tight text-balance text-ink">
                {study.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{study.summary}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/15 pt-6 text-sm lg:col-span-5">
              <div>
                <dt className="text-ink-soft">Client</dt>
                <dd className="mt-1 font-medium text-ink">{study.client}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Industry</dt>
                <dd className="mt-1 font-medium text-ink">{study.industry}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Duration</dt>
                <dd className="mt-1 font-medium text-ink">{study.duration}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Services</dt>
                <dd className="mt-1 font-medium text-ink">{study.services.map(serviceLabel).join(", ")}</dd>
              </div>
            </dl>
          </header>

          <div className="mt-12">
            <CaseCover study={study} priority sizes="(min-width: 1280px) 1216px, 100vw" />
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <section aria-labelledby="challenge-title" className="lg:col-span-5">
              <h2 id="challenge-title" className="font-display text-3xl font-medium tracking-tight text-ink">The challenge</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">{study.challenge}</p>
            </section>
            <section aria-labelledby="strategy-title" className="lg:col-span-7">
              <h2 id="strategy-title" className="font-display text-3xl font-medium tracking-tight text-ink">The strategy</h2>
              <ol className="mt-5 grid gap-4">
                {study.strategy.map((step, i) => (
                  <li key={step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-ink/15 pt-4">
                    <span aria-hidden="true" className="font-display text-lg text-pink-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base leading-relaxed text-ink">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {study.results.length ? (
            <section aria-labelledby="results-title" className="mt-16 rounded-[2rem] bg-ink px-6 py-10 text-cream sm:px-10 sm:py-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 id="results-title" className="font-display text-3xl font-light tracking-tight">The results</h2>
                {study.demo ? <DemoBadge label="Illustrative numbers" tone="cream" /> : null}
              </div>
              <dl className="mt-8 grid gap-8 sm:grid-cols-3">
                {study.results.map((r) => (
                  <div key={r.label} className="flex flex-col border-t border-cream/20 pt-5">
                    <dt className="order-2 mt-2 text-sm leading-snug text-cream/80">{r.label}</dt>
                    <dd className="order-1 font-display text-5xl leading-none font-light tracking-tight">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {study.gallery.length ? (
            <section aria-labelledby="gallery-title" className="mt-16">
              <h2 id="gallery-title" className="font-display text-3xl font-medium tracking-tight text-ink">Gallery</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {study.gallery.map((img) => (
                  <li key={img.alt}>
                    <figure>
                      {img.src ? (
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-paper">
                          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                        </div>
                      ) : (
                        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-[1.5rem] border border-dashed border-ink/30 bg-paper/60 text-center text-sm text-ink-soft">
                          <ImageIcon aria-hidden="true" className="size-6" />
                          <span>Image placeholder</span>
                          <span className="sr-only">: {img.alt}</span>
                        </div>
                      )}
                      {img.caption ? <figcaption className="mt-3 text-sm text-ink-soft">{img.caption}</figcaption> : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {study.url ? (
            <a href={study.url} target="_blank" rel="noopener noreferrer" className={buttonClasses("ghost", "mt-12")}>
              Visit the project
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}

          <section aria-labelledby="case-cta-title" className="mt-20 grid gap-8 rounded-[2rem] bg-butter px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="case-cta-title" className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-tight text-balance text-ink">
                Facing a similar challenge?
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">
                Tell me where your brand is today and where you want it to be. The first conversation is about your goals, not a sales pitch.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <BookCallLink fromOtherPage />
            </div>
          </section>

          {next && next.slug !== study.slug ? (
            <Link href={`/work/${next.slug}`} className="group mt-12 flex items-center justify-between gap-6 border-t border-ink/15 pt-8">
              <span>
                <span className="block text-sm text-ink-soft">Next case study</span>
                <span className="mt-1 block font-display text-2xl font-medium tracking-tight text-ink">{next.title}</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-6 shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ) : null}
        </article>
      </main>
      <Footer home="/" />
    </>
  );
}
