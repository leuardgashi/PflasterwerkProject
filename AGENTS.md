# Repository instructions

- Purpose: build a professional frontend for a German concrete paving and outdoor surfaces business. PFLASTERWERK is a temporary brand; do not invent company facts.
- Stack: React, JavaScript/JSX, Vite, CSS, npm. Keep the existing toolchain unless a change is justified and verified.
- Work only in the authorized roadmap phase. Preserve unrelated user edits, inspect the current state first, and do not commit, push, branch, or implement later-phase features without instruction.
- Architecture: app composition may use pages and providers; pages may compose layouts and features; features may use shared modules, public config, and suitable services. Shared and config modules must not import features or presentation respectively. Avoid cycles and speculative abstractions. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- Name components in PascalCase, functions and variables in camelCase, and hooks with `use`. Prefer small functional components, named exports where useful, composition, and readable code. Keep ESLint and React Hooks checks active.
- Treat all browser code and `VITE_` variables as public. Never commit secrets. Use React escaping, avoid `dangerouslySetInnerHTML`, `eval`, unreviewed third-party scripts, and storing sensitive data in browser storage. See [docs/SECURITY.md](docs/SECURITY.md).
- German (`de`) is the default; English (`en`) is secondary. Future business copy belongs in translation files under `src/i18n/` with feature-oriented, stable keys, not hardcoded in components. Full i18n starts in Phase 02.
- Use semantic HTML, keyboard access, visible focus, meaningful text alternatives, and reduced-motion support. Check responsive behavior as UI grows.
- Add dependencies only for concrete needs; review their purpose, compatibility, lockfile change, and audit results. Do not force security upgrades.
- Add meaningful tests for behavior and run lint, build, tests, and audit when available. Report checks actually run and any blockers.
- Update relevant README and docs when decisions or scope change. Use [docs/PROJECT.md](docs/PROJECT.md) and [docs/ROADMAP.md](docs/ROADMAP.md) for scope and phase boundaries.
