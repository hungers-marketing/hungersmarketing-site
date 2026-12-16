import { VERIFIED_CREDENTIALS } from '@/data/proof';

/** Renders verified badges only (data/proof.ts). Renders nothing when none are configured. */
export default function CredentialsBar() {
  if (!VERIFIED_CREDENTIALS.length) return null;
  return (
    <section aria-label="Verified credentials" className="py-6 border-y border-white/10">
      <ul className="container-max flex flex-wrap items-center justify-center gap-4">
        {VERIFIED_CREDENTIALS.map((c) => (
          <li key={c.url}>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full surface-card px-4 py-2 text-sm text-white/80 hover:text-white">
              {c.label} <span className="sr-only">(opens {c.issuer} profile)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
