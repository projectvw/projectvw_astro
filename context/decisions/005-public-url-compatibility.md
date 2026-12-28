# Decision: Public URL compatibility

## Context

Earlier versions of the site published articles and category pages at addresses that may already be bookmarked or shared.

## Decision

Configure the root site base and no trailing slash. Use the root-level slug pattern for post defaults and let explicit post `url` frontmatter supply the public path. Shared helpers build internal links, asset links and canonical URLs. Treat explicit post paths as existing public identifiers, including their casing.

Keep permanent redirects in Netlify's public `_redirects` file. The rules map selected Jekyll category URLs to corresponding tags and cover the former category index, sitemap and privacy-policy paths, plus the legacy `/page2` URL.

## Rationale

The redirect file explicitly identifies the Jekyll category migration. Inferred from the explicit post URLs, the project also preserves previously published article addresses even when file names or generated slugs differ.

## Alternatives Considered

Both derived slugs and author-specified paths are supported. The repository does not record a formal evaluation of other URL schemes.

## Outcomes

The About page now uses the generated lowercase article path. The legacy `/category/super-beetle` rule now points to the generated `/tag/superbeetle` archive. The local build verifies the destinations. The redirect itself runs on the host.

## Evidence

- [Site and blog URL settings](../../src/config.yaml), [permalink utilities](../../src/utils/permalinks.ts) and [post normalization](../../src/utils/blog.ts)
- [Legacy redirects](../../public/_redirects) and [example post with a case-sensitive public path](../../src/content/post/2025-05-22-bug-blitz-10.md)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Site navigation and visitor information](../intent/feature-site-navigation.md)
- [Feature: Volkswagen blog](../intent/feature-blog.md)
- [Feature: Blog subscriptions](../intent/feature-rss.md)
- [Feature: Search and link previews](../intent/feature-search-and-sharing.md)
- [Decision: Static site output and hosting](002-static-site-and-hosting.md)
- [Decision: Build-time blog content pipeline](004-blog-content-pipeline.md)
- [Decision: Shared discovery metadata](008-search-and-sharing-metadata.md)
- [Pattern: Keep post and asset links consistent](../knowledge/patterns/stable-public-urls.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
