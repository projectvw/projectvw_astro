# Decision: Build-time blog content pipeline

## Context

Blog posts, tag archives, home-page previews, related reading and the feed should draw from the same published content. The source also stores author profiles.

## Decision

Use Astro's glob-loaded content collections and schema validation. Posts come from Markdown or MDX under `src/content/post`. Author profiles come from Markdown under `src/content/authors`. Post author values are string IDs resolved by the presentation layer.

The blog utility renders entries into a shared `Post` model, normalizes tags and links, sorts by publication date descending and excludes drafts. Static path helpers build article routes and paginate lists and tag archives with six posts per page. Related posts are ranked using category and tag overlap. Category helpers exist, while the implemented public archive routes are the main blog list and tags.

Generate the RSS response with `@astrojs/rss` from the same published posts. The configured Markdown processor uses remark for reading time and rehype for scrollable tables and lazy-loaded Markdown images.

## Rationale

The content-layer migration is recorded in Git history. Inferred from the implementation, one published-post model keeps date ordering, draft visibility and link handling consistent across content consumers.

## Alternatives Considered

Git history records the migration from the earlier Astro content API. No comparison with external content storage is documented.

## Outcomes

Record publishing and content schema changes here as they are evaluated.

## Evidence

- [Content schemas](../../src/content.config.ts), [post helpers](../../src/utils/blog.ts) and [Markdown plugins](../../src/utils/frontmatter.ts)
- [Blog routes](../../src/pages/%5B...blog%5D/) and [RSS endpoint](../../src/pages/rss.xml.ts)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Volkswagen blog](../intent/feature-blog.md)
- [Feature: Blog subscriptions](../intent/feature-rss.md)
- [Feature: Editorial publishing](../intent/feature-editorial-publishing.md)
- [Decision: Public URL compatibility](005-public-url-compatibility.md)
- [Decision: Git-backed editorial interface](007-editorial-cms.md)
- [Pattern: Reuse the published post list](../knowledge/patterns/published-post-feed.md)
- [Pattern: Enrich Markdown during rendering](../knowledge/patterns/markdown-processing.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
