# Pattern: Gate the analytics script on configuration

## Description

Use the site's configured measurement ID to control whether the analytics component emits any scripts.

## When to Use

Use this pattern when maintaining the shared Google Analytics setup.

## Pattern

Read the generated AstroWind configuration in component frontmatter. Convert a configured ID to a string and keep both the external script and initialization inside the conditional branch. The base layout renders the component once.

## Example

The component derives its optional ID in frontmatter.

```ts
const id = ANALYTICS?.vendors?.googleAnalytics?.id ? String(ANALYTICS.vendors.googleAnalytics.id) : undefined;
```

The external tag and its initialization are rendered together.

```astro
{id ? (
  <>
    <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`}></script>
    <script is:inline define:vars={{ id }}>
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        dataLayer.push(arguments);
      }
      gtag('js', new Date());
      gtag('config', id);
    </script>
  </>
) : null}
```

## Files Using This Pattern

- [Analytics component](../../../src/components/common/Analytics.astro) renders the conditional scripts.
- [Site configuration](../../../src/config.yaml) defines the property.
- [Base layout](../../../src/layouts/Layout.astro) places the component in the common document head.

## Related

- [Decision: Configuration-driven Google Analytics](../../decisions/009-site-analytics.md)
- [Feature: Site usage measurement](../../intent/feature-analytics.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
