# Changelog

## 2026-12-28 — Beetle search and tip intake

- Turned the homepage into the main search link with the chassis number, period photos, the historical Fort Drum lead and the $250 reward for verifying the car’s current whereabouts. Updated the About page and the main search articles to point to the tip form. Marked the older reward terms as superseded.
- Added a homepage title and photo preview for sharing, and fixed the About article link and the legacy Super Beetle tag redirect target.
- Added prompts for a tip’s date, place, identifying details and optional evidence. Kept the existing Netlify form, edge checks and confirmation route, with a direct email link to `projectvw@christoc.com`.
- [Outreach kit](../../outreach/super-beetle-search.md) includes share copy, contact channels and a blank lead log.
- The static build, focused ESLint and local Chromium tests passed. A local submission exercised the contact guard and a simulated host redirect. Hosted Netlify delivery and social preview display remain verification steps before outreach. Astro Check reported 29 existing errors, down from 30 after correcting the contact button prop.

## 2026-12-28 — Context Mesh baseline

Documented the existing checkout at commit `34d9422`. This entry records the site as reviewed.

### Existing Features

- [Feature: First-car search](../intent/feature-vehicle-search.md) — Search history, identifying details and ways to share a lead.
- [Feature: Site navigation and visitor information](../intent/feature-site-navigation.md) — Public navigation, policies, social links, color theme and recovery from missing pages.
- [Feature: Volkswagen blog](../intent/feature-blog.md) — A paginated archive, topic pages and related Volkswagen stories.
- [Feature: Blog subscriptions](../intent/feature-rss.md) — A subscription feed for published articles.
- [Feature: Contact and tip submissions](../intent/feature-contact.md) — A visitor form, direct contact details and a confirmation page.
- [Feature: Editorial publishing](../intent/feature-editorial-publishing.md) — An editor interface for maintaining blog posts.
- [Feature: Search and link previews](../intent/feature-search-and-sharing.md) — Search indexing, share previews and legacy link compatibility.
- [Feature: Site usage measurement](../intent/feature-analytics.md) — Optional tracking of site visits.

### Tech Stack

Astro 7 and Vite 8 build the AstroWind-based static site. Tailwind 4 and TypeScript 6 support the frontend. Markdown content, Astro content collections and Decap CMS support publishing. Netlify Forms and an edge function handle contact submissions on Netlify. See the [locked stack](../decisions/001-tech-stack.md) and [hosting decision](../decisions/002-static-site-and-hosting.md).

### Patterns Identified

- [Pattern: Compose pages with shared layouts](../knowledge/patterns/layout-composition.md)
- [Pattern: Reuse the published post list](../knowledge/patterns/published-post-feed.md)
- [Pattern: Enrich Markdown during rendering](../knowledge/patterns/markdown-processing.md)
- [Pattern: Keep post and asset links consistent](../knowledge/patterns/stable-public-urls.md)
- [Pattern: Keep the form and guard in sync](../knowledge/patterns/netlify-form-contract.md)
- [Pattern: Keep editor fields aligned with content](../knowledge/patterns/cms-content-contract.md)
- [Pattern: Layer page metadata over site defaults](../knowledge/patterns/metadata-overrides.md)
- [Pattern: Gate the analytics script on configuration](../knowledge/patterns/configured-client-script.md)
- [Pattern: Request responsive images through the shared component](../knowledge/patterns/responsive-image-component.md)

### Verification and Existing Gaps

- On Node 24.22.1, `npm ci` and `npm run build` passed. The build reported 46 pages and warned about the missing optional `src/icons` directory.
- The build emitted 18 RSS entries, three blog archive pages, the CMS entry point, contact and confirmation pages, article metadata, and the sitemap and crawler files.
- The About page links to a mixed-case article path. The generated article uses lowercase `vin`. The legacy redirect from `/category/super-beetle` targets `/tag/super-beetle`, while the build generates `/tag/superbeetle`. See the [public URL decision](../decisions/005-public-url-compatibility.md).
- `npm run check` stopped at Astro Check with 30 existing errors. Examples include the article JSON-LD URL prop type, the contact button prop type, the Markdown type import and the unresolved `@astrolib/seo` type. The chained ESLint and Prettier steps did not run.
- Live form delivery, CMS sign-in and publishing, host redirects, and analytics receipt depend on hosted services. Baseline verification covered the local checkout and build outputs.

## Related

- [Project Intent](../intent/project-intent.md)
- [Agent guidance](../../AGENTS.md)
- [Context Mesh framework reference](../.context-mesh-framework.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
