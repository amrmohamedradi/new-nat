// Services: the single source for the Services section AND the inquiry form.
//
// - `enabled: false` hides a service everywhere (cards, form, emails). Only enable a
//   service Nat actually offers.
// - `id` is what the form submits: keep it unique and never change it once live.
// - Order here is the order on the page. `accent` picks the pastel sheet.
// - `icon` is one of the names in src/components/ui/ServiceIcon.tsx.
//
// Enabled services come from Nat's Instagram carousel "Here's What We Can Work On Together".
// The disabled ones are ready-written for when (and if) she offers them.

// Section copy. `headingScript` is set in Nat's signature script after `heading`.
export const servicesSection = {
  heading: "Here's what we can work on",
  headingScript: "together",
  intro: "Pick one service or combine several. Every project is scoped around you: we agree the scope, deliverables, timing and price together before any work starts.",
  notSure: { lead: "Not sure where to begin?", rest: "Let's figure it out together.", cta: "Help Me Choose" },
};

export type ServiceAccent = "butter" | "lime" | "sky" | "lilac";
export type ServiceIconName =
  | "compass"
  | "megaphone"
  | "messages"
  | "camera"
  | "palette"
  | "user"
  | "lightbulb"
  | "sparkles";

export type Service = {
  id: string;
  enabled: boolean;
  title: string;
  icon: ServiceIconName;
  accent: ServiceAccent;
  /** The business problem this service solves, addressed to the visitor. */
  problem: string;
  description: string;
  /** Who it is for (shown in the "Who it's for & what you get" panel). */
  forWho: string;
  deliverables: string[];
};

export const allServices: Service[] = [
  {
    id: "consultations-strategy",
    enabled: true,
    title: "Marketing Strategy & Consultations",
    icon: "compass",
    accent: "butter",
    problem: "You’re doing a lot of marketing, but you can’t tell what is actually working.",
    description:
      "We look at your audience, your offer and your competitors, then turn them into a focused plan: what to say, where to say it and what to do first.",
    forWho: "You have a brand or an idea and need a clear direction before spending more time or money.",
    deliverables: ["Audience and competitor review", "Positioning and key messages", "A prioritised marketing plan", "Next steps you can act on"],
  },
  {
    id: "online-presence",
    enabled: true,
    title: "Personal Branding & Online Presence",
    icon: "user",
    accent: "lime",
    problem: "You post regularly, but people don’t remember you or understand what you offer.",
    description:
      "For creators, founders and professionals: define what you want to be known for, how you sound and what to share, so your profile attracts the right people instead of just followers.",
    forWho: "You are the face of your business and want your online presence to bring opportunities.",
    deliverables: ["Personal brand positioning", "Voice and tone guide", "Content pillars and post ideas", "Profile and bio optimisation"],
  },
  {
    id: "branding-packaging",
    enabled: true,
    title: "Branding, Visual Identity & Packaging",
    icon: "palette",
    accent: "sky",
    problem: "Your look doesn’t match the quality of what you sell.",
    description:
      "A visual identity and packaging direction that tell one consistent story, so your brand looks as good as your product and is recognised at a glance.",
    forWho: "You are launching a product or your current identity no longer fits the business.",
    deliverables: ["Visual identity direction", "Colour and typography system", "Packaging concepts", "Brand usage guidelines"],
  },
  {
    id: "brand-experiences-events",
    enabled: true,
    title: "Brand Experiences & Events",
    icon: "sparkles",
    accent: "lilac",
    problem: "You want people to experience your brand, not just scroll past it.",
    description:
      "An activation, launch or event concept built around your audience, so people meet your brand in person and remember it afterwards.",
    forWho: "You have a launch, an opening or a moment you want people to talk about.",
    deliverables: ["Event or activation concept", "Audience journey and key moments", "Creative touchpoints and materials", "Planning checklist"],
  },
  {
    id: "digital-marketing-advertising",
    enabled: false,
    title: "Digital Marketing & Advertising",
    icon: "megaphone",
    accent: "butter",
    problem: "You’re spending on ads but can’t tell what you get back.",
    description: "Paid campaigns planned around clear goals, tracked properly and adjusted based on what the numbers show.",
    forWho: "You are ready to invest in ads and want every budget decision to be measurable.",
    deliverables: ["Campaign strategy and targeting", "Ad creative direction", "Tracking setup review", "Performance reports"],
  },
  {
    id: "social-media-management",
    enabled: false,
    title: "Social Media Management",
    icon: "messages",
    accent: "lime",
    problem: "You know you should post consistently, but there’s never time.",
    description: "A planned, consistent social presence: calendars, publishing and community care, reviewed against agreed goals.",
    forWho: "You want a reliable presence without running it day to day.",
    deliverables: ["Monthly content calendar", "Publishing and scheduling", "Community management", "Monthly performance summary"],
  },
  {
    id: "content-creation",
    enabled: false,
    title: "Content Creation",
    icon: "camera",
    accent: "sky",
    problem: "Your content looks different every time and doesn’t feel like you.",
    description: "Content made to a clear brief and a consistent style, so every post, reel and visual looks like the same brand.",
    forWho: "You need regular, on-brand content for your channels.",
    deliverables: ["Content briefs", "Copywriting", "Photo and video direction", "Templates for recurring formats"],
  },
  {
    id: "marketing-consulting",
    enabled: false,
    title: "Marketing Consulting",
    icon: "lightbulb",
    accent: "lilac",
    problem: "Your team does the work, but needs an experienced eye on the direction.",
    description: "Ongoing advice for founders and in-house teams: review plans, unblock decisions and keep marketing aligned with the business.",
    forWho: "You have people doing the marketing and want senior guidance alongside them.",
    deliverables: ["Regular strategy sessions", "Plan and campaign reviews", "Priorities for the next period"],
  },
];

/** Services that are switched on: what the page and the form show. */
export const services = allServices.filter((s) => s.enabled);

// Form-only choice for visitors who don't know where to start yet. Not shown as a service card.
export const NOT_SURE_ID = "not-sure";
export const NOT_SURE_TITLE = "Not sure yet, help me choose";

export type ServiceId = string;
export type ServiceChoice = string;

export const serviceChoiceIds = [NOT_SURE_ID, ...services.map((s) => s.id)] as [string, ...string[]];

export function getService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

/** Display title for any form choice, including "not sure yet". */
export function getServiceTitle(id: string): string | undefined {
  return id === NOT_SURE_ID ? NOT_SURE_TITLE : getService(id)?.title;
}
