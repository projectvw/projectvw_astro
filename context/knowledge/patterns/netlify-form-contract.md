# Pattern: Keep the form and guard in sync

## Description

Keep the submitted form name and field names consistent between the contact widget and its edge validation rules.

## When to Use

Use this pattern when editing the hosted contact form or its validation.

## Pattern

Keep the `name`, hidden `form-name` value and validation rule key aligned. Keep required field names, email checks and the honeypot name consistent on both sides. The contact page supplies input definitions, while the contact widget emits the hosted form markup. Keep the confirmation route aligned with the form action.

## Example

The widget supplies the form info and honeypot input.

```astro
<input type="hidden" name="form-name" value="contact" />
<div class="hidden">
  <label for="bot-field">Don't fill this out if you're human:</label>
  <input name="bot-field" id="bot-field" />
</div>
```

The guard uses the same form and field names.

```ts
const FORMS: Record<string, FormRules> = {
  contact: {
    honeypot: 'bot-field',
    required: ['name', 'email', 'message'],
    email: ['email'],
    turnstile: false,
  },
};
```

## Files Using This Pattern

- [Contact page](../../../src/pages/contact.astro) defines the visitor-facing inputs.
- [Contact widget](../../../src/components/widgets/Contact.astro) renders the Netlify form.
- [Contact guard](../../../netlify/edge-functions/contact-form-guard.ts) applies the rules.

## Related

- [Decision: Netlify Forms and edge validation](../../decisions/006-hosted-contact-form.md)
- [Feature: Contact and tip submissions](../../intent/feature-contact.md)

## Status

- **Created**: 2026-12-28 (Phase: Learn)
- **Status**: Active
