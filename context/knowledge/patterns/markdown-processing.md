# Pattern: Enrich Markdown during rendering

## Description

Add article-wide display enhancements at the Markdown processing stage.

## When to Use

Use this pattern when the same derived metadata or rendered markup behavior applies to Markdown articles across the site.

## Pattern

Use remark to derive information from the Markdown tree and put it in Astro's frontmatter data. Use rehype to change generated HTML elements. Register the plugins in Astro's shared Markdown pipeline. The post normalizer reads the derived reading time from `remarkPluginFrontmatter`.

## Example

Excerpt from `frontmatter.ts`.

```ts
export const readingTimeRemarkPlugin: RemarkPlugin = () => {
  return function (tree, file) {
    const textOnPage = toString(tree);
    const readingTime = Math.ceil(getReadingTime(textOnPage).minutes);
    (file.data.astro as MarkdownAstroData).frontmatter.readingTime = readingTime;
  };
};
```

## Files Using This Pattern

- [Markdown plugins](../../../src/utils/frontmatter.ts) calculate reading time, wrap top-level tables and lazy-load images.
- [Astro configuration](../../../astro.config.ts) registers the plugins.
- [Blog utility](../../../src/utils/blog.ts) copies the derived reading time into the post model.

## Related

- [Decision: Build-time blog content pipeline](../../decisions/004-blog-content-pipeline.md)
- [Feature: Volkswagen blog](../../intent/feature-blog.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
