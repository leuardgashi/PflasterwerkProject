# PFLASTERWERK web

Frontend foundation for a future German concrete paving and outdoor surfaces website. PFLASTERWERK is a temporary name; the company's identity and business model have not been supplied. The current Phase 04C homepage concept includes the hero, illustrative products and applications, general material benefits, and temporary later-section targets. It is not an approved public website.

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

`src/App.jsx` composes `MainLayout` and `HomePage`. `src/features/hero/` owns the bilingual editorial hero, two native anchor actions, and its local conceptual image. The products section presents five illustrative material categories; the applications section presents six illustrated use cases; the quality section presents five conditional material benefits. Projects, about, and contact remain navigation placeholders. The sticky header has desktop links and an accessible mobile disclosure; both, the footer, and the section targets use `src/config/navigation.js`. Native fragment links navigate within the page. The footer uses native legal disclosures containing clearly marked preview notices. `src/styles/` contains tokens and global typography; `src/shared/components/ui/` contains foundational components; `src/i18n/` contains bundled German/English dictionaries, language preference handling, and metadata updates. `src/config/site.js` remains the public settings source. German is the default, while an explicitly selected valid language is stored under `pflasterwerk.language`. There is no routing, data collection, or backend integration.

Current stage: **04C — Applications, Material Benefits & Homepage Cohesion**. The hero, product, and application images are AI-generated illustrations and are visibly identified as such; [the image record](src/assets/images/README.md) documents their source, sizes, and release review. The Phase 02 design system preview source was removed after its shared components and tokens were retained. See [design system](docs/DESIGN_SYSTEM.md), [project scope](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), and [roadmap](docs/ROADMAP.md). Future contributors should read [AGENTS.md](AGENTS.md).
