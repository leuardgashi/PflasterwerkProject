# PFLASTERWERK web

Frontend foundation for a future German concrete paving and outdoor surfaces website. PFLASTERWERK is a temporary name; the company's identity and business model have not been supplied.

## Stack and prerequisites

React 19, JavaScript/JSX, Vite 8, modern CSS, npm, and ESLint. Use Node.js 20.19+ or 22.12+ as required by Vite 8, and npm with the provided `package-lock.json`.

## Local development

Run these commands from `pflasterwerk-web/`:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run test
```

`npm run preview` serves a local preview of the built assets. Neither the dev server nor the preview command supplies production security headers.

## Structure and status

`src/App.jsx` is the minimal app composition, `src/config/site.js` holds public site settings, and `src/styles/global.css` provides baseline CSS. Additional areas are created when their first real feature is implemented. There is no routing, data collection, or backend integration.

Current phase: **01 — Foundation, Architecture & Security**. See [project scope](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), and [roadmap](docs/ROADMAP.md). Future contributors should read [AGENTS.md](AGENTS.md).
