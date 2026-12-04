# 0001: Conversion-focused landing page

Status: implemented (December 2026)

## Goal

Within a few seconds a visitor should know what Nat does, which business problems she solves and why she can be trusted. Then each section should lead them to the next step: a discovery call or an inquiry.

## Constraints kept

- Same stack: Next.js 16 App Router (`cacheComponents`), React 19, Tailwind v4, zod, Resend. No new dependencies.
- Same brand: "The Signed Letter" design system (`DESIGN.md`), logo files, portrait, fonts, palette, the "Hello, this is Nat." hero stage.
- Honesty: anything that is not verified (stats, logos, case studies, metrics, testimonials) is demo content. It always carries a visible "Sample" label, and one switch (`showDemoContent` in `src/data/site.ts`) removes all of it before launch.

## Page structure (English home page)

1. Hero: benefit headline, outcome subtitle, "Book a Free Discovery Call" + "Explore Our Work", three honest trust points.
2. Trust bar: stats and client logos (demo, labelled).
3. Services: cards with the problem solved, description, deliverables and an inquiry action. All eight requested services exist in data; only those Nat offers are enabled.
4. Why work with Nat: her introduction plus the benefits.
5. Process: five steps from discovery call to reporting.
6. Case studies: card grid on the home page, a detail page per project at `/work/[slug]` (demo, labelled).
7. Results: how performance is reported, with illustrative metrics (labelled).
8. Testimonials: placeholders (labelled), hideable one by one.
9. Engagement models: packages with "Custom pricing" by default; prices can be hidden entirely.
10. FAQ.
11. Final call to action.
12. Contact: lead form with phone/WhatsApp, company, website, industry, services, budget, goals and a "how would you like to start" choice, plus WhatsApp/email links when configured.
13. Mobile sticky call to action.

## Data architecture

All content lives in `src/data/`, one file per section; components only render it. Every section can be switched off in `site.ts` (`sections`), and every list item can be hidden (`hidden: true`) or marked as demo (`demo: true`).

## Out of scope

- The Arabic page keeps its current sections; it picks up the new form fields and the enabled services. The new sections are English only until they are translated.
- Online booking: "Book a Free Discovery Call" opens the inquiry form with "Book a discovery call" preselected unless `cta.bookingUrl` is set (for example a Calendly link).
