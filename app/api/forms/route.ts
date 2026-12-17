import { NextResponse } from 'next/server';
import { isMailerConfigured, sendFormEmails, type FormField } from '@/lib/server/formMailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ALLOWED_FORMS = new Set(['contact', 'quote', 'lead_capture_popup', 'newsletter']);
const isAllowedForm = (name: string) => ALLOWED_FORMS.has(name) || /^service-review-[a-z0-9-]{1,60}$/.test(name);
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

// Simple in-memory rate limit per IP (resets on restart; enough for a brochure site).
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  const lastMinute = recent.filter((t) => now - t < 60 * 1000).length;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return lastMinute >= 5 || recent.length > 20;
}

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\r/g, '').trim().slice(0, max);
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many submissions. Please try again in a minute.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: pretend success for bots.
  if (clean(body.honeypot, 200)) return NextResponse.json({ ok: true });

  const formName = clean(body.formName, 40);
  if (!isAllowedForm(formName)) {
    return NextResponse.json({ ok: false, error: 'Unknown form.' }, { status: 400 });
  }

  const rawFields = Array.isArray(body.fields) ? body.fields.slice(0, 30) : [];
  const fields: FormField[] = rawFields
    .map((f) => {
      const item = (f || {}) as Record<string, unknown>;
      return { label: clean(item.label, 80), value: clean(item.value, 5000) };
    })
    .filter((f) => f.label && f.value);
  if (!fields.length) {
    return NextResponse.json({ ok: false, error: 'Please fill in the form.' }, { status: 400 });
  }

  const replyTo = clean(body.replyTo, 254).toLowerCase();
  if (replyTo && !EMAIL_RE.test(replyTo)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (!isMailerConfigured()) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  try {
    await sendFormEmails({
      formName,
      subject: clean(body.subject, 150).replace(/\n/g, ' ') || `New ${formName} submission`,
      fields,
      replyTo: replyTo || undefined,
      customerName: clean(body.customerName, 120),
      pageUrl: clean(body.pageUrl, 500),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[forms] send failed', err instanceof Error ? err.message : err);
    return NextResponse.json(
      { ok: false, error: 'We could not send your message right now. Please email support@hungersmarketing.com.' },
      { status: 502 },
    );
  }
}
