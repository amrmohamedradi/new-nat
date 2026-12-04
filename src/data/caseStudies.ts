// Case studies: the home page cards and the detail pages at /work/[slug].
//
// THE THREE PROJECTS BELOW ARE DEMO DATA: fictional brands, invented briefs and
// illustrative numbers that show how a real case study will look. While `demo: true`
// every card and page carries a "Demo project" label, and they disappear entirely when
// site.showDemoContent is false.
//
// To add a real project: copy one entry, give it a new unique `slug` (it becomes the URL),
// replace every field with verified facts, and leave out `demo`. Only publish results
// you can back up and that the client has agreed to share.
//
// Images: put files in /public/work/<slug>/ and reference them as "/work/<slug>/cover.jpg".
// Without `thumbnail`, the card shows a typeset cover built from `cover`; without gallery
// `src`, a captioned placeholder sheet is shown instead of a photo.

import type { ServiceAccent } from "./services";

export type CaseStudyImage = { src?: string; alt: string; caption?: string };

export type CaseStudy = {
  slug: string;
  demo?: boolean;
  hidden?: boolean;
  title: string;
  client: string;
  industry: string;
  duration: string;
  summary: string;
  challenge: string;
  strategy: string[];
  /** Service ids from services.ts (titles are looked up), or plain text. */
  services: string[];
  results: { value: string; label: string }[];
  cover: { headline: string; caption: string; accent: ServiceAccent };
  thumbnail?: CaseStudyImage;
  gallery: CaseStudyImage[];
  url?: string;
};

export const caseStudiesSection = {
  heading: "Case studies",
  intro: "The challenge, the strategy and what changed. Open a project for the full story.",
  demoNote:
    "Demo projects. These show how case studies will be presented. The brands are fictional and the numbers are illustrative, not real client results.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "founder-led-skincare-personal-brand",
    demo: true,
    title: "Making a skincare founder the face of her brand",
    client: "Luma Skin (fictional brand)",
    industry: "Beauty & skincare",
    duration: "10 weeks",
    summary:
      "A founder with a great product and a quiet Instagram presence wanted customers to trust her, not just her packaging.",
    challenge:
      "The brand posted product shots only. Followers didn't know who was behind it, enquiries were low and every launch started from zero attention.",
    strategy: [
      "Defined the founder's positioning: the formulator who explains ingredients in plain language.",
      "Built three content pillars (ingredient stories, behind the formula, routines) with a weekly rhythm she could keep.",
      "Rewrote the profile, highlights and link page so every visit led to the shop or a consultation.",
    ],
    services: ["online-presence", "consultations-strategy"],
    results: [
      { value: "+65%", label: "Profile visits in 3 months" },
      { value: "3×", label: "Direct-message enquiries" },
      { value: "+40%", label: "Launch-week sales vs. previous launch" },
    ],
    cover: { headline: "Show up. Be you.", caption: "Personal brand positioning and content pillars", accent: "butter" },
    gallery: [
      { alt: "Content pillar overview", caption: "Content pillars and weekly rhythm" },
      { alt: "Profile and highlights redesign", caption: "Profile, bio and highlights" },
      { alt: "Sample post series", caption: "Ingredient story post series" },
    ],
  },
  {
    slug: "neighbourhood-cafe-identity-packaging",
    demo: true,
    title: "An identity and packaging system for a neighbourhood café",
    client: "Olive & Oak (fictional brand)",
    industry: "Food & beverage",
    duration: "8 weeks",
    summary: "A café opening a second location needed its cups, bags and signage to feel like one brand.",
    challenge:
      "Each item had been designed separately over the years. The brand looked inconsistent, takeaway packaging was forgettable and the new branch needed a launch-ready identity.",
    strategy: [
      "Distilled the café's story into a short brand platform: warm, local, made by hand.",
      "Designed a flexible identity: logo lock-ups, a two-colour palette and an illustrated pattern.",
      "Applied it across cups, bags, menus and window signage, with usage notes for staff and printers.",
    ],
    services: ["branding-packaging"],
    results: [
      { value: "1", label: "Consistent system across 12 touchpoints" },
      { value: "+28%", label: "Takeaway orders at the new branch (first 2 months)" },
      { value: "2×", label: "Customer photos tagging the brand" },
    ],
    cover: { headline: "Made to matter.", caption: "Identity, packaging and signage", accent: "lilac" },
    gallery: [
      { alt: "Logo and colour system", caption: "Logo lock-ups and palette" },
      { alt: "Takeaway cup and bag", caption: "Takeaway packaging" },
      { alt: "Window signage", caption: "New branch signage" },
    ],
  },
  {
    slug: "fitness-studio-launch-event",
    demo: true,
    title: "A launch event that filled a new studio's first month",
    client: "Pulse Studio (fictional brand)",
    industry: "Health & fitness",
    duration: "6 weeks",
    summary: "A boutique fitness studio wanted its opening to feel like an event, not a discount flyer.",
    challenge:
      "The studio opened in a competitive area with no audience yet. A standard opening offer would have attracted bargain hunters rather than regular members.",
    strategy: [
      "Planned an invite-only opening weekend with taster classes, a local partner market and a members' preview.",
      "Created a pre-launch waitlist campaign so every class was booked before the doors opened.",
      "Designed the on-site experience, from check-in to the take-home kit, to encourage sign-ups on the day.",
    ],
    services: ["brand-experiences-events", "consultations-strategy"],
    results: [
      { value: "320", label: "Waitlist sign-ups before opening" },
      { value: "85%", label: "Taster classes fully booked" },
      { value: "60", label: "Founding memberships in week one" },
    ],
    cover: { headline: "Feel it in person.", caption: "Launch weekend concept and experience design", accent: "sky" },
    gallery: [
      { alt: "Event layout plan", caption: "Opening weekend layout" },
      { alt: "Waitlist campaign visuals", caption: "Pre-launch waitlist campaign" },
      { alt: "Take-home kit", caption: "Member take-home kit" },
    ],
  },
];
