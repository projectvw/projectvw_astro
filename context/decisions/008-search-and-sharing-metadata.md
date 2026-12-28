# Decision: Shared discovery metadata

## Context

Pages share a brand and default preview. Article and archive metadata can vary by content and should use the same public address conventions as navigation and RSS.

## Decision

Use a shared metadata component to merge built-in defaults, YAML site settings and route-level overrides with `lodash.merge`. Emit a title, description, canonical link, robots directives, Open Graph tags and Twitter card tags. Article routes derive overrides from post title, excerpt and image, and can merge frontmatter metadata. Single posts also render Schema.org `BlogPosting` JSON-LD.

Generate a sitemap with the Astro sitemap integration. Publish crawler rules from `public/robots.txt`, and let the vendored integration update the sitemap line in the built copy when the sitemap exists.

## Rationale

Inferred from the implementation, a shared component gives each route consistent metadata while allowing articles and special pages to supply their own values.

## Alternatives Considered

Alternatives are not documented in the repository.

## Outcomes

The home page overrides the shared metadata with the year, model and chassis number in its title and the archived front photo as its Open Graph image. The local build emits the canonical URL and a generated JPEG that resolves in the build output.

## Evidence

- [Metadata component](../../src/components/common/Metadata.astro), [article route](../../src/pages/%5B...blog%5D/index.astro) and [article structured data](../../src/components/blog/BlogJsonLd.astro)
- [Astro configuration](../../astro.config.ts), [crawler rules](../../public/robots.txt) and [AstroWind integration](../../vendor/integration/index.ts)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Search and link previews](../intent/feature-search-and-sharing.md)
- [Decision: Public URL compatibility](005-public-url-compatibility.md)
- [Decision: Responsive image processing](010-responsive-images.md)
- [Decision: Home page as the Beetle search entry point](011-beetle-search-entry-point.md)
- [Pattern: Layer page metadata over site defaults](../knowledge/patterns/metadata-overrides.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
