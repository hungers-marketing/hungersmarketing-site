import Link from 'next/link';
import LastUpdated from '@/components/seo/LastUpdated';
import { DEFAULT_REVIEWER } from '@/data/authors';

/** Visible "last updated" date and reviewer credit (Phase 4 minimum). */
export default function PageMetaBar({ updatedAt }: { updatedAt: string }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55">
      <LastUpdated date={updatedAt} />
      <span>
        Reviewed by{' '}
        <Link href={DEFAULT_REVIEWER.url} className="text-white/85 font-semibold hover:text-brand">
          {DEFAULT_REVIEWER.name}
        </Link>
        , {DEFAULT_REVIEWER.role}
      </span>
    </div>
  );
}
