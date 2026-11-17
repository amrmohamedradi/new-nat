# Impeccable website audit and fixes

Date: 2026-11-17
Target: new-nat homepage, all displayed sections, navigation, inquiry form, footer and link previews.
Mode: Persuade, retaining the Signed Letter identity and the approved black blazer portrait.

## Result

Ten issue groups were addressed: five P1 accessibility or runtime issues and five P2 usability or consistency issues. No P0 issue was found in the exercised UI paths. This is a scoped implementation review, not a WCAG certification.

| Dimension | Score / 4 | Evidence and limits |
| --- | --- | --- |
| Accessibility | 3 | Contrast, keyboard paths, reduced motion, form recovery and no JavaScript fallback verified. Full screen reader testing remains outstanding. |
| Performance | 3 | Optimized portrait, successful production build and working images. No controlled Lighthouse or field performance measurement was performed. |
| Theming | 4 | Existing light brand palette retained, with accessible selection and control boundaries. Dark mode is not part of this product. |
| Responsive design | 3 | Chrome emulation at 320, 375, 768, 1024, 1440 and 1920 pixels, plus 200% text-size stress checks. Physical iOS and Android devices and other browser engines were not tested. |
| Implementation integrity | 4 | Existing components, real portrait and official logo retained; conceptual work remains explicitly labelled. |
| Total | 17 / 20 | Good within the tested scope. |

## Findings and fixes

| Severity | Problem and impact | Fix and location |
| --- | --- | --- |
| P1 | Open mobile navigation did not constrain keyboard focus or focus the destination after navigation. | Added Tab and Shift Tab wrapping and destination focus in src/components/layout/Navbar.tsx. Escape and resize recovery retain visible focus. |
| P1 | Entrance effects could leave a focused service or form invisible; CSS reveal content depended on JavaScript to become readable. | Reveal now opts into animation after mounting; focus completes service and form entrances. See Reveal.tsx, StaggerIn.tsx, ServiceRows.tsx and globals.css. |
| P1 | The one-time form entrance could trigger a GSAP refresh error while motion preferences and screen sizes changed. | Replaced its ScrollTrigger dependency with an independent visibility observer, retaining focus completion and cleanup in StaggerIn.tsx. |
| P1 | Pink contact signature measured 2.94:1 on paper, below the 3:1 large-text requirement. Selection colours and faint outline controls also had insufficient contrast. | Used pink deep for the contact signature and ink on butter for selection. Changed outline actions from 35% ink (2.04:1 on cream) and service chips from 45% ink (2.60:1) to 60% ink (3.87:1). |
| P1 | Enlarged text forced the inquiry grid and controls beyond their available width. | Added a zero-minimum grid track, wrapping labels and counters, minimum-height actions, and a container-aware header action. |
| P2 | Fields stayed editable during sending, so new edits could be discarded when the response cleared the form. | Editable inputs and service choices are disabled while sending; external service selection is ignored until completion. Errors restore editing and retain values. Reset focuses Full name. |
| P2 | Without JavaScript, form submission led to a raw API response. | A visible Instagram contact alternative replaces the form. Other reveal content remains readable. |
| P2 | Packaging artwork was sized from screen breakpoints, although it occupied a much smaller card. | Container-relative artwork dimensions and graphic type keep the two paper pieces inside their composition. |
| P2 | Global reduced-motion handling suppressed every transition indiscriminately. | Spatial motion is removed while brief colour, opacity and focus feedback remain. Script text no longer waits behind a mask. |
| P2 | Open Graph and Twitter cards still displayed the previous portrait. | Re-rendered both existing 1200 by 630 image files with the official logo and approved black blazer portrait. No photographic regeneration was used. |

## Verification

- 69 existing tests pass, including extended checks for protected fields during sending, form error descriptions and reset focus.
- Production browser checks use intercepted email requests, so no test emails are sent.
- Keyboard and synthesized touch checks cover mobile opening, focus wrapping, Escape, section navigation, focused animated content, pending form controls, error recovery, success and reset.
- No JavaScript rendering is checked separately. Repeated viewport, section scrolling and motion-preference sweeps cover animation lifecycle regression.
- Text contrast sampling, missing image checks and fragment destination checks cover the displayed content at six widths. Decorative artwork is excluded from text contrast sampling.
- ESLint and TypeScript checks pass. Production build succeeds.
- The Impeccable detector returned only two radius advisories for existing 2.5rem and 3.5rem sheet corners, both explicitly part of DESIGN.md. They were retained as intentional.

## Still needed before public launch

- Confirm the commercial licence for Birds of Paradise, or approve a replacement. The project currently records it as personal use only.
- Supply approved client work and testimonials. Illustrative concepts must remain labelled until then; the empty testimonial section correctly stays hidden.
- Complete and verify live email delivery and the public NEXT_PUBLIC_SITE_URL on the hosting environment. Live delivery and the final public domain were not verified in this UI pass.
- The design sidecar predates DESIGN.md. Impeccable document can refresh it while preserving the current guide; it was not rewritten as a side effect of this review.

The strongest parts of the site are its consistent palette, supplied brand type, real portrait, restrained signature moments and visible inquiry path. The fixes preserve those strengths.
