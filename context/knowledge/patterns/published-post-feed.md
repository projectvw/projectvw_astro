# Pattern: Reuse the published post list

## Description

Reuse the normalized, date-ordered published post list across readers and generated routes.

## When to Use

Use this pattern for a view or export of published articles, such as a blog widget, archive or subscription feed.

## Pattern

Read through `fetchPosts()` or the nearest helper in the blog utility. The loader normalizes entries and filters drafts once for all consumers. Use the static path helpers for archive pagination and use `getPermalink` for public links.

## Example

Excerpt from `blog.ts`.

```ts
const load = async function (): Promise<Array<Post>> {
  const posts = await getCollection('post');
  const normalizedPosts = posts.map(async (post) => await getNormalizedPost(post));
  const results = (await Promise.all(normalizedPosts))
    .sort((a, b) => b.publishDate.valueOf() - a.publishDate.valueOf())
    .filter((post) => !post.draft);
  return results;
};
```

The RSS endpoint uses that same list.

```ts
items: posts.map((post) => ({
  link: getPermalink(post.permalink, 'post', post.url),
  title: post.title,
  description: post.excerpt,
  pubDate: post.publishDate,
})),
```

## Files Using This Pattern

- [Blog utility](../../../src/utils/blog.ts) builds the list and archive paths.
- [Latest posts widget](../../../src/components/widgets/BlogLatestPosts.astro) uses the latest-post helper.
- [Blog archive](../../../src/pages/%5B...blog%5D/%5B...page%5D.astro) and [RSS endpoint](../../../src/pages/rss.xml.ts) consume the published list.

## Related

- [Decision: Build-time blog content pipeline](../../decisions/004-blog-content-pipeline.md)
- [Feature: Volkswagen blog](../../intent/feature-blog.md)
- [Feature: Blog subscriptions](../../intent/feature-rss.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
