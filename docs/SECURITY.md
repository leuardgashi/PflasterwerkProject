# Security

## Principles and current controls

Assume browser code and external content are untrusted. The presentation sections use React text escaping, bundled translations, static fragment links, and local raster assets. Phase 05B adds a local-only preview form. The app contains no analytics, tracking, cookies, external scripts, or transmitted personal-data collection. Only the non-sensitive selected language is persisted locally. The Vite development server keeps its default host behavior; no wildcard allowed hosts or proxy was added.

## Secrets and dependencies

All `VITE_` variables and config values are public in built assets. Store no private keys, passwords, or tokens in source or frontend environment files. Local `.env` variants are gitignored; `.env.example` has no values. Keep `package-lock.json` tracked and install with `npm ci` in reproducible environments. Add dependencies only for actual needs, review them, run `npm audit` when the registry is reachable, and never apply `npm audit fix --force` blindly.

## XSS and data protection

Keep React's default escaping. Translations are bundled plain strings; React renders them as text, including interpolated values. Do not use translation HTML features, `dangerouslySetInnerHTML`, `eval`, the `Function` constructor, or unreviewed third-party scripts. Treat future CMS and API content as untrusted; validate and encode it in its output context. Direct DOM changes are limited to the document language and metadata. Do not store sensitive data in localStorage or sessionStorage or log it. The only stored value is `pflasterwerk.language`, validated against `siteConfig.supportedLanguages`; read/write failures do not stop rendering.

Manrope is a local WOFF2 asset sourced from `@fontsource-variable/manrope` 5.3.2 (SIL OFL 1.1; see [license](licenses/MANROPE-OFL.txt)). No runtime font CDN or executable asset is used. Review new font sources and licenses before adding them.

The hero, five product images, and six application images are AI-generated concepts stored as local JPEG files. [Their asset record](../src/assets/images/README.md) identifies origin, sizes, illustrative status, and unresolved publication-rights review. Future external photos must have documented reuse rights and be checked before bundling; prefer standard raster formats. Do not embed third-party image hosts or unreviewed SVG files. The generated images do not depict verified client work.

The Phase 05B inquiry interface is a frontend-only preview. It needs fictional test information only and performs local validation without sending or persisting entries. Client-side validation is for usability only and is not a security boundary for a future service.

The Phase 04B categories contain no manufacturer identifiers, prices, verified technical claims, or user input. The products action navigates to `#contact`. Their source and unresolved publication-rights review are recorded with the image assets.

Phase 04C application records contain no service promise, project reference, or technical classification. Benefits are phrased conditionally; suitability depends on selection, site, and construction. The application action is a fixed local fragment. New imagery is raster-only and locally bundled, with no external runtime requests or additional storage.

Phase 05A adds four AI-generated architectural concept scenes as local, re-encoded JPEGs. Inspect source images before processing, record generated originals and derivative sizes, and obtain publication-rights review before release. The gallery is static, so it has no overlay, external image requests, arbitrary navigation, or user-controlled HTML. Its translations remain bundled plain text; the temporary brand is interpolated safely through i18next and rendered by React. No new browser storage, personal data collection, or dependency was added.

## Phase 05B form safeguards

Contact values remain in ContactForm component memory only; refresh loses them. The form has no action URL, backend adapter, fetch, XMLHttpRequest, sendBeacon, mailto submission, or storage path. Its submit handler calls `preventDefault`, validates locally, and reports only that inputs are valid and no inquiry was sent. `method="dialog"` is a non-network native fallback if the handler is unavailable; the app itself requires JavaScript to render. `noValidate` avoids browser-native validation blocking the translated handler. Tests verify event cancellation, no fetch/XHR or localStorage writes, value preservation, and plain-text treatment of unsafe-looking input. No form values are logged, put into URLs, or rendered as HTML.

`siteConfig.contact` is public and intentionally contains only null values until client verification. `contactInfo.js` rejects malformed email, telephone, and control-character content before rendering fixed `mailto:` or `tel:` links; it does not accept arbitrary protocols or user-provided destinations. The preview privacy notice is not a final privacy statement or legal consent mechanism.

Before enabling real submission, separately review backend architecture and implement HTTPS, server-side validation, request body limits, rate limiting, spam prevention, abuse monitoring, suitable CORS, CSRF protection where cookie-based credentials make it relevant, server-side secret management, email header injection prevention, safe output handling, privacy-conscious logging, retention and deletion, error handling, and protection from automated abuse. Establish the actual privacy notice, lawful basis, data flows, and operational procedures with the client and legal reviewers. None of these server-side controls is implemented here.

## Phase 06 preservation

The presentation edits add no runtime dependency, external destination, data field, storage path, or form submission path. Source and automated regression checks continue to cover the preview form safeguards. Phase 06 lint, all 46 tests, and build passed; a network-enabled dependency audit reported zero vulnerabilities. Browser tooling still does not expose an independent network or storage trace; that verification and production security headers remain release work. The [UX review](UX_REVIEW.md) records responsive and accessibility checks without treating them as a Phase 07 audit.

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

The navigation config contains only fixed local fragments; it does not accept untrusted destinations or manipulate browser history. Legal and privacy disclosures are explicitly provisional and do not constitute reviewed legal content. The app is frontend-only; it cannot protect server data or replace legal/privacy review. On 2026-12-09, Phase 05B lint, all 46 tests across 17 files with the default Vitest command, and the production build passed. A network-enabled `npm audit --audit-level=low` reported zero vulnerabilities. The Phase 05A default-worker startup timeout did not recur in either Phase 05B test run, so worker settings remain unchanged. No dependencies changed; rerun audit and build checks after dependency or deployment changes. Production headers remain unverified until a host is configured. Browser tooling did not expose a network or storage trace; no-transmission and no-persistence claims are limited to source inspection, automated spies, unchanged URL, and observed loss of entered values after refresh.
