# Architecture

## Structure and boundaries

Use simple React composition and explicit relative imports. App composes the page and shared layout; page sections use shared UI and static public config. Shared modules must not import page or business feature modules. Config does not import presentation. Avoid cycles and directories without working code.

- `src/App.jsx`: imports the single i18n instance, then composes MainLayout and HomePage.
- `src/layouts/MainLayout.jsx`: one main landmark, shared Header and Footer, and full-height flex shell.
- `src/layouts/Header/`: skip link, sticky wordmark, desktop links, contact action, LanguageSwitcher, and local mobile disclosure state.
- `src/layouts/Footer/`: navigation, contact link, copyright, and native legal preview disclosures.
- `src/pages/home/`: composes HeroSection, ProductsSection, ApplicationsSection, QualitySection, ProjectsSection, CompanySection, and ContactSection.
- `src/features/hero/`: hero-specific markup, responsive styling, and local image imports; no shared component imports the feature.
- `src/features/products/`: category data, image imports, presentation, and styles; copy remains in locale dictionaries.
- `src/features/applications/`: static use-case records, local image imports, presentation, styles, and tests; copy remains in locale dictionaries.
- `src/features/quality/`: static benefit keys, typographic section, styles, and tests; copy remains in locale dictionaries.
- `src/features/projects/`: four static concept records with IDs, translation keys, local responsive image imports and intrinsic dimensions; the section and item components own the editorial gallery. It is deliberately static, with no fake project links or lightbox.
- `src/features/company/`: typography-led provisional introduction; interpolates the temporary public brand from `src/config/site.js` through the existing dictionaries.
- `src/features/contact/`: ContactSection composes the section, ContactForm owns temporary input state, `contactForm.config.js` defines fields and allowed project types, `contactForm.validation.js` returns pure error IDs, and `contactInfo.js` validates optional public contact details before rendering native links.
- `src/assets/images/`: local responsive image variants and their source/use record.
- `src/config/navigation.js`: stable IDs, fixed fragment URLs, and translation keys shared by header, page, and footer.
- `src/config/site.js`: public brand, supported/default languages, and null until verified public contact details.
- `src/shared/components/ui/`: business-independent Button, Container, Section, SectionHeading, and LanguageSwitcher.
- `src/styles/`: tokens, local font, reset, typography, focus, and reduced-motion defaults.
- `src/i18n/`: bundled dictionaries, preference handling, metadata sync, and one i18next instance.

Future providers, routing, other business features, and services remain deferred until a concrete use. Header and Footer do not depend on HomePage or HeroSection. HeroSection owns the one page H1 and uses static fragment destinations from navigation config. CSS custom properties and adjacent component styles own visual values. Container uses fluid gutters and a maximum width. The image is imported through Vite from `src/assets/images/`, allowing hashed production files; its 800px and 1600px JPEG variants are selected by native `srcSet`/`sizes`. The asset record lives beside the images.

## Navigation and responsive state

Native fragments provide navigation, direct URLs, and browser history without a router, scroll listener, or history manipulation. Every configured fragment has a unique section ID. The sticky header uses CSS positioning and sections use `scroll-margin-top` so headings remain visible. Smooth scrolling respects reduced-motion preferences.

The header switches to mobile presentation below 75rem based on navigation fit. Header owns its disclosure state. Closed links are in a hidden native element and cannot receive focus. Selecting a link or the skip link closes it; Escape closes it and returns focus to the toggle. Media-query, window resize, and root ResizeObserver changes reset the open state on desktop. There is no overlay, focus trap, or scroll lock.

The Phase 02 design system preview source and demo translations were removed from runtime. Its reusable components, tokens, tests, and design reference remain. There is no public preview route or production import.

## Internationalization

`src/i18n/index.js` initializes one i18next instance with react-i18next and locally bundled `de.json`/`en.json` before React renders. `siteConfig` is authoritative for supported and default languages; German is the first-visit default and fallback. No browser-language detection or network fetch is used.

`languagePreference.js` reads only `pflasterwerk.language` from localStorage, validates it, and handles storage exceptions. Only an explicit selection writes the preference. LanguageSwitcher calls `changeSiteLanguage` without reloading. The i18next `languageChanged` listener updates `html[lang]`, the document title, and the meta description. All content uses plain translation strings and React escaping. Keep German and English keys in parity.

The static HTML starts in German for first paint. Robots `noindex, nofollow` is a preview setting, not a security control. Distinct public locale URLs and hreflang require a later production SEO decision.

## Future integrations

Isolate external requests from components in `services/` when needed. Treat CMS/API responses as untrusted, handle errors explicitly, and require server-side validation and access controls before connecting forms.

## Phase 04B products

The products section has one H2 and five H3 category headings. Its first category is featured; the remaining four form a two-column editorial grid on wider screens and stack on mobile. Category images use native `srcSet`/`sizes`, intrinsic dimensions, lazy loading, and translated descriptive alt text. Static records contain IDs, translation keys, local image references, and presentation metadata only. The single section action is a native `#contact` fragment link. No product detail routes, prices, stock data, or request handling exist.

## Phase 04C applications and quality

At the close of Phase 04C, HomePage composed HeroSection, ProductsSection, ApplicationsSection, QualitySection, then three navigation placeholders. The navigation configuration remains unchanged; `quality` is a semantic section outside the primary navigation. Applications owns six use-case records containing stable IDs, translation keys, and local 640/1280px image references. Its rendering and gallery styling stay in the feature. Quality owns five benefit keys and a CSS-driven typographic list. Both features resolve all copy through the existing dictionaries and add no state, service, or dependency. Application images use native responsive selection and lazy loading; the one application action is the fixed `#contact` fragment.

## Phase 05A inspiration and company

At the close of Phase 05A, HomePage replaced the projects and about placeholders with their feature sections and retained the contact placeholder. The `#projects` destination is labeled Inspiration until verified company work exists. Gallery records keep translation keys separate from content and use 640/1280px local JPEG variants with native responsive selection, intrinsic dimensions, and lazy loading. Wide first and last concepts alternate with two paired images; all stack in source order on mobile. Static presentation gives a complete experience without modal state or additional JavaScript. The company section uses one H2, two paragraphs, and a visible preview statement; its brand is centralized and safely interpolated. Existing contact actions in the hero, products, applications, and header are sufficient, so this section adds no redundant action.

## Phase 05B contact preview

HomePage now replaces the `#contact` placeholder with ContactSection. The form uses local React state for values, touched fields, submission attempt, and preview feedback. Pure validation handles missing and unexpected types, length limits, email and telephone syntax, and the configured project-type allowlist; it returns error IDs translated at render time, so language switching preserves values and updates errors. `noValidate` allows the React handler to provide consistent localized feedback; `onSubmit` prevents native navigation, and `method="dialog"` provides a non-network native fallback. The button validates input and truthfully states that no inquiry was sent. No backend adapter, fetch, storage, form URL, or service layer exists. Future real submission requires a separately authorized backend and privacy/security design; client-side validation is not a trust boundary.
