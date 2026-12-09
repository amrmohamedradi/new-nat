// One content object per language. English comes straight from the data files; Arabic takes
// the same items (so every switch, hidden flag and demo flag applies to both languages) and
// swaps in the words from src/data/arabic.ts, matched by id or slug.

import { arabic } from "@/data/arabic";
import { about } from "@/data/about";
import { caseStudies, caseStudiesSection, type CaseStudy } from "@/data/caseStudies";
import { contactChannels, contactSection, finalCta } from "@/data/contact";
import { faqs } from "@/data/faqs";
import { hero } from "@/data/hero";
import { pricing } from "@/data/pricing";
import { workProcess } from "@/data/process";
import { results } from "@/data/results";
import { allServices, NOT_SURE_TITLE, services, servicesSection, type Service } from "@/data/services";
import { site } from "@/data/site";
import { trust } from "@/data/statistics";
import { testimonialsSection } from "@/data/testimonials";
import { isShown, navItems, visibleLogos, visibleMetrics, visibleModels, visibleStats, visibleTestimonials } from "@/lib/content";

export type Locale = "en" | "ar";

const ui = {
  en: {
    skipToContent: "Skip to content",
    newTab: " (opens in a new tab)",
    instagramNewTab: " (Instagram, opens in a new tab)",
    logoAlt: "Nat. — marketing with Nat",
    logoHomeAlt: "Nat. — marketing with Nat, home",
    primaryNav: "Primary",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: { href: "/ar", label: "العربية", lang: "ar", ariaLabel: "عرض الموقع باللغة العربية" },
    greeting: ["Hello,", "this is"],
    greetingSentence: "Hello, this is Nat.",
    heroPhotoAlt: site.heroPhoto.alt as string,
    sample: "Sample",
    placeholder: "Placeholder",
    demoProject: "Demo project",
    illustrative: "Illustrative",
    illustrativeNumbers: "Illustrative numbers",
    illustrativeInline: "(illustrative)",
    theProblem: "The problem: ",
    whatYouGet: "What you get",
    bestFor: "Best for: ",
    inquire: "Inquire",
    inquireAbout: " about ",
    step: (n: number) => `Step ${n}: `,
    from: "From ",
    to: " to ",
    readCaseStudy: "Read the case study",
    servicesDelivered: "Services delivered",
    allCaseStudies: "All case studies",
    client: "Client",
    industry: "Industry",
    duration: "Duration",
    servicesLabel: "Services",
    challenge: "The challenge",
    strategy: "The strategy",
    results: "The results",
    gallery: "Gallery",
    imagePlaceholder: "Image placeholder",
    visitProject: "Visit the project",
    similarHeading: "Facing a similar challenge?",
    similarBody: "Tell me where your brand is today and where you want it to be. The first conversation is about your goals, not a sales pitch.",
    nextCaseStudy: "Next case study",
    caseNotFound: "Case study not found",
    demoTitleSuffix: " (demo)",
    whatsapp: "Chat on WhatsApp",
    emailMe: "Email me",
    preferInstagram: "Prefer Instagram?",
    speakSoon: "Speak soon,",
    footerLead: "Your vision with a touch of",
    footerNav: "Footer",
    explore: "Explore",
    follow: "Follow",
    rights: "Nat. All rights reserved.",
    backToTop: "Back to top",
  },
  ar: {
    skipToContent: "الانتقال إلى المحتوى",
    newTab: " (يفتح في نافذة جديدة)",
    instagramNewTab: " (إنستغرام، يفتح في نافذة جديدة)",
    logoAlt: "Nat. — marketing with Nat",
    logoHomeAlt: "Nat. — marketing with Nat، الصفحة الرئيسية",
    primaryNav: "القائمة الرئيسية",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    language: { href: "/", label: "English", lang: "en", ariaLabel: "View the site in English" },
    greeting: ["أهلًا،", "أنا"],
    greetingSentence: "أهلًا، أنا نات.",
    heroPhotoAlt: "نات، مستشارة التسويق والعلامات، تقف مكتوفة الذراعين في سترة سوداء",
    sample: "تجريبي",
    placeholder: "مؤقت",
    demoProject: "مشروع تجريبي",
    illustrative: "توضيحي",
    illustrativeNumbers: "أرقام توضيحية",
    illustrativeInline: "(توضيحي)",
    theProblem: "المشكلة: ",
    whatYouGet: "ما يشمله العمل",
    bestFor: "الأنسب لـ: ",
    inquire: "استفسار",
    inquireAbout: " عن ",
    step: (n: number) => `الخطوة ${n}: `,
    from: "من ",
    to: " إلى ",
    readCaseStudy: "قراءة دراسة الحالة",
    servicesDelivered: "الخدمات المقدّمة",
    allCaseStudies: "كل دراسات الحالة",
    client: "العميل",
    industry: "المجال",
    duration: "المدة",
    servicesLabel: "الخدمات",
    challenge: "التحدي",
    strategy: "الاستراتيجية",
    results: "النتائج",
    gallery: "معرض الصور",
    imagePlaceholder: "مكان صورة",
    visitProject: "زيارة المشروع",
    similarHeading: "تحدٍّ مشابه؟",
    similarBody: "المحادثة الأولى تبدأ من وضع علامتك اليوم والمكان الذي تتجه إليه، وتدور حول أهدافك لا حول البيع.",
    nextCaseStudy: "دراسة الحالة التالية",
    caseNotFound: "دراسة الحالة غير موجودة",
    demoTitleSuffix: " (تجريبي)",
    whatsapp: "التواصل عبر واتساب",
    emailMe: "المراسلة بالبريد",
    preferInstagram: "إنستغرام أسهل؟",
    speakSoon: "إلى لقاء قريب،",
    footerLead: "رؤيتك بلمسة",
    footerNav: "روابط التذييل",
    explore: "استكشاف",
    follow: "المتابعة",
    rights: "Nat. جميع الحقوق محفوظة.",
    backToTop: "العودة للأعلى",
  },
};

function buildEnglish() {
  return {
    locale: "en" as Locale,
    dir: "ltr" as "ltr" | "rtl",
    /** Home page path: links from other pages go back here. */
    home: "/",
    ui: ui.en,
    site: {
      tagline: site.tagline.replace(/\s*Nat\.?$/, ""),
      cta: site.cta as { primary: { label: string; short: string }; secondary: { label: string }; secondaryServices: { label: string }; inquiry: { label: string } },
      nav: navItems.map((item) => ({ label: item.label as string, href: item.href as string })),
      contactLink: { label: site.contactLink.label as string, href: site.contactLink.href as string },
    },
    hero,
    trust: { heading: trust.heading, demoNote: trust.demoNote, logosLabel: trust.logosLabel, stats: visibleStats, logos: visibleLogos },
    servicesSection,
    notSureTitle: NOT_SURE_TITLE,
    services,
    allServices,
    about,
    workProcess,
    caseStudiesSection,
    caseStudies: caseStudies.filter(isShown),
    results: { heading: results.heading, intro: results.intro, demoNote: results.demoNote, metrics: visibleMetrics },
    testimonialsSection,
    testimonials: visibleTestimonials,
    pricing: { ...pricing, models: visibleModels },
    faqs,
    finalCta,
    contactSection,
    whatsappMessage: contactChannels.whatsappMessage,
  };
}

export type Copy = ReturnType<typeof buildEnglish>;

const translateService = (s: Service): Service => ({ ...s, ...arabic.services[s.id] });

function translateCaseStudy(study: CaseStudy): CaseStudy {
  const t = arabic.caseStudies[study.slug];
  if (!t) return study;
  return {
    ...study,
    title: t.title,
    client: t.client,
    industry: t.industry,
    duration: t.duration,
    summary: t.summary,
    challenge: t.challenge,
    strategy: t.strategy,
    results: study.results.map((r, i) => ({ value: r.value, label: t.results[i] ?? r.label })),
    cover: { ...study.cover, ...t.cover },
    thumbnail: study.thumbnail,
    gallery: study.gallery.map((img, i) => ({ ...img, ...t.gallery[i] })),
  };
}

function buildArabic(en: Copy): Copy {
  return {
    ...en,
    locale: "ar",
    dir: "rtl",
    home: "/ar",
    ui: ui.ar,
    site: {
      tagline: arabic.site.tagline,
      cta: arabic.site.cta,
      nav: en.site.nav.map((item) => ({ ...item, label: arabic.site.nav[item.href] ?? item.label })),
      contactLink: { ...en.site.contactLink, label: arabic.site.contactLink },
    },
    hero: arabic.hero,
    trust: {
      ...arabic.trust,
      stats: en.trust.stats.map((s) => ({ ...s, ...arabic.trust.stats[s.id] })),
      logos: en.trust.logos.map((l) => ({ ...l, ...arabic.trust.logos[l.id] })),
    },
    servicesSection: arabic.servicesSection,
    notSureTitle: arabic.notSureTitle,
    services: en.services.map(translateService),
    allServices: en.allServices.map(translateService),
    about: arabic.about,
    workProcess: arabic.workProcess,
    caseStudiesSection: arabic.caseStudiesSection,
    caseStudies: en.caseStudies.map(translateCaseStudy),
    results: { ...arabic.results, metrics: en.results.metrics.map((m) => ({ ...m, ...arabic.results.metrics[m.id] })) },
    testimonialsSection: arabic.testimonialsSection,
    testimonials: en.testimonials.map((t) => ({ ...t, ...arabic.testimonials[t.id] })),
    pricing: {
      ...en.pricing,
      heading: arabic.pricing.heading,
      intro: arabic.pricing.intro,
      priceFallback: arabic.pricing.priceFallback,
      note: arabic.pricing.note,
      models: en.pricing.models.map((m) => ({ ...m, ...arabic.pricing.models[m.id] })),
    },
    faqs: arabic.faqs,
    finalCta: arabic.finalCta,
    contactSection: arabic.contactSection,
    whatsappMessage: arabic.whatsappMessage,
  };
}

const en = buildEnglish();
const copies: Record<Locale, Copy> = { en, ar: buildArabic(en) };

/** Everything a section needs to render in one language. */
export function getCopy(locale: Locale = "en"): Copy {
  return copies[locale];
}

/** A case study's page, in either language. */
export function caseStudyPath(locale: Locale, slug: string) {
  return locale === "ar" ? `/ar/work/${slug}` : `/work/${slug}`;
}

/** A visible case study by slug, in the given language (undefined if hidden or demo is off). */
export function getLocalizedCaseStudy(locale: Locale, slug: string) {
  if (!site.sections.caseStudies) return undefined; // section off: the pages are hidden too
  return getCopy(locale).caseStudies.find((c) => c.slug === slug);
}

/** Case studies list services by id (or plain text); show the service's title when it is an id. */
export function serviceLabel(locale: Locale, value: string) {
  return getCopy(locale).allServices.find((s) => s.id === value)?.title ?? value;
}
