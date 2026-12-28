# Decision: Git-backed editorial interface

## Context

Blog content lives in the repository. The checkout also provides an editor page for maintaining posts.

## Decision

Serve Decap CMS as a static `/decapcms/` page, with the CMS script loaded from a CDN and the Netlify Identity widget included. Its configuration uses the Git Gateway backend on `main` and targets the same post directory Astro loads. Media uploads are configured under `src/assets/images`, with `/_astro` set as the public folder. The image field itself is configured as text.

The CMS field list and the Astro schema are separate contracts. For example, the editor exposes a top-level `description`, while the schema recognizes `excerpt` and an optional `metadata.description`. Existing article metadata uses the excerpt by default.

## Rationale

Inferred from the configuration, Git-backed editing lets the owner manage the public content through the same repository and build path.

## Alternatives Considered

Direct repository edits can update the same source files. No formal editor comparison is documented.

## Outcomes

The editor page and configuration exist in source. Account access, Git Gateway configuration and save-to-publish behavior were outside the baseline.

## Evidence

- [CMS entry point](../../public/decapcms/index.html), [CMS settings](../../public/decapcms/config.yml) and [content schemas](../../src/content.config.ts)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Editorial publishing](../intent/feature-editorial-publishing.md)
- [Decision: Build-time blog content pipeline](004-blog-content-pipeline.md)
- [Pattern: Keep editor fields aligned with content](../knowledge/patterns/cms-content-contract.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
