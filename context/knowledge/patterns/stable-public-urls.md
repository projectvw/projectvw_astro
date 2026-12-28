# Pattern: Keep post and asset links consistent

## Description

Use the shared permalink helpers at link-generation boundaries so the same content retains its public address across pages, metadata and the feed.

## When to Use

Use this pattern when linking to a post, an archive, a public asset or a canonical page.

## Pattern

A post can supply `url` in its frontmatter to preserve a published path. Pass its normalized permalink and any URL override to `getPermalink` when emitting a post link. Use `getCanonical` where a full site URL is required, and `getAsset` for public asset links. Keep case-sensitive paths intact.

## Example

The article route resolves the canonical URL for the post.

```ts
const url = getCanonical(getPermalink(post.permalink, 'post', post.url));
```

An existing article supplies its public URL in frontmatter.

```yaml
url: 1999BugBlitz10
```

## Files Using This Pattern

- [Permalink utilities](../../../src/utils/permalinks.ts) define the builders.
- [Article route](../../../src/pages/%5B...blog%5D/index.astro), [RSS endpoint](../../../src/pages/rss.xml.ts) and [navigation](../../../src/navigation.ts) build links for their consumers.
- [Bug Blitz article](../../../src/content/post/2025-05-22-bug-blitz-10.md) shows a case-sensitive explicit URL.

## Related

- [Decision: Public URL compatibility](../../decisions/005-public-url-compatibility.md)
- [Feature: Site navigation and visitor information](../../intent/feature-site-navigation.md)
- [Feature: Volkswagen blog](../../intent/feature-blog.md)
- [Feature: Blog subscriptions](../../intent/feature-rss.md)
- [Feature: Search and link previews](../../intent/feature-search-and-sharing.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
