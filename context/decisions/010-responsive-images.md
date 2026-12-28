# Decision: Responsive image processing

## Context

ProjectVW uses photos in articles and widgets, supports legacy public image URLs and provides preview images for shared links.

## Decision

Keep build-processed source images under `src/assets/images` and directly served images under `public`. The shared image component resolves source aliases, requires an alt value and defaults to lazy loading and async decoding. It uses Astro's image service (with Sharp) for local files and its usual fallback path. Recognized CDN URLs use Unpic transformations. Layout and width settings determine the responsive variants.

Open Graph images reuse the resolver with preview-specific sizing and absolute URLs. The Markdown processor handles lazy loading for inline article images separately from the shared image component.

## Rationale

Inferred from the implementation, the split supports responsive images for component-rendered photos while allowing older image links to keep their stable paths.

## Alternatives Considered

Astro and Unpic are both used and serve different image sources. No external image-service evaluation is documented.

## Outcomes

Record image-processing or asset migration results here as they are evaluated.

## Evidence

- [Shared image component](../../src/components/common/Image.astro), [image resolution](../../src/utils/images.ts) and [optimizers](../../src/utils/images-optimization.ts)
- [Source images](../../src/assets/images/), [public assets](../../public/assets/) and [Markdown plugins](../../src/utils/frontmatter.ts)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Volkswagen blog](../intent/feature-blog.md)
- [Feature: Search and link previews](../intent/feature-search-and-sharing.md)
- [Decision: Shared discovery metadata](008-search-and-sharing-metadata.md)
- [Pattern: Request responsive images through the shared component](../knowledge/patterns/responsive-image-component.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
