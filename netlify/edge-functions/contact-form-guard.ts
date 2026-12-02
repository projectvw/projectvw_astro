// Rejects junk submissions to the "contact" form before Netlify Forms
// records them. Bots POST straight to the site (bypassing the browser's
// `required` checks), which shows up as blank entries.
//
// Checks, per form listed in FORMS:
//  1. Honeypot field must be empty.
//  2. Required fields must be non-blank, and email fields must look like one.
//  3. For forms with a Turnstile widget: if TURNSTILE_SECRET_KEY is set in
//     Netlify env vars, the Cloudflare Turnstile token must verify server-side.

declare const Netlify: { env: { get(key: string): string | undefined } };

type FormRules = { honeypot?: string; required: string[]; email: string[]; turnstile: boolean };

const FORMS: Record<string, FormRules> = {
  contact: {
    honeypot: 'bot-field',
    required: ['name', 'email', 'message'],
    email: ['email'],
    turnstile: false,
  },
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reject = (reason: string) => {
  console.log(`contact-form-guard: rejected submission (${reason})`);
  return new Response('Your submission could not be processed. Please fill out all fields and try again.', {
    status: 400,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};

const field = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

async function verifyTurnstile(token: string, secret: string, ip: string | undefined) {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    // If Cloudflare is unreachable, don't drop real messages.
    return true;
  }
}

export default async (request: Request, context: { ip?: string; next: () => Promise<Response> }) => {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/x-www-form-urlencoded') && !contentType.includes('multipart/form-data')) {
    return context.next();
  }

  let data: FormData;
  try {
    data = await request.clone().formData();
  } catch {
    return context.next();
  }

  const formName = field(data, 'form-name');
  const rules = Object.hasOwn(FORMS, formName) ? FORMS[formName] : undefined;
  if (!rules) {
    return context.next();
  }

  if (rules.honeypot && field(data, rules.honeypot)) return reject(`${formName}: honeypot filled`);

  for (const key of rules.required) {
    if (!field(data, key)) return reject(`${formName}: missing ${key}`);
  }
  for (const key of rules.email) {
    const value = field(data, key);
    if (value && !EMAIL_RE.test(value)) return reject(`${formName}: invalid ${key}`);
  }

  const secret = Netlify.env.get('TURNSTILE_SECRET_KEY');
  if (rules.turnstile && secret) {
    const token = field(data, 'cf-turnstile-response');
    if (!token) return reject(`${formName}: missing turnstile token`);
    if (!(await verifyTurnstile(token, secret, context.ip))) return reject(`${formName}: turnstile failed`);
  }

  return context.next();
};

export const config = {
  path: '/*',
  method: 'POST',
};
