// Engagement models (pricing section).
//
// - showPrices: false hides every price and shows `priceFallback` instead.
// - To hide the whole section: site.sections.pricing = false.
// - `price: null` means "Custom pricing" even when showPrices is true.
// - `enabled: false` hides one model. Only enable models Nat actually offers.
// - `serviceId` preselects a service in the form when the visitor clicks the button.
// - `featured: true` highlights one model on an ink card; its button is the main
//   "Book a Free Discovery Call" action instead of `cta`.

export type EngagementModel = {
  id: string;
  enabled: boolean;
  name: string;
  description: string;
  price: string | null; // e.g. "$450" or "From $1,200"
  billing: string; // e.g. "one-time", "per month"
  includes: string[];
  cta: string;
  serviceId?: string;
  featured?: boolean;
};

export const pricing = {
  heading: "Ways to work together",
  intro: "Start small with a consultation, commission a defined project, or build a package around your goals.",
  showPrices: false,
  priceFallback: "Custom pricing",
  note: "Every project is quoted after a discovery call, with the deliverables, timeline and price in writing before anything starts.",
  models: [
    {
      id: "consultation",
      enabled: true,
      name: "Marketing Strategy Consultation",
      description: "A focused session to diagnose what's holding your marketing back and agree what to do first.",
      price: null,
      billing: "one-time",
      includes: ["Pre-session questionnaire", "Strategy session with Nat", "Written summary and priorities", "Recommended next steps"],
      cta: "Ask about a consultation",
      serviceId: "consultations-strategy",
    },
    {
      id: "branding-project",
      enabled: true,
      name: "One-Time Branding Project",
      description: "A defined project with a clear end: personal brand, visual identity, packaging or a launch event.",
      price: null,
      billing: "per project",
      includes: ["Discovery and research", "Strategy and creative direction", "Agreed deliverables and revisions", "Final files and guidelines"],
      cta: "Plan a project",
      featured: true,
    },
    {
      id: "monthly-retainer",
      enabled: false,
      name: "Monthly Marketing Retainer",
      description: "Ongoing strategy and execution with monthly goals, reporting and optimisation.",
      price: null,
      billing: "per month",
      includes: ["Monthly plan and priorities", "Agreed execution hours", "Monthly performance report", "Regular check-in calls"],
      cta: "Discuss a retainer",
    },
    {
      id: "custom-package",
      enabled: true,
      name: "Custom Marketing Package",
      description: "Combine strategy, branding and experiences into one package shaped around your goals and budget.",
      price: null,
      billing: "tailored",
      includes: ["Services chosen around your goals", "One plan, one point of contact", "Milestones and reporting you agree"],
      cta: "Build my package",
    },
  ] satisfies EngagementModel[] as EngagementModel[],
};
