// Trust bar: headline numbers and client logos, right under the hero.
//
// EVERYTHING HERE IS DEMO DATA. Never publish a number or logo that is not true.
// To go live with a real item: replace the value, delete `demo: true`.
// To hide one item: set `hidden: true`. To hide the whole bar: site.sections.trust = false.

export type Stat = { id: string; value: string; label: string; demo?: boolean; hidden?: boolean };
export type ClientLogo = {
  id: string;
  name: string;
  // Path under /public (e.g. "/clients/brand.svg"). Without one, a neutral placeholder tile is shown.
  logo?: string;
  url?: string;
  demo?: boolean;
  hidden?: boolean;
};

export const trust = {
  heading: "Brands built with care, step by step.",
  demoNote: "Sample figures and logo spaces. They show how this section will look and will be replaced with verified numbers.",
  stats: [
    { id: "projects", value: "40+", label: "Projects completed", demo: true },
    { id: "clients", value: "25+", label: "Clients and personal brands", demo: true },
    { id: "years", value: "5", label: "Years of experience", demo: true },
    { id: "industries", value: "10+", label: "Industries served", demo: true },
  ] satisfies Stat[] as Stat[],
  logosLabel: "Brands I have worked with",
  logos: [
    { id: "logo-1", name: "Client logo 1", demo: true },
    { id: "logo-2", name: "Client logo 2", demo: true },
    { id: "logo-3", name: "Client logo 3", demo: true },
    { id: "logo-4", name: "Client logo 4", demo: true },
    { id: "logo-5", name: "Client logo 5", demo: true },
  ] satisfies ClientLogo[] as ClientLogo[],
};
