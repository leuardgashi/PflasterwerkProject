# Phase 06 UX review

Review date: 2026-12-09. Scope: the existing bilingual homepage concept, inspected first on the rendered Vite development site and then refined in place. This is an implementation review, not client approval or a WCAG certification.

## Findings and changes

| ID | Priority | Area and observed problem | Correction | Verification |
| --- | --- | --- | --- | --- |
| UX-01 | Medium | Hero, DE/EN: the support text used a generic quality claim and did not identify concrete paving on the first screen. | Replaced it with specific subject matter: concrete pavers and slabs for paths, patios, and other outdoor spaces. | Rendered copy and hero tests in both languages. |
| UX-02 | Medium | Applications repeated the Product catalogue's numbered image-caption pattern and solid contact button. | Removed decorative application numbers; kept category headings and descriptions. Changed the section contact action to an underlined, 48px-high text link. | Rendered 1200px and 640px views; native `#contact` destination retained. |
| UX-03 | Medium | At 640px, all six Applications entries stayed in one column because the mobile breakpoint extended to 699px. The section was unnecessarily long for a tablet width. | Begin the two-column gallery at 600px, update image `sizes`, and tighten the single-column gallery gap below 600px. | At 640px the rendered grid measured two columns of about 277px and a section height of 1,669px. |
| UX-04 | Low | The Applications heading and introduction repeated broad “possibilities” language already used in Products. | Reworded both locales around the actual use cases and surface design needs. | Dictionary key parity and rendered DE/EN copy checked. |

## Areas retained after review

The 1200px desktop header fits in DE and EN; below that width the menu provides its links and language control. Its breakpoint, Escape handling, focus restoration, and native anchors need no design change. The product feature entry, charcoal Quality band, static inspiration gallery, provisional company section, contact form, and dark footer retain their established layout. Each still contributes a distinct role to the page. All five products, six applications, four inspiration concepts, and their illustrative or AI disclosures remain. The 16 local photographs and their variants were retained; no new image or dependency was justified by the rendered review. The gallery still presents ideas rather than company projects.

## Responsive and interaction evidence

The development preview was checked in both languages at 320×568, 360×800, 390×844, 430×932, 640×900, 768×1024, 1024×768, 1199×900, 1200×900, 1280×800, 1440×900, and 1920×1080. At each size, `document.documentElement.scrollWidth` did not exceed `innerWidth`, and heading, button, and legal-summary content had no measured internal clipping. The menu was present through 1199px and desktop navigation from 1200px. This measurement does not replace a visual review of every scroll position.

The production preview was additionally checked at 599px and 600px in both languages. Applications changes from one to two columns at that edge without document overflow or clipped category headings.

At 320px the form's invalid submission marked three required fields and focused the first; a corrected fictional entry produced a status explicitly saying no inquiry was sent. Switching EN to DE preserved entered values and translated that status. A reload cleared form values and feedback while retaining the selected language. Both provisional footer disclosures opened together at 320px without document overflow. Menu selection closed the menu, and Escape returned focus to its toggle. The development browser console showed no warnings or errors after these interactions. Unit tests cover the form's non-network behavior; browser tooling did not provide an independent network or storage trace.

The built assets were also served with `npm run preview` and checked in the browser. The German Contact anchor resolved with its heading below the sticky header; at 320px the page had no document overflow. At 640px the English Applications gallery remained two columns without overflow. Scrolling through all 16 images loaded every file without a broken image, and the production-preview console showed no warnings or errors. The local preview server does not provide or verify deployment security headers.

## Remaining manual verification

The in-app browser offered viewport overrides but no zoom control. Sending Ctrl+Plus as a page key event did not change browser zoom, so **true 200% zoom is unverified**. In Chrome or Edge, set the browser zoom menu to 200% at a normal desktop window size; record the displayed zoom level. In DE and EN, inspect the header/menu, all sections and long words, the contact form in initial and invalid states, and both open legal notices. Check for horizontal scrolling, clipped text, overlapping controls, and hidden focus. Return zoom to 100% afterward.

The browser screenshot API displayed viewport captures but the full-page capture timed out and no workspace export was available. No before/after screenshot files are claimed. If permanent review artifacts are needed, manually capture before and after desktop DE and mobile DE, plus after desktop EN, mobile EN, invalid form, and valid preview result under `artifacts/phase-06/`.

## Quality gates and size

The default `npm run test` passed 46 tests in 17 files before and after the refinements. `npm run lint`, `npm run build`, `npm audit --audit-level=low`, and `git diff --check` passed; the network-enabled audit reported zero vulnerabilities. No dependency or image asset changed. Against the Phase 05B reported baseline, production JS changed from 318.20 to 318.00 KB (gzip 98.66 to 98.69 KB), CSS from 25.57 to 25.32 KB (gzip stayed 4.85 KB), and the 32 stored JPEG variants stayed at 5,159,535 bytes.

Client visual/content approval, image publication rights, verified company/contact facts, final catalogue and real references, final legal/privacy text, production hosting security headers, network/storage tracing, and release performance measurements remain outside Phase 06.
