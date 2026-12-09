# PFLASTERWERK web

Frontend foundation for a future German concrete paving and outdoor surfaces website. PFLASTERWERK is a temporary name; the company's identity and business model have not been supplied. The Phase 06 homepage concept includes the hero, illustrative products and applications, general material benefits, architectural inspiration, a provisional company presentation, and a contact preview form. It is not an approved public website or an operational inquiry service.

## Stack and prerequisites

React 19, JavaScript/JSX, Vite 8, CSS, i18next/react-i18next, Vitest, npm, and ESLint. Use Node.js 20.19+ or 22.12+ as required by Vite 8, and npm with the provided `package-lock.json`.

## Local development

Run these commands from `pflasterwerk-web/`:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run test
npm audit --audit-level=low
```

`npm run preview` serves a local preview of the built assets. Neither the dev server nor the preview command supplies production security headers.

## Structure and status

`src/App.jsx` composes `MainLayout` and `HomePage`. The hero, product, application, quality, inspiration, and company features provide the existing bilingual presentation. `src/features/contact/` owns the new contact section, a five-field inquiry form, pure validation, and preview-only feedback. **Validate inquiry / Anfrage prüfen never sends a message:** values stay in component memory and are lost on refresh. Use fictional test values only. Public contact details in `src/config/site.js` remain null until verified; no fake email, phone, address, or hours are shown. The sticky header, footer, and section anchors use `src/config/navigation.js`; the footer's legal notices remain provisional. German is the default, while only an explicitly selected valid language is stored under `pflasterwerk.language`. There is no routing, inquiry backend, or form data persistence.

Current stage: **06 — Responsive, UI/UX & Visual Refinement**. The primary homepage sections are implemented as a client concept. The hero now names concrete paving explicitly; Applications has a more compact layout and a quieter contact action. The [Phase 06 UX review](docs/UX_REVIEW.md) records findings, tested widths, and remaining manual checks. The hero, product, application, and inspiration images are AI-generated illustrations and are visibly identified as such; [the image record](src/assets/images/README.md) documents their source, sizes, and release review. Inspiration is not a company project portfolio. Run `npm run lint`, `npm run test`, `npm run build`, and `npm audit --audit-level=low` after changes. See [design system](docs/DESIGN_SYSTEM.md), [project scope](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), and [roadmap](docs/ROADMAP.md). Future contributors should read [AGENTS.md](AGENTS.md).
