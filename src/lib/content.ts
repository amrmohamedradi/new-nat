// Visibility rules shared by every section, so components never decide on their own
// whether demo or hidden content is shown.

import { site, type SectionKey } from "@/data/site";
import { trust } from "@/data/statistics";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { results } from "@/data/results";
import { testimonials } from "@/data/testimonials";
import { pricing } from "@/data/pricing";
import { faqs } from "@/data/faqs";
import { workProcess } from "@/data/process";

type Flagged = { demo?: boolean; hidden?: boolean };

/** Hidden items never show; demo items show only while site.showDemoContent is on. */
export function isShown(item: Flagged) {
  return !item.hidden && (!item.demo || site.showDemoContent);
}

export const visibleStats = trust.stats.filter(isShown);
export const visibleLogos = trust.logos.filter(isShown);
export const visibleCaseStudies = caseStudies.filter(isShown);
export const visibleMetrics = results.metrics.filter(isShown);
export const visibleTestimonials = testimonials.filter(isShown);
export const visibleModels = pricing.models.filter((m) => m.enabled);

/** A section shows when it is switched on AND has something real (or demo, while allowed) to show. */
const hasContent: Record<SectionKey, boolean> = {
  trust: visibleStats.length > 0 || visibleLogos.length > 0,
  services: services.length > 0,
  about: true,
  process: workProcess.steps.length > 0,
  caseStudies: visibleCaseStudies.length > 0,
  results: visibleMetrics.length > 0,
  testimonials: visibleTestimonials.length > 0,
  pricing: visibleModels.length > 0,
  faq: faqs.items.length > 0,
  finalCta: true,
  stickyMobileCta: true,
};

export function sectionShown(key: SectionKey) {
  return site.sections[key] && hasContent[key];
}

export const navItems = site.nav.filter((item) => item.section === null || sectionShown(item.section));

export function getCaseStudy(slug: string) {
  return visibleCaseStudies.find((c) => c.slug === slug);
}
