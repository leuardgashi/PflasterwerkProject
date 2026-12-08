# Architecture

## Structure and boundaries

Use simple React composition and explicit relative imports. App composes the page and shared layout; page sections use shared UI and static public config. Shared modules must not import page or business feature modules. Config does not import presentation. Avoid cycles and directories without working code.

- `src/App.jsx`: imports the single i18n instance, then composes MainLayout and HomePage.
- `src/layouts/MainLayout.jsx`: one main landmark, shared Header and Footer, and full-height flex shell.
- `src/layouts/Header/`: skip link, sticky wordmark, desktop links, contact action, LanguageSwitcher, and local mobile disclosure state.
- `src/layouts/Footer/`: navigation, contact link, copyright, and native legal preview disclosures.
- `src/pages/home/`: composes HeroSection and five translated, temporary section targets.
- `src/features/hero/`: hero-specific markup, responsive styling, and local image imports; no shared component imports the feature.
- `src/assets/images/`: local responsive image variants and their source/use record.
- `src/config/navigation.js`: stable IDs, fixed fragment URLs, and translation keys shared by header, page, and footer.
- `src/config/site.js`: public brand and supported/default languages.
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
