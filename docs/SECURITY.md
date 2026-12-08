# Security

## Principles and current controls

Assume browser code and external content are untrusted. The Phase 04A hero, Phase 04B products, and Phase 04C applications and quality sections use React text escaping, bundled translations, static fragment links, and local raster assets. The app contains no form, analytics, tracking, cookies, external scripts, or personal-data collection. Only the non-sensitive selected language is persisted locally. The Vite development server keeps its default host behavior; no external bind, wildcard allowed hosts, or proxy was added.

## Secrets and dependencies

All `VITE_` variables and config values are public in built assets. Store no private keys, passwords, or tokens in source or frontend environment files. Local `.env` variants are gitignored; `.env.example` has no values. Keep `package-lock.json` tracked and install with `npm ci` in reproducible environments. Add dependencies only for actual needs, review them, run `npm audit` when the registry is reachable, and never apply `npm audit fix --force` blindly.

## XSS and data protection

Keep React's default escaping. Translations are bundled plain strings; React renders them as text, including interpolated values. Do not use translation HTML features, `dangerouslySetInnerHTML`, `eval`, the `Function` constructor, or unreviewed third-party scripts. Treat future CMS and API content as untrusted; validate and encode it in its output context. Direct DOM changes are limited to the document language and metadata. Do not store sensitive data in localStorage or sessionStorage or log it. The only stored value is `pflasterwerk.language`, validated against `siteConfig.supportedLanguages`; read/write failures do not stop rendering.

Manrope is a local WOFF2 asset sourced from `@fontsource-variable/manrope` 5.3.2 (SIL OFL 1.1; see [license](licenses/MANROPE-OFL.txt)). No runtime font CDN or executable asset is used. Review new font sources and licenses before adding them.

The hero, five product images, and six application images are AI-generated concepts stored as local JPEG files. [Their asset record](../src/assets/images/README.md) identifies origin, sizes, illustrative status, and unresolved publication-rights review. Future external photos must have documented reuse rights and be checked before bundling; prefer standard raster formats. Do not embed third-party image hosts or unreviewed SVG files. The generated images do not depict verified client work.

Any future inquiry interface needs clear privacy information, minimal collection, transport security, server-side validation, rate limiting/abuse controls, retention rules, and secure handling of submissions. Client-side validation is for user experience only.

The Phase 04B categories contain no manufacturer identifiers, prices, verified technical claims, or user input. The only products action navigates to the existing contact placeholder. Their source and unresolved publication-rights review are recorded with the image assets.

Phase 04C application records contain no service promise, project reference, or technical classification. Benefits are phrased conditionally; suitability depends on selection, site, and construction. The application action is a fixed local fragment. New imagery is raster-only and locally bundled, with no external runtime requests or additional storage.

## Production deployment headers

These must be set and tested at the hosting platform, reverse proxy, or server. Vite config and frontend JavaScript do not enforce them:

- `Content-Security-Policy`: start from an asset-aware restrictive policy such as `default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`. Define explicit script, style, image, font, and connect sources after inspecting the final build and integrations. Avoid `unsafe-inline`, `unsafe-eval`, and broad wildcards; test with report-only before enforcing if needed.
- `Strict-Transport-Security`: enforce HTTPS after the domain and subdomain rollout is confirmed. Choose a suitable `max-age`; add `includeSubDomains` or preload only when all covered hosts are ready.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin` or a stricter business-approved setting.
- `Permissions-Policy`: disable unneeded browser capabilities such as camera, microphone, and geolocation.
- Prevent unauthorized embedding with CSP `frame-ancestors 'none'`; use `X-Frame-Options: DENY` as a legacy fallback if suitable.

The CSP example is a starting point, not a deployed policy. The local font asset requires a compatible `font-src 'self'` directive in the eventual policy. Browser support and final asset behavior must be verified at release. The preview's `noindex, nofollow` directive reduces indexing but does not provide confidentiality or access control; review it before production release.

## Verification status and limits

The navigation config contains only fixed local fragments; it does not accept untrusted destinations or manipulate browser history. Legal and privacy disclosures are explicitly provisional and do not constitute reviewed legal content. The app is frontend-only; it cannot protect server data or replace legal/privacy review. On 2026-12-08, Phase 04C lint, all 29 tests, and the production build passed. A network-enabled `npm audit --audit-level=low` reported zero vulnerabilities. No dependencies changed in this phase. Rerun these checks after dependency or deployment changes. Production headers remain unverified until a host is configured.
