# Feature: Search and link previews

## What

ProjectVW provides page titles, descriptions and preview images for search and link sharing. Search engines can discover the site's pages, and supported legacy site links lead to the corresponding current pages.

## Why

People searching for the car or following an older link should be able to find the relevant ProjectVW content. A useful preview helps people recognize a shared link before opening it.

## Acceptance Criteria

- Public pages provide a title and canonical location.
- The home page identifies the model and chassis number in its search title and uses a period photo of the car for link previews.
- Shared article links can use article-specific titles, descriptions and images when present.
- Search engines can find a sitemap for the public site.
- The site's mapped legacy URLs redirect to their current destinations on the configured host.

## Related

- [Project Intent](project-intent.md)
- [Decision: Shared discovery metadata](../decisions/008-search-and-sharing-metadata.md)
- [Decision: Public URL compatibility](../decisions/005-public-url-compatibility.md)
- [Decision: Responsive image processing](../decisions/010-responsive-images.md)
- [Decision: Home page as the Beetle search entry point](../decisions/011-beetle-search-entry-point.md)
- [Pattern: Layer page metadata over site defaults](../knowledge/patterns/metadata-overrides.md)
- [Pattern: Keep post and asset links consistent](../knowledge/patterns/stable-public-urls.md)
- [Pattern: Request responsive images through the shared component](../knowledge/patterns/responsive-image-component.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Active (already implemented)
- **Updated**: 2026-12-28 (Phase: Learn) - Recorded the homepage search and sharing details.
