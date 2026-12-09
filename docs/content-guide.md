# Editing the website content

Everything a visitor reads comes from `src/data/`. You can change the site there without touching any component. After editing, run `npm run build` (or keep `npm run dev` open) to check the result.

## Where each piece of content lives

| File | What it controls |
|---|---|
| `src/data/site.ts` | Brand name, tagline, Instagram, button labels, booking link, navigation, **section on/off switches**, **demo switch** |
| `src/data/hero.ts` | Headline, subtitle, the three trust points under the buttons |
| `src/data/statistics.ts` | Trust bar: numbers and client logos |
| `src/data/services.ts` | Services (cards **and** the form's service choices), section heading and intro |
| `src/data/about.ts` | "Why work with Nat": introduction and benefits |
| `src/data/process.ts` | The five steps of how a project runs |
| `src/data/caseStudies.ts` | Case studies (home page cards and `/work/<slug>` pages) |
| `src/data/results.ts` | Results & performance metrics |
| `src/data/testimonials.ts` | Testimonials |
| `src/data/pricing.ts` | Engagement models and prices |
| `src/data/faqs.ts` | Questions and answers |
| `src/data/contact.ts` | Final call to action, contact section, WhatsApp/email, form options and destination |
| `src/data/arabic.ts` | Arabic words for `/ar` and `/ar/work/<slug>`: every section, matched to the English items by `id` / `slug`. Switches, hidden and demo flags come from the English files, so both languages always show the same sections |

Lists can be reordered by moving entries, shortened by deleting entries and extended by copying an entry.

## Switches

- **Whole sections:** `site.sections` in `site.ts`. For example, `pricing: false` removes the pricing section and its menu link. Currently off: about ("Why work with Nat"), caseStudies (also hides the `/work` pages) and results, as well as pricing.
- **One item:** add `hidden: true` to a stat, logo, case study, metric or testimonial.
- **One service:** `enabled: true/false` in `services.ts`. Disabled services disappear from the cards, the form and the emails.
- **Pricing section:** off (`site.sections.pricing = false`): the site publishes no prices. To bring back the engagement models, set it to `true`; prices stay hidden unless `pricing.showPrices` is `true`. Each model also has its own `enabled`.
- **Budget question in the form:** off (`inquiryForm.askBudget = false` in `contact.ts`).
- **Mobile sticky button:** `site.sections.stickyMobileCta`.

A section also hides itself when it has nothing left to show, for example when every testimonial is hidden.

## Demo content (read before launch)

Items marked `demo: true` are placeholders: sample stats, placeholder logos, the three fictional case studies, the illustrative metrics and the placeholder testimonials. While they are visible they always carry a "Sample", "Placeholder", "Demo project" or "Illustrative" label.

**Before launch, set `showDemoContent: false` in `site.ts`.** Every demo item disappears at once, and the trust bar, case studies, results and testimonials sections hide themselves until real content is added.

To replace a demo item with real content:

1. Replace its text, numbers and names with verified facts.
2. Delete its `demo: true` line.
3. Only publish numbers you can prove, logos you have permission to show, and testimonials the client has approved word for word.

## Images

- **Client logos:** put files in `public/clients/` and add an entry in `statistics.ts` with `logo: "/clients/name.webp"` and the file's `width` and `height` (add `scale` if one looks small). They scroll in a moving banner under the trust heading (a static row for visitors who prefer reduced motion). Add `url` to make a logo a link.
- **Case study covers:** put files in `public/work/<slug>/` and set `thumbnail: { src: "/work/<slug>/cover.jpg", alt: "…" }`. Without a thumbnail, a typeset cover is built from `cover` (headline, caption, pastel).
- **Case study gallery:** give each gallery entry a `src`. Entries without one show a labelled "Image placeholder".
- **Testimonial photos and company logos:** `photo` and `companyLogo` in `testimonials.ts`. Without a photo, the client's initials are shown.
- **Portrait:** `site.heroPhoto` in `site.ts`.

Use JPG or WebP for photos (about 1600px wide is plenty) and SVG for logos. Always write a short, descriptive `alt`.

## Booking, WhatsApp and email

- `site.cta.bookingUrl`: a Calendly, Cal.com or similar link. When set, every "Book a Free Discovery Call" button opens it. When empty, the buttons open the inquiry form with "Book a free discovery call" selected.
- `contactChannels.whatsappNumber` in `contact.ts`: digits in international format (e.g. `201001234567`). Shows a "Chat on WhatsApp" button beside the form.
- `contactChannels.email`: shows an "Email me" link.

## Connecting the inquiry form

The form posts to `/api/inquiry`, which validates the inquiry, checks for spam and emails it to Nat through [Resend](https://resend.com). The visitor's address is set as reply-to, so Nat can answer from her inbox.

1. Create a Resend account, verify the sending domain, and create an API key.
2. Set these environment variables (locally in `.env.local`, in production in the hosting dashboard):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`: where inquiries go (comma separated for several)
   - `CONTACT_FROM_EMAIL`: e.g. `Nat. Website <hello@your-domain.com>`
   - `NEXT_PUBLIC_SITE_URL`: the live address, e.g. `https://marketingwithnat.com`
3. Redeploy and send a test inquiry.

Until these are set, the form shows "Email service is not configured yet" and points visitors to Instagram. It never pretends that an inquiry was sent.

**Other destinations (CRM, Google Sheets, Zapier, HubSpot…):** either change `inquiryForm.endpoint` in `contact.ts` to a URL that accepts the same JSON body and answers `{ "ok": true }`, or keep `/api/inquiry` and add a second call after the email is sent in `src/app/api/inquiry/route.ts`. The submitted fields are defined once in `src/lib/inquiry-schema.ts`.

**Previews without email:** `inquiryForm.mode = "demo"` sends nothing and tells the visitor so on screen. Never leave demo mode on a live site.
