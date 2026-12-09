// Trust bar: headline numbers and client logos, right under the hero.
//
// The client logos are real (supplied by Nat). Stats marked `demo: true` are samples and stay
// hidden while site.showDemoContent is false. Never publish a number that is not true:
// to go live with a real stat, replace the value and delete `demo: true`.
// To hide one item: set `hidden: true`. To hide the whole bar: site.sections.trust = false.

export type Stat = { id: string; value: string; label: string; demo?: boolean; hidden?: boolean };
export type ClientLogo = {
  id: string;
  name: string;
  // Path under /public (e.g. "/clients/brand.webp"), with the file's pixel size. Logos are
  // shown in their own colours in a moving banner. Without a file, the name is shown instead.
  logo?: string;
  width?: number;
  height?: number;
  // Optional size nudge for a logo that looks small next to the others (1 = default).
  scale?: number;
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
    { id: "years", value: "10+", label: "Years of experience" },
    { id: "industries", value: "10+", label: "Industries served", demo: true },
  ] satisfies Stat[] as Stat[],
  logosLabel: "Brands I have worked with",
  logos: [
    // Below Zero: the white "0°" of the original is shown in the logo's own blue-grey so it reads on cream.
    { id: "below-zero", name: "Below Zero", logo: "/clients/below-zero-mono.webp", width: 298, height: 200 },
    { id: "glow-n-go", name: "Glow n Go", logo: "/clients/glow-n-go.webp", width: 444, height: 200 },
    { id: "lamasaty", name: "Lamasaty", logo: "/clients/lamasaty.webp", width: 813, height: 200 },
    { id: "by-lamees", name: "By Lamees Spa & Beauty Bar", logo: "/clients/by-lamees.webp", width: 272, height: 200, scale: 1.3 },
    { id: "seashell", name: "Seashell Hotel & Resort", logo: "/clients/seashell.webp", width: 167, height: 200 },
    { id: "studio-five", name: "Studio Five", logo: "/clients/studio-five.webp", width: 1295, height: 200 },
    { id: "assembly-table", name: "The Assembly Table", logo: "/clients/assembly-table.webp", width: 687, height: 200 },
    { id: "cheeky-pantry", name: "The Cheeky Pantry", logo: "/clients/cheeky-pantry.webp", width: 200, height: 200 },
  ] satisfies ClientLogo[] as ClientLogo[],
};
