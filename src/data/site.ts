// Site-wide settings and brand content. Components read from src/data only, so
// editing these files changes the website without touching any component.
//
// Content map (one file per section):
//   site.ts         brand, navigation, calls to action, section switches, demo switch
//   hero.ts         headline, subtitle, trust points
//   statistics.ts   trust bar: stats and client logos
//   services.ts     services (also feeds the inquiry form)
//   about.ts        Nat's introduction and "why work with me" benefits
//   process.ts      how a project runs, step by step
//   caseStudies.ts  case studies (home page cards and /work/[slug] pages)
//   results.ts      results & performance metrics
//   testimonials.ts client testimonials
//   pricing.ts      engagement models and prices
//   faqs.ts         questions and answers
//   contact.ts      final call to action, contact options, form settings
//   arabic.ts       Arabic copy for /ar

export const site = {
  name: "Nat.",
  tagline: "Your vision with a touch of Nat",

  // DEMO SWITCH. Demo items (marked `demo: true` in the data files) are placeholders
  // that show how a section looks: sample stats, logos, case studies, metrics and
  // testimonials. They always carry a visible "Sample" label.
  // Set this to `false` before launch: every demo item disappears, and a section with
  // nothing real left in it hides itself. Replace demo items with verified content
  // (and remove their `demo: true`) to show them again.
  showDemoContent: false, // Off: only verified content is shown.

  // Turn whole sections on or off. Navigation links follow these switches.
  sections: {
    trust: true,
    services: true,
    about: false, // Off: "Why work with Nat" is hidden.
    process: true,
    caseStudies: false, // Off: case studies, their menu link and their /work pages are hidden.
    results: false, // Off: "Results you can see" is hidden.
    testimonials: true,
    pricing: false, // Off: no prices or engagement models are published on the site.
    faq: true,
    finalCta: true,
    stickyMobileCta: true,
  },

  heroPhoto: {
    // Source: the red-suit portrait, upscaled 8x in Magnific (Precision, faithful to the face)
    // and cut out with Magnific background removal. Replace with a cut-out from the original
    // high-resolution photo when available.
    src: "/brand/nat-red-cutout.webp",
    alt: "Nat, marketing and branding consultant, in a red suit with her hands clasped",
    width: 904,
    height: 1600,
  },

  // `||` (not `??`) so an empty env value also falls back.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  instagram: {
    handle: "@marketinggwithnat",
    url: "https://www.instagram.com/marketinggwithnat",
  },

  // Calls to action used across the page.
  cta: {
    // "Free" is a promise: Nat must confirm she offers a free first call.
    primary: { label: "Book a Discovery Call", short: "Book a Call" },
    secondary: { label: "Explore Our Work" },
    // Used instead of `secondary` while the case studies section is off (the button then goes to the services).
    secondaryServices: { label: "Explore Our Services" },
    inquiry: { label: "Send an Inquiry" },
    // Optional scheduling link (Calendly, Cal.com, Google appointment page...).
    // Empty: the call buttons open the inquiry form with "Book a discovery call" chosen.
    bookingUrl: "",
  },

  // Each link points at a section id; links to hidden sections are dropped (see src/lib/content.ts).
  // The contact form is reached through the call-to-action buttons. `section: null` = always shown.
  nav: [
    { label: "Services", href: "#services", section: "services" },
    { label: "Work", href: "#work", section: "caseStudies" },
    { label: "Process", href: "#process", section: "process" },
    { label: "Pricing", href: "#pricing", section: "pricing" },
    { label: "FAQ", href: "#faq", section: "faq" },
  ] as readonly NavItem[],
  // Added to the footer links.
  contactLink: { label: "Contact", href: "#contact" },
} as const;

type NavItem = {
  label: string;
  href: `#${string}`;
  section: "trust" | "services" | "about" | "process" | "caseStudies" | "results" | "testimonials" | "pricing" | "faq" | null;
};

export type SectionKey = keyof typeof site.sections;
