import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="container-max max-w-xl text-center">
        <div className="inline-block px-3 py-1 rounded-full bg-brand/15 text-brand text-xs font-semibold uppercase tracking-wider mb-6">
          404 Error
        </div>
        <h1 className="font-display text-4xl sm:text-6xl text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-white/60 text-base sm:text-lg mb-8 leading-relaxed">
          The page or article you are looking for doesn&apos;t exist or has been moved to a new URL.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={16} /> Return Home
          </Link>
          <Link href="/blog" className="btn btn-ghost">
            Browse Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
