# Decision: Static site output and hosting

## Context

Most of ProjectVW is public content. Handling a submitted message requires a service to process the request after the static site is built.

## Decision

Astro builds static output. The Netlify configuration runs `npm run build` and publishes `dist`. Netlify Forms and a separately deployed Netlify Edge Function handle the contact flow. The public directory carries host rules and assets, including redirects and immutable one-year caching for fingerprinted `/_astro/*` assets.

The Vercel configuration also specifies clean URLs, no trailing slash and caching for `/_astro/*`. It documents a static-host configuration. The GitHub Pages and older validation workflows are stored under `.old` filenames and do not run as workflows from this checkout. Dependabot configuration remains under `.github`.

Post-build compression is enabled for HTML, JS and SVG. CSS and image compression by that integration are disabled. HTML minification preserves attribute quotes.

## Rationale

Inferred from the implementation, static publishing fits the content and leaves form processing to the host. The config comment documents that the CSS compressor drops responsive rules from Tailwind 4 output, so CSS compression is disabled there.

## Alternatives Considered

The repository contains Vercel and historical GitHub Pages configurations. No deployment comparison or reason for the historical workflow being disabled is recorded.

## Outcomes

The checked-in host configuration describes the intended deployment. Hosting account settings and live behavior were outside this baseline.

## Evidence

- [Astro configuration](../../astro.config.ts), [Netlify configuration](../../netlify.toml) and [Vercel configuration](../../vercel.json)
- [Public headers](../../public/_headers), [archived deployment workflow](../../.github/workflows/deploy.yaml.old) and [Dependabot configuration](../../.github/dependabot.yml)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: First-car search](../intent/feature-vehicle-search.md)
- [Feature: Contact and tip submissions](../intent/feature-contact.md)
- [Decision: Astro and the frontend toolchain](001-tech-stack.md)
- [Decision: Netlify Forms and edge validation](006-hosted-contact-form.md)
- [Decision: Public URL compatibility](005-public-url-compatibility.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
