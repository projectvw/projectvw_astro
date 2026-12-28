# Decision: Home page as the Beetle search entry point

## Context

The search appears across the home page, About page and older posts. The approved project plan needs one public link for outreach and a reliable path for submitting a lead.

## Decision

Use `/` as the canonical search landing page. Keep existing article URLs and link relevant articles to the home page and `/contact#form`. Use the shared page layout and image helper for the home page and its social preview.

Reuse the named Netlify `contact` form, established field names, edge validation and confirmation route. Guide the visitor with visible prompts next to the message field. Configure delivery in the Netlify project, with `projectvw@christoc.com` as the notification destination and direct email fallback.

## Rationale

The domain root is already the recognized public address and gives outreach a durable link. A focused prompt improves the information Chris receives while preserving the existing form contract and letting people share incomplete leads.

## Alternatives Considered

A separate landing page and a dedicated tips form could each carry their own identity and configuration. Both would add another entry point or host integration that the initial search does not require.

## Outcomes

The build keeps the existing search article URLs and emits a homepage preview using the 2001 listing photo. Local Chromium verification covered the 360-pixel homepage, the form and confirmation path with the edge guard, and the linked search routes. The deployed notification destination and delivery remain to be verified in Netlify.

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: First-car search](../intent/feature-vehicle-search.md)
- [Feature: Contact and tip submissions](../intent/feature-contact.md)
- [Feature: Search and link previews](../intent/feature-search-and-sharing.md)
- [Decision: Netlify Forms and edge validation](006-hosted-contact-form.md)
- [Decision: Shared discovery metadata](008-search-and-sharing-metadata.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Approved as part of the ProjectVW search plan.
