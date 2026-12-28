# Pattern: Compose pages with shared layouts

## Description

Compose route-specific content inside the shared page shell. The shell owns common navigation and the document layout.

## When to Use

Use this pattern for ordinary site pages, including pages assembled from widgets.

## Pattern

Pass page metadata to `PageLayout` and place the main content in the default slot. Supply the named announcement, header or footer slot only when a page needs to override that region. Widgets with named content slots, such as `Hero`, can take page-specific copy independently of the page shell.

## Example

Excerpt from `PageLayout.astro`.

```astro
<Layout metadata={metadata}>
  <slot name="announcement">
    <Announcement />
  </slot>
  <slot name="header">
    <Header {...headerData} isSticky showRssFeed showToggleTheme />
  </slot>
  <main>
    <slot />
  </main>
  <slot name="footer">
    <Footer {...footerData} />
  </slot>
</Layout>
```

## Files Using This Pattern

- [Page layout](../../../src/layouts/PageLayout.astro) composes the shell.
- [Home page](../../../src/pages/index.astro) and [About page](../../../src/pages/about.astro) supply hero content via named slots.
- [Markdown layout](../../../src/layouts/MarkdownLayout.astro) adds prose styling for the policy pages.

## Related

- [Decision: Shared layouts and browser interactions](../../decisions/003-shared-layout-and-theme.md)
- [Feature: First-car search](../../intent/feature-vehicle-search.md)
- [Feature: Site navigation and visitor information](../../intent/feature-site-navigation.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
