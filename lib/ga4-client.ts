const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || 'G-YE3BHN9637';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function getCookie(name: string): string | undefined {
  return document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))
    ?.split('=')
    .slice(1)
    .join('=');
}

function getClientIdFromCookie(): string | undefined {
  const gaCookie = getCookie('_ga');
  const match = gaCookie?.match(/^GA\d+\.\d+\.(\d+\.\d+)$/);
  return match?.[1];
}

function getSessionIdFromCookie(): string | undefined {
  const sessionCookieName = `_ga_${GA4_MEASUREMENT_ID.replace('G-', '')}`;
  const sessionCookie = getCookie(sessionCookieName);
  return sessionCookie?.match(/\.s(\d+)/)?.[1] || sessionCookie?.split('.')?.[2];
}

function gtagGet(field: 'client_id' | 'session_id'): Promise<string | undefined> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
      resolve(undefined);
      return;
    }

    const timer = window.setTimeout(() => resolve(undefined), 1200);
    window.gtag('get', GA4_MEASUREMENT_ID, field, (value: unknown) => {
      window.clearTimeout(timer);
      resolve(typeof value === 'string' || typeof value === 'number' ? String(value) : undefined);
    });
  });
}

function getLeadSource(): string {
  const url = new URL(window.location.href);
  const utmSource = url.searchParams.get('utm_source');
  if (utmSource) return utmSource;
  if (document.referrer) {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return 'referral';
    }
  }
  return 'direct';
}

export async function getGa4LeadAttribution() {
  const [clientId, sessionId] = await Promise.all([
    gtagGet('client_id'),
    gtagGet('session_id'),
  ]);

  return {
    clientId: clientId || getClientIdFromCookie(),
    sessionId: sessionId || getSessionIdFromCookie(),
    leadSource: getLeadSource(),
    pageUrl: window.location.href,
    timestamp: new Date().toISOString(),
  };
}
