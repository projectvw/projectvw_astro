# Feature: Site usage measurement

## What

The site includes visitor measurement for the owner when tracking is configured.

## Why

The site owner can see how much attention the search and Volkswagen content receive.

## Acceptance Criteria

- Page views can be sent to the configured measurement service.
- Pages omit the measurement script when there is no configured tracking property.

## Related

- [Project Intent](project-intent.md)
- [Decision: Configuration-driven Google Analytics](../decisions/009-site-analytics.md)
- [Pattern: Gate the analytics script on configuration](../knowledge/patterns/configured-client-script.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Active (already implemented)
- **Note**: Acceptance criteria describe expected behavior.
