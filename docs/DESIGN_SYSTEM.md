# Design system reference

## Direction and status

The working visual language is restrained, architectural, and editorial: clear alignment, durable material colors, strong typography, square or subtly rounded edges, and little ornament. It is a starting point, not approved client branding. PFLASTERWERK and the lower section copy are temporary preview content. The Phase 02 specimen screen was removed when the Phase 03 layout replaced it.

## Color

Source of truth: `src/styles/tokens.css`.

| Palette token | Value | Intended use |
| --- | --- | --- |
| `--color-primary` / `--color-text` | `#222522` | Headings, body text, primary actions |
| `--color-background` | `#F6F5F1` | Page background |
| `--color-surface` | `#FFFFFF` | Raised reading surfaces and inverse text |
| `--color-concrete` | `#B2B2AA` | Material reference and decorative areas |
| `--color-accent` | `#A18B70` | Decorative accents, not small text |
| `--color-text-muted` | `#666A65` | Secondary text |
| `--color-border` | `#DDDED8` | Dividers and surface boundaries |

Semantic action, focus, disabled, success, and error tokens separate purpose from palette. Primary buttons use white text on `#222522`; secondary buttons use dark text and border on the warm background. Text actions use `#6E5740`. Focus uses a 3px `#745A3E` outline with 3px offset. Disabled colors communicate state but are not relied on as the sole signal; the native `disabled` attribute also prevents interaction. Success and error colors are reserved for future validated feedback.

Calculated WCAG contrast ratios for actual text combinations: primary on warm background 14.2:1, white on primary 15.5:1, muted on warm background 5.05:1, text action on warm background 6.21:1, focus on warm background 5.88:1. The raw accent on the warm background is only 2.99:1 and must not be used for ordinary text. Recheck combinations when colors or surfaces change.

## Typography

Manrope variable, normal style, weight 200–800, is bundled as a 24.5 KB Latin WOFF2 under `src/assets/fonts/` with `font-display: swap` and system fallbacks. It covers the current German and English preview; other writing systems or italic styles would need review. Source: Fontsource `@fontsource-variable/manrope` 5.3.2, originally from the Manrope Project Authors. License: [SIL Open Font License 1.1](licenses/MANROPE-OFL.txt). The font package was used to source the asset and is not a runtime dependency.

The hierarchy uses tokens and responsive `clamp()` values:

| Role | Token / class | Use |
| --- | --- | --- |
| Display | `--font-size-display`, `.type-display` | Large editorial sample, not an automatic heading level |
| H1–H6 | `--font-size-h1` … `--font-size-h6`, `.type-h1` … `.type-h6` | Semantic page headings or visual specimens |
| Body | `--font-size-body`, `.type-body` | Long-form copy with 1.7 line height |
| Small/caption | `--font-size-small`, `--font-size-caption` | Supporting copy, captions |
| Label/button/navigation | matching `--font-size-*` tokens | Controls and concise wayfinding |

Use semantic heading elements for real headings; visual typography classes do not change semantics. Keep long text near 65–70 characters per line. Check German compound words and English phrases at narrow widths.

## Spacing and layout

Spacing tokens follow a four-pixel rhythm from `--space-1` (4px) through `--space-24` (96px). Use them for component gaps and section rhythm. `--gutter` scales from 16px to 64px, `--section-space` from 48px to 96px, `--content-max` is 80rem, and `--content-narrow` is 52rem. The Container component handles maximum width and horizontal padding; its `narrow` option is for reading areas. Section supplies consistent vertical spacing and a divider.

The layout is mobile first. Below 640px, typography specimens stack and buttons wrap. At 640px and above, the specimen grid uses a label column and a flexible content column. The fluid gutters and max widths also cover the 1024px and 1440px reference widths without extra device-specific layouts. Ordinary content should remain usable at 320px without horizontal scrolling.

## Components

- `Button`: native `button`, default `type="button"`, `primary`, `secondary`, or `text` variant, `standard` or `small` size, optional decorative icon, and native disabled state. Use anchors for navigation.
- `Container`: use once per content band; use `narrow` for text-focused sections.
- `Section`: semantic section with shared spacing; pass the ID of its visible heading through `labelledBy`.
- `SectionHeading`: optional eyebrow and description; choose the heading level to preserve the document outline.
- `LanguageSwitcher`: compact DE/EN buttons with translated labels and `aria-pressed`, now in the desktop header and mobile disclosure.

Components in `src/shared/` must remain independent of business features and accept translated content through props.

## Phase 03 layout

The sticky header has a white surface, restrained bottom rule, typographic temporary wordmark, spaced text links, compact language control, and a square contact action. Below 75rem the header shows a 44px menu toggle and a disclosure panel below the brand row. Links and language controls are hidden while the disclosure is closed. The menu closes on Escape, selection, or a switch to desktop width. Native fragment navigation uses `scroll-margin-top` to clear the header; smooth scrolling is disabled by the global reduced-motion rule.

The early homepage used one H1 and temporary section targets for anchor verification. Subsequent phases replaced them with dedicated features. The footer uses the charcoal primary token with light text, a three-column layout that stacks on narrow screens, and native `<details>` for provisional legal notices. Both legal notices require actual content and review before release.

## Phase 04A hero

The hero begins below the existing white sticky header without an extra band or overlay. A narrow uppercase introduction and large Manrope headline anchor the left side; supporting copy and two native-link actions align on the right at wider widths. The primary action uses the existing dark action colors and square geometry; the secondary action is a clearly underlined text link. Below 900px the text stacks, and below 600px the primary action fills the available line. The headline scales from 2.5rem on narrow screens to at most 5.5rem. No essential text overlays the photo.

The wide courtyard image is a generated concept, visibly captioned in both languages. It illustrates concrete paving in an architectural outdoor setting; it is not a company project. The image uses an intrinsic 1600 × 900 ratio, fixed CSS aspect ratios, and `object-fit: cover` to reserve space and crop predictably. The mobile crop favors the paved foreground. Two local JPEG sizes are available; a client-approved photograph should replace them when supplied. A suitable replacement needs a visible, realistic paving surface, believable material details, usable wide and narrow crops, documented rights, and no watermarks. The [asset record](../src/assets/images/README.md) holds source and usage details.

## Phase 04B products

The products band follows the hero with a white reading surface, a split heading/disclosure area, and substantial space around photography. A large featured paving-stones entry precedes four supporting entries in a two-column grid; all entries stack at narrow widths. Fine rules and quiet numbering provide hierarchy without card borders or shadows. Photography is cropped with `object-fit: cover` while intrinsic dimensions reserve layout space. The images show five visually different material forms. Both the illustrative range and generated imagery are disclosed visibly, with a single square contact action at the section end. The concepts need client visual and publication-rights review before public release.

## Phase 04C applications and quality

Applications uses the warm page background to follow the white product catalogue. Six wide architectural settings form a balanced three-column gallery on desktop, two columns on tablet, and one column on narrow screens. Each image shows paving in spatial context rather than a material close-up; concise headings and descriptions sit below the image. The quality section follows as a charcoal typographic band with a strong headline and five separated benefit rows. Its visual order matches DOM order. White text on `#222522` is 15.49:1; light body text `#E0E4DC` is 12.02:1; the light eyebrow `#DFD3C3` is 10.51:1. The `#6B706B` separators are non-text rules at 3.06:1. The dark band gives the image-heavy homepage a deliberate pause without extra photography. Client imagery and copy approval remain outstanding.

## Phase 05A inspiration and company

The white Inspiration section follows the charcoal quality band. Its editorial rhythm uses one wide lead photograph, two balanced supporting concepts, and a wide closing photograph. Caption rules and small indexes give orientation without cards, shadows, overlays, or essential hover content. The subjects move from residential courtyard to planted garden, urban paving, and terrace, with paving visible in every image. At tablet widths the wide items place captions below; below 700px all concepts stack in reading order. Fixed aspect ratios and native image dimensions reserve space. The explicit concept and AI-image disclosures stay beside the introduction. The gallery is static: enlargement would add focus and modal complexity without improving the present content.

The company section returns to the warm background and relies on an asymmetrical headline and two text paragraphs instead of another photograph or benefit grid. Its preview notice has a quiet top rule. No extra contact action was added because the header and previous sections already point to `#contact`. The sequence from image-led gallery to typography-led company introduction provides a calmer lead-in to contact. Final typography, imagery, and business copy await client review.

## Phase 05B contact

The white contact section forms a clear conclusion before the dark footer. On desktop, a large introductory heading sits beside a compact form; below 900px they stack. Form fields use visible labels with explicit required or optional text, restrained warm surfaces, square corners, and a 50px minimum control height. At narrow widths, paired fields and the submit area stack. The privacy preview notice appears before the inputs. Error text accompanies a stronger border and an accessible association, so color is not the only signal. The first invalid field receives focus after an invalid attempt. The valid preview status remains beside the button and never claims transmission. Existing global focus outlines and reduced-motion rules apply; no animation or extra imagery was added.

## Phase 06 refinements

Applications uses image-led, unnumbered captions to distinguish use cases from the numbered product catalogue and inspiration gallery. Its two-column layout now begins at 600px, reducing the long single-column sequence at 640px; the responsive `sizes` hint follows that breakpoint. On narrower screens, the gallery gap uses `--space-8` to keep the six examples readable with less empty scrolling. The Applications contact link is underlined text with a 48px target, making it secondary to the product catalogue's solid action. The hero and Applications descriptions are more specific in both languages. Existing colors, typography tokens, image assets, global section spacing, header breakpoint, form controls, and focus treatment remain appropriate after review. See [the UX review](UX_REVIEW.md) for viewport evidence and outstanding zoom verification.

## Accessibility and anti-patterns

Target WCAG 2.2 AA for implemented UI. Keep semantic landmarks/headings, 44px or larger button targets, visible keyboard focus, adequate text contrast, native disabled behavior, updated document language, and reduced-motion handling. Verify with keyboard and at narrow widths whenever a component changes. The current preview is a foundation, not a whole-site WCAG certification.

Avoid gradients, glass effects, heavy shadows, neon accents, rounded card grids, decorative floating shapes, flag icons for language, motion without purpose, and unnecessary icon libraries. The company copy and contact form remain a provisional concept, not an approved public service.
