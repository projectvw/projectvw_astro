# Decision: Shared layouts and browser interactions

## Context

Content pages, blog routes and policy pages share site navigation and appearance. The project includes both theme defaults and browser-side behavior.

## Decision

The vendored AstroWind integration reads `src/config.yaml`, applies site settings to Astro, and exposes configuration through the typed `astrowind:config` virtual module. The base `Layout` owns the document shell and cross-site styles, metadata and scripts. `PageLayout` adds the header, announcement and footer with named slot overrides. `MarkdownLayout` wraps policy pages and provides prose styling.

Page-level widgets receive props and slots. Top-level navigation data lives in `src/navigation.ts`. Tailwind 4 theme tokens are defined in CSS and consume the site's custom properties. Inline scripts manage the dark-default theme and saved preference, mobile navigation and viewport-triggered animations.

## Rationale

Inferred from the implementation, shared layouts and theme settings keep separate routes consistent and let each route supply its own content and metadata.

## Alternatives Considered

Alternatives are not documented in the repository.

## Outcomes

Record layout and theme changes here as they are evaluated.

## Evidence

- [Site settings](../../src/config.yaml), [AstroWind integration](../../vendor/integration/index.ts) and [virtual module typings](../../src/env.d.ts)
- [Page layout](../../src/layouts/PageLayout.astro), [Tailwind stylesheet](../../src/assets/styles/tailwind.css) and [browser behavior](../../src/components/common/BasicScripts.astro)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: First-car search](../intent/feature-vehicle-search.md)
- [Feature: Site navigation and visitor information](../intent/feature-site-navigation.md)
- [Decision: Astro and the frontend toolchain](001-tech-stack.md)
- [Decision: Configuration-driven Google Analytics](009-site-analytics.md)
- [Pattern: Compose pages with shared layouts](../knowledge/patterns/layout-composition.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
