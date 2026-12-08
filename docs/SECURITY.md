# Security

## Principles and current controls

Assume browser code and external content are untrusted. Phase 01 uses React text escaping and static local content. It contains no form, analytics, tracking, cookies, external scripts, persistence, or personal-data collection. The Vite development server keeps its default host behavior; no external bind, wildcard allowed hosts, or proxy was added.

## Secrets and dependencies

All `VITE_` variables and config values are public in built assets. Store no private keys, passwords, or tokens in source or frontend environment files. Local `.env` variants are gitignored; `.env.example` has no values. Keep `package-lock.json` tracked and install with `npm ci` in reproducible environments. Add dependencies only for actual needs, review them, run `npm audit` when the registry is reachable, and never apply `npm audit fix --force` blindly.

## XSS and data protection

Keep React's default escaping. Do not use `dangerouslySetInnerHTML`, `eval`, the `Function` constructor, or unreviewed third-party scripts. Treat future CMS and API content as untrusted; validate and encode it in its output context. Avoid direct DOM insertion. Do not store sensitive data in localStorage or sessionStorage or log it. A future non-sensitive language preference may be stored locally.

Any future inquiry interface needs clear privacy information, minimal collection, transport security, server-side validation, rate limiting/abuse controls, retention rules, and secure handling of submissions. Client-side validation is for user experience only.

## Production deployment headers

These must be set and tested at the hosting platform, reverse proxy, or server. Vite config and frontend JavaScript do not enforce them:

- `Content-Security-Policy`: start from an asset-aware restrictive policy such as `default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`. Define explicit script, style, image, font, and connect sources after inspecting the final build and integrations. Avoid `unsafe-inline`, `unsafe-eval`, and broad wildcards; test with report-only before enforcing if needed.
- `Strict-Transport-Security`: enforce HTTPS after the domain and subdomain rollout is confirmed. Choose a suitable `max-age`; add `includeSubDomains` or preload only when all covered hosts are ready.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin` or a stricter business-approved setting.
- `Permissions-Policy`: disable unneeded browser capabilities such as camera, microphone, and geolocation.
- Prevent unauthorized embedding with CSP `frame-ancestors 'none'`; use `X-Frame-Options: DENY` as a legacy fallback if suitable.

The CSP example is a starting point, not a deployed policy. Browser support and final asset behavior must be verified at release.

## Verification status and limits

The app is frontend-only; it cannot protect server data or replace legal/privacy review. On 2026-12-08, `npm audit --audit-level=low` reported zero vulnerabilities; `npm ci`, lint, build, and two tests passed. The shell rendered in a local Chrome check. Rerun these checks after dependency or deployment changes. Production headers remain unverified until a host is configured.
