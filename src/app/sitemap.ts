import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { visibleCaseStudies } from "@/lib/content";

// Demo case studies are left out: they are not real work and are marked noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/ar`, changeFrequency: "monthly", priority: 0.8 },
    ...(site.sections.caseStudies ? visibleCaseStudies : [])
      .filter((c) => !c.demo)
      .flatMap((c) => [
        { url: `${site.url}/work/${c.slug}`, changeFrequency: "yearly" as const, priority: 0.6 },
        { url: `${site.url}/ar/work/${c.slug}`, changeFrequency: "yearly" as const, priority: 0.5 },
      ]),
  ];
}
