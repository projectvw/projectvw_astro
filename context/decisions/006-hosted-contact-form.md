# Decision: Netlify Forms and edge validation

## Context

ProjectVW accepts tips through a static contact page. Git history and edge function comments identify blank and bot submissions as the reason for adding server-side validation.

## Decision

Use Netlify Forms for the named `contact` form. The Astro widget declares a form name, required name/email/message fields, a `bot-field` honeypot and `/thank-you` as the action. The Netlify Edge Function runs on POST requests and identifies the form by its submitted name, including when the request targets the confirmation URL. It rejects filled honeypots, blank required values and malformed email addresses with HTTP 400.

The source contains optional Turnstile verification for forms that opt in and supply a configured secret. The contact form has that flag set to false. Standard Astro preview can render the pages but does not provide Netlify Forms or the deployed edge handler.

## Rationale

Browser-required fields cover normal form usage. The edge checks address the documented blank and automated submissions at the host boundary.

## Alternatives Considered

The repository does not document evaluated alternatives. Turnstile is available in the handler and disabled for the current form.

## Outcomes

The tip page keeps the current form name and required fields. A Chromium test submitted a partial tip through the edge guard to a local confirmation redirect, and the guard rejected an empty message. The intended notification destination is `projectvw@christoc.com`, which is also the direct email fallback. Netlify form recording and email delivery still require a hosted test.

## Evidence

- [Contact route](../../src/pages/contact.astro), [active contact widget](../../src/components/widgets/Contact.astro) and [confirmation route](../../src/pages/thank-you.astro)
- [Netlify edge guard](../../netlify/edge-functions/contact-form-guard.ts)

## Related

- [Project Intent](../intent/project-intent.md)
- [Feature: Contact and tip submissions](../intent/feature-contact.md)
- [Decision: Static site output and hosting](002-static-site-and-hosting.md)
- [Decision: Home page as the Beetle search entry point](011-beetle-search-entry-point.md)
- [Pattern: Keep the form and guard in sync](../knowledge/patterns/netlify-form-contract.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Accepted
- **Note**: Documented from the existing implementation.
