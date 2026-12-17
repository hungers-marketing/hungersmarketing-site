import { SITE } from '@/constants/site';

export interface FormSubmitOptions {
  formName: string;
  payload: Record<string, unknown>;
  emailSubject: string;
  emailFields: Array<{ label: string; value?: string | null }>;
  honeypot?: string;
}

interface FormspreeErrorItem {
  field?: string;
  code?: string;
  message?: string;
}

function extractFormError(data: unknown): string {
  if (!data || typeof data !== 'object') {
    return 'Unable to submit form. Please try again.';
  }
  const record = data as {
    error?: string;
    message?: string;
    errors?: FormspreeErrorItem[];
  };
  if (Array.isArray(record.errors) && record.errors.length > 0) {
    const messages = record.errors
      .map((item) => {
        if (!item || typeof item !== 'object') return String(item || '');
        const msg = item.message || item.code || '';
        return item.field && msg ? `${item.field}: ${msg}` : msg;
      })
      .filter(Boolean);
    if (messages.length > 0) {
      return messages.join('; ');
    }
  }
  return record.error || record.message || 'Unable to submit form. Please try again.';
}

export async function submitPublicForm({
  formName,
  payload,
  emailSubject,
  emailFields,
  honeypot,
}: FormSubmitOptions): Promise<{ mode: 'endpoint' | 'mailto' | 'honeypot' }> {
  if (honeypot?.trim()) {
    return { mode: 'honeypot' };
  }

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

  // Default: our own /api/forms route emails the submission to support@ (no database).
  if (!endpoint) {
    const replyTo = typeof payload.email === 'string' ? payload.email : '';
    const customerName =
      typeof payload.fullName === 'string' ? payload.fullName : typeof payload.name === 'string' ? payload.name : '';
    const response = await fetch('/api/forms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        formName,
        subject: emailSubject,
        fields: emailFields
          .filter((f) => Boolean(f.value && String(f.value).trim()))
          .map((f) => ({ label: f.label, value: String(f.value) })),
        replyTo,
        customerName,
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        honeypot: honeypot || '',
      }),
    });
    const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (response.ok && data?.ok) return { mode: 'endpoint' };
    // Mail not configured on this server yet: fall back to the visitor's email app.
    if (response.status !== 503) {
      throw new Error(data?.error || 'Unable to submit form. Please try again.');
    }
  }

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        form_name: formName,
        ...payload,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; success?: boolean; error?: string; message?: string; errors?: FormspreeErrorItem[] }
      | null;

    if (
      !response.ok ||
      data?.ok === false ||
      data?.success === false ||
      (Array.isArray(data?.errors) && data.errors.length > 0)
    ) {
      throw new Error(extractFormError(data));
    }
    return { mode: 'endpoint' };
  }

  const lines = emailFields
    .filter((f) => Boolean(f.value && String(f.value).trim()))
    .map((f) => `${f.label}: ${String(f.value).trim()}`);

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  window.location.href = mailtoHref;
  return { mode: 'mailto' };
}
