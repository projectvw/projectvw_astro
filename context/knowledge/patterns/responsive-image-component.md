# Pattern: Request responsive images through the shared component

## Description

Render component images through the shared image helper so the caller can describe the rendered size and loading priority.

## When to Use

Use this pattern for hero images, article covers and preview cards.

## Pattern

Pass the image source and alt text to the shared `Image` component. Use layout, dimensions, sizes and widths when the caller knows them. Pass an eager-loading override for above-the-fold images where needed.

## Example

Excerpt from `SinglePost.astro`.

```astro
<Image
  src={post.image}
  class="max-w-full lg:max-w-[900px] mx-auto mb-6 sm:rounded-md bg-gray-400 dark:bg-slate-700"
  widths={[400, 900]}
  sizes="(max-width: 900px) 400px, 900px"
  alt={post?.excerpt || ''}
  width={900}
  height={506}
  loading="eager"
  decoding="async"
/>
```

## Files Using This Pattern

- [Article component](../../../src/components/blog/SinglePost.astro) uses it for cover photos.
- [Hero widget](../../../src/components/widgets/Hero.astro) and [blog list item](../../../src/components/blog/ListItem.astro) use it for page and archive imagery.
- [Shared image component](../../../src/components/common/Image.astro) and [image optimizer](../../../src/utils/images-optimization.ts) resolve and size sources.

## Related

- [Decision: Responsive image processing](../../decisions/010-responsive-images.md)
- [Feature: Volkswagen blog](../../intent/feature-blog.md)
- [Feature: Search and link previews](../../intent/feature-search-and-sharing.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
