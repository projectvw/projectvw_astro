# Feature: Contact and tip submissions

## What

Visitors can privately send a Beetle tip or general message with their name, reply email and message. The contact page gives partial leads a place to start and lists a direct email and phone number. A successful submission takes the visitor to a thank-you page.

## Why

A visitor with information about the car needs a direct way to reach the owner and provide enough information for a reply.

## Acceptance Criteria

- The contact page asks for a name, email address and message.
- The message guidance asks for an approximate date, town or region and what looked familiar, with an optional listing or photo link.
- Submissions with blank required information or an invalid email are rejected.
- A successful submission takes the visitor to the thank-you page.
- Visitors can find phone and email details if they prefer direct contact.

## Related

- [Project Intent](project-intent.md)
- [Decision: Netlify Forms and edge validation](../decisions/006-hosted-contact-form.md)
- [Decision: Static site output and hosting](../decisions/002-static-site-and-hosting.md)
- [Decision: Home page as the Beetle search entry point](../decisions/011-beetle-search-entry-point.md)
- [Pattern: Keep the form and guard in sync](../knowledge/patterns/netlify-form-contract.md)

## Status

- **Created**: 2026-12-28 (Phase: Intent)
- **Status**: Active (already implemented)
- **Updated**: 2026-12-28 (Phase: Learn) - Recorded prompts, email fallback and confirmation for tip submissions.
