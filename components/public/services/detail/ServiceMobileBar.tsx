'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ServiceMobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const cta = document.getElementById('final-cta');
    if (!cta) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 },
    );

    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A0A0A]/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-white/75">Free 20-minute review</span>
        <Link href="/book-a-call" className="btn btn-primary btn-sm">
          Book a free review <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
