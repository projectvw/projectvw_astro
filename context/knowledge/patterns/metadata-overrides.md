# Pattern: Layer page metadata over site defaults

## Description

Supply route-specific metadata through layout props and let the common metadata component render the final tags.

## When to Use

Use this pattern when a page needs a title, indexing rule, canonical address or link-preview field.

## Pattern

Declare a metadata object in the route and pass it to `PageLayout`. Set fields that belong to the route. The base layout forwards those fields to the common renderer, which applies the configured defaults. Article routes derive their metadata from the post and its optional frontmatter overrides.

## Example

The home page supplies its own title and skips the usual title template. Its frontmatter defines the object passed to `<Layout metadata={metadata}>`.

```ts
const metadata = {
  title: 'ProjectVW, Help me find my first car!',
  ignoreTitleTemplate: true,
};
```

## Files Using This Pattern

- [Home route](../../../src/pages/index.astro), [article route](../../../src/pages/%5B...blog%5D/index.astro) and [blog archive](../../../src/pages/%5B...blog%5D/%5B...page%5D.astro) supply page metadata.
- [Base layout](../../../src/layouts/Layout.astro) forwards metadata to the [metadata component](../../../src/components/common/Metadata.astro).

## Related

- [Decision: Shared discovery metadata](../../decisions/008-search-and-sharing-metadata.md)
- [Feature: Search and link previews](../../intent/feature-search-and-sharing.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
