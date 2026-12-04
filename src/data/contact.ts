// Final call to action, contact section and inquiry form settings.

export const finalCta = {
  heading: "Ready to grow your brand?",
  body: "Let's discuss your business goals and build a marketing strategy that moves your business forward.",
};

export const contactSection = {
  heading: "Let's work",
  headingAccent: "together.", // shown in pink after the heading
  intro: "Tell me about your business and what you'd like to achieve. I'll reply to the email you leave here.",
  next: {
    heading: "What happens next?",
    steps: [
      "I read your inquiry and reply by email.",
      "If you chose a discovery call, we find a time that suits you.",
      "You receive a proposal with scope, timeline and price, then decide.",
    ],
    note: "An inquiry starts a conversation. It doesn't book or purchase a service.",
  },
};

// Direct contact options shown beside the form. Leave a value empty to hide that option.
export const contactChannels = {
  // International format, digits only, e.g. "201001234567". Shows a WhatsApp button.
  whatsappNumber: "",
  whatsappMessage: "Hi Nat, I found you through your website and would like to talk about my brand.",
  // Shows an "Email me" link. Use an address Nat checks.
  email: "",
};

export const inquiryForm = {
  // Where the form is sent. "api" posts to `endpoint` (the built-in /api/inquiry route emails
  // Nat through Resend; see .env.example). "demo" sends nothing and says so on screen:
  // use it only for previews without email configured.
  mode: "api" as "api" | "demo",
  endpoint: "/api/inquiry",

  // How the visitor wants to start. The ids are what the form submits.
  startOptions: [
    { id: "call", label: "Book a free discovery call" },
    { id: "email", label: "Reply by email first" },
  ],
  // Optional "monthly marketing budget" question. Off: the site shows no amounts at all.
  // Set to true to ask it again (edit labels and currency freely; keep ids stable).
  askBudget: false,
  budgetOptions: [
    { id: "under-500", label: "Under $500" },
    { id: "500-1500", label: "$500 – $1,500" },
    { id: "1500-5000", label: "$1,500 – $5,000" },
    { id: "5000-plus", label: "$5,000+" },
    { id: "not-sure", label: "Not sure yet" },
  ],
  industryPlaceholder: "e.g. Beauty, food, coaching, retail",
  goalsPlaceholder: "What would you like to achieve, and by when? Anything already tried?",
  fallback: "Enable JavaScript to use this form, or get in touch on Instagram.",
};

export type StartOptionId = (typeof inquiryForm.startOptions)[number]["id"];
