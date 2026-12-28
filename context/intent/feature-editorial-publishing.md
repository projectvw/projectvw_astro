# Feature: Editorial publishing

## What

The site includes an editor interface for creating and editing blog posts. Editors can supply article content, a title, a summary, tags, an author, an image reference and a public address.

## Why

The site owner can maintain the blog through an editorial interface.

## Acceptance Criteria

- An authorized editor can open the content manager when its sign-in service is configured.
- The editor can create or edit a post and enter the information needed to display it.
- Saved content feeds the same public blog readers use.

## Related

- [Project Intent](project-intent.md)
- [Decision: Git-backed editorial interface](../decisions/007-editorial-cms.md)
- [Decision: Build-time blog content pipeline](../decisions/004-blog-content-pipeline.md)
- [Pattern: Keep editor fields aligned with content](../knowledge/patterns/cms-content-contract.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Active (already implemented)
- **Note**: Acceptance criteria describe expected behavior.
