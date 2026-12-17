import nodemailer, { type Transporter } from 'nodemailer';

/**
 * Sends website form submissions by email (no database).
 * Configure on the server only (Hostinger → Environment variables):
 *   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, FORM_TO_EMAIL, FORM_FROM_NAME
 */

export interface FormField {
  label: string;
  value: string;
}

let transporter: Transporter | null = null;

export function isMailerConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransporter(): Transporter {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const BRAND = '#FF4A1C';

function layout(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#111827">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb">
<tr><td style="background:#0A0A0A;padding:18px 24px;color:#ffffff;font-size:18px;font-weight:bold">Hungers <span style="color:${BRAND}">Marketing</span></td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px;color:#111827">${escapeHtml(title)}</h1>${inner}</td></tr>
<tr><td style="padding:16px 24px;background:#fafafa;color:#6b7280;font-size:12px">Hungers Marketing · Wolverhampton, UK · Lahore, Pakistan · hungersmarketing.com</td></tr>
</table></td></tr></table></body></html>`;
}

function fieldsTable(fields: FormField[]): string {
  const rows = fields
    .map(
      (f) => `<tr><td style="padding:8px 12px;border-bottom:1px solid #f1f1f1;color:#6b7280;font-size:13px;width:160px;vertical-align:top">${escapeHtml(f.label)}</td>
<td style="padding:8px 12px;border-bottom:1px solid #f1f1f1;font-size:14px;white-space:pre-wrap">${escapeHtml(f.value)}</td></tr>`,
    )
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f1f1f1;border-radius:8px">${rows}</table>`;
}

export async function sendFormEmails(params: {
  formName: string;
  subject: string;
  fields: FormField[];
  replyTo?: string;
  customerName?: string;
  pageUrl?: string;
}): Promise<void> {
  const to = process.env.FORM_TO_EMAIL || 'support@hungersmarketing.com';
  const fromName = process.env.FORM_FROM_NAME || 'Hungers Marketing';
  const from = `"${fromName}" <${process.env.SMTP_USER}>`;
  const meta: FormField[] = [
    { label: 'Form', value: params.formName },
    ...(params.pageUrl ? [{ label: 'Page', value: params.pageUrl }] : []),
    { label: 'Received', value: new Date().toUTCString() },
  ];
  const mailer = getTransporter();

  // 1) Notification to the team (Reply-To = the customer, so "Reply" answers them directly)
  await mailer.sendMail({
    from,
    to,
    replyTo: params.replyTo || undefined,
    subject: params.subject,
    text: [...params.fields, ...meta].map((f) => `${f.label}: ${f.value}`).join('\n'),
    html: layout(params.subject, fieldsTable([...params.fields, ...meta])),
  });

  // 2) Auto-reply to the customer (best effort; never fails the submission)
  if (params.replyTo) {
    const name = params.customerName?.trim();
    const isNewsletter = params.formName === 'newsletter';
    const title = isNewsletter ? 'You are subscribed' : 'Thanks, we have received your request';
    const body = isNewsletter
      ? 'Thanks for subscribing to updates from Hungers Marketing. We share practical Shopify and growth notes, and you can unsubscribe at any time by replying to this email.'
      : 'Thanks for contacting Hungers Marketing. A member of our team will review your message and reply within one business day. If it is urgent, reply to this email or book a call at hungersmarketing.com/book-a-call.';
    try {
      await mailer.sendMail({
        from,
        to: params.replyTo,
        replyTo: to,
        subject: isNewsletter ? 'Welcome to Hungers Marketing updates' : 'We have received your request | Hungers Marketing',
        text: `${name ? `Hi ${name},` : 'Hi,'}\n\n${body}\n\nHungers Marketing\nhungersmarketing.com`,
        html: layout(
          title,
          `<p style="font-size:14px;line-height:22px;margin:0 0 12px">${name ? `Hi ${escapeHtml(name)},` : 'Hi,'}</p>
<p style="font-size:14px;line-height:22px;margin:0 0 16px">${escapeHtml(body)}</p>
<a href="https://www.hungersmarketing.com/book-a-call" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px;font-weight:bold">Book a call</a>`,
        ),
      });
    } catch (err) {
      console.warn('[forms] auto-reply failed', err instanceof Error ? err.message : err);
    }
  }
}
