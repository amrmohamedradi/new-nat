// Client testimonials.
//
// THE ENTRIES BELOW ARE PLACEHOLDERS (demo: true): they show the layout and are always
// labelled as placeholders. Never write a testimonial yourself or edit a client's words.
// To add a real one: paste the client's approved quote, their name, role and company,
// optionally a photo in /public/testimonials/, and leave out `demo`.
// `hidden: true` hides a single testimonial.

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  position: string;
  company: string;
  photo?: string; // e.g. "/testimonials/name.jpg"; initials are shown without one
  companyLogo?: string;
  demo?: boolean;
  hidden?: boolean;
};

export const testimonialsSection = {
  heading: "In their words.",
  demoNote: "Placeholder testimonials. This layout will show approved quotes from real clients.",
};

export const testimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    quote: "Placeholder: a client’s approved words about working with Nat will appear here, in their own voice and unedited.",
    name: "Client name",
    position: "Founder",
    company: "Company name",
    demo: true,
  },
  {
    id: "placeholder-2",
    quote: "Placeholder: a second approved testimonial, ideally describing the problem, the work and what changed afterwards.",
    name: "Client name",
    position: "Marketing lead",
    company: "Company name",
    demo: true,
  },
  {
    id: "placeholder-3",
    quote: "Placeholder: a third approved testimonial from a personal brand or creator.",
    name: "Client name",
    position: "Creator",
    company: "Personal brand",
    demo: true,
  },
];
