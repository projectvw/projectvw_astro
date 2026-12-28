# Pattern: Keep editor fields aligned with content

## Description

Check the CMS field definitions alongside Astro's content schema when changing editorial fields.

## When to Use

Use this pattern when editing the post model or the fields offered by the content manager.

## Pattern

The editor field's `name` is the key written into post content. Match it to the collection schema and the post consumer, including value type, nesting and optionality. The author field stores the author entry ID. Article text is stored in the Markdown body.

## Example

The CMS editor exposes the publish date, author and body.

```yaml
- { label: 'Publish Date', name: 'publishDate', widget: 'datetime', required: false }
- { label: 'Author', name: 'author', widget: 'string' }
- { label: 'Content', name: 'body', widget: 'markdown' }
```

Astro's schema uses the corresponding frontmatter fields.

```ts
publishDate: z.date().optional(),
```

```ts
author: z.string(), // Link to `authors` collection by ID
```

## Files Using This Pattern

- [Decap configuration](../../../public/decapcms/config.yml) defines editable fields.
- [Content schemas](../../../src/content.config.ts) define validated post and author fields.
- [Single post component](../../../src/components/blog/SinglePost.astro) resolves the author's ID for display.

## Related

- [Decision: Git-backed editorial interface](../../decisions/007-editorial-cms.md)
- [Feature: Editorial publishing](../../intent/feature-editorial-publishing.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
