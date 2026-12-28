# Decision: Configuration-driven Google Analytics

## Context

The site includes measurement on the common document layout. Configuration can enable it with a tracking property ID.

## Decision

Read the Google Analytics ID from the AstroWind configuration. When set, load the async Google tag and initialize `gtag` in the shared layout. The current settings specify a property ID. Partytown is present in the dependency and configuration files and disabled by Astro's integration flag.

## Rationale

Inferred from the implementation, one layout-level component provides the same measurement setup across public pages and a single place to control whether the script is rendered.

## Alternatives Considered

The tree contains a Splitbee component and a conditional Partytown setup. The active layout imports the direct Google Analytics component. No evaluation is recorded.

## Outcomes

The baseline confirms the configured markup path. Receipt of analytics events was outside this audit.

## Evidence

- [Site settings](../../src/config.yaml), [analytics component](../../src/components/common/Analytics.astro) and [base layout](../../src/layouts/Layout.astro)
- [Astro configuration](../../astro.config.ts) and [Splitbee component](../../src/components/common/SplitbeeAnalytics.astro)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Site usage measurement](../intent/feature-analytics.md)
- [Decision: Shared layouts and browser interactions](003-shared-layout-and-theme.md)
- [Pattern: Gate the analytics script on configuration](../knowledge/patterns/configured-client-script.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
