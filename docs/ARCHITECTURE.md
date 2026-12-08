# Architecture

## Approach and current structure

Use feature-based modules with simple React composition and explicit imports. Create a directory only when it has working code. Phase 01 contains `src/App.jsx` (application composition), `src/config/site.js` (public settings), `src/styles/global.css` (global CSS), and `src/main.jsx` (React entry). The shell has no feature module yet.

Future areas: `app/` for providers and routing, `pages/` for page composition, `layouts/` for reusable layouts, `features/` for business functionality, `shared/` for reusable UI/hooks/utilities/validation, `services/` for external integrations, and `i18n/` for translations. These are responsibilities, not required empty folders.

## Dependencies and component conventions

- App composes pages and global providers; pages compose layouts and features.
- Features can import shared modules, public config, and appropriate services. Shared modules cannot import features; config cannot import UI. Keep dependencies acyclic.
- Keep business rules in their feature and external I/O in services when introduced. Avoid generic repositories or dependency injection without a real use case.
- Use PascalCase components, camelCase functions and variables, `use` hooks, focused functional components, and composition. Prefer named exports for reusable modules.
- Use explicit relative imports for now; add an alias only when it improves a larger module graph and tooling supports it consistently.

## Styling, state, and configuration

Global CSS contains only resets and browser-wide defaults. Feature and component CSS should remain close to their owner as the UI grows. A custom design system is Phase 02 work. Keep state local until shared state is demonstrated; no global state library is needed now.

`siteConfig` holds replaceable public values. Its values ship with the browser build and cannot hold secrets. The HTML language and title are static Phase 01 defaults and must be synchronized when later localization and branding are implemented.

## Internationalization and integrations

German (`de`) is the default and English (`en`) is supported. In Phase 02, put locale dictionaries under `src/i18n/` and use stable, descriptive keys grouped by feature (for example `home.intro.title`). Do not hardcode future business copy in JSX. Decide translation library, fallback behavior, document language updates, and language persistence during Phase 02.

Future services should isolate network requests from components, handle failures explicitly, and never trust returned content. Add server-side validation and access controls before connecting forms or CMS data.
