// Nat's services — the single source for the Services section AND the inquiry
// form dropdown. Add, remove or reorder entries here; `id` must stay unique
// and stable because it is what the form submits.
// Source: Instagram carousel "Here's What We Can Work On Together".

export type ServiceAccent = "butter" | "lime" | "sky" | "lilac";

export type Service = {
  id: string;
  title: string;
  description: string;
  accent: ServiceAccent;
};

export const services = [
  {
    id: "consultations-strategy",
    title: "Consultations & Strategy Building",
    description:
      "Not sure where to focus next? We look at your audience, your challenges and your priorities, and turn them into a practical plan you can act on.",
    accent: "butter",
  },
  {
    id: "online-presence",
    title: "Build Your Online Presence — for Personal Brands",
    description:
      "Posting without a clear direction? For creators, founders and professionals: define what you want to be known for, how you sound and what to share, so your presence feels like you.",
    accent: "lime",
  },
  {
    id: "branding-packaging",
    title: "Branding & Packaging Design",
    description: "Does your look tell a different story from your product? For businesses launching or refreshing: a visual identity and packaging direction that work as one.",
    accent: "sky",
  },
  {
    id: "brand-experiences-events",
    title: "Brand Experiences & Events",
    description: "Want people to meet your brand beyond the screen? An activation or event concept built around your audience and the experience you want them to remember.",
    accent: "lilac",
  },
] as const satisfies readonly Service[];

// Form-only choice for visitors who don't know where to start yet. Not shown as a service card.
export const NOT_SURE_ID = "not-sure";
export const NOT_SURE_TITLE = "Not sure yet, help me choose";

export type ServiceId = (typeof services)[number]["id"];
export type ServiceChoice = ServiceId | typeof NOT_SURE_ID;

export const serviceChoiceIds: [ServiceChoice, ...ServiceChoice[]] = [
  NOT_SURE_ID,
  ...services.map((s): ServiceChoice => s.id),
];

export function getService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

/** Display title for any form choice, including "not sure yet". */
export function getServiceTitle(id: string): string | undefined {
  return id === NOT_SURE_ID ? NOT_SURE_TITLE : getService(id)?.title;
}
