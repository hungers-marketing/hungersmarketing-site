import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function PerformanceIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <figure className="relative w-full">
      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <rect x="8" y="16" width="504" height="328" rx="16" fill="#121212" stroke="rgba(255,255,255,0.1)" />

        {/* Left panel: Abstract growth bars + funnel (no axis numbers) */}
        <rect x="28" y="38" width="236" height="284" rx="12" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="46" y="56" width="76" height="8" rx="4" fill="rgba(255,255,255,0.65)" />
        <rect x="46" y="70" width="48" height="6" rx="3" fill="rgba(255,255,255,0.22)" />

        {/* Abstract bars */}
        <line x1="46" y1="196" x2="246" y2="196" stroke="rgba(255,255,255,0.1)" />
        <rect x="54" y="156" width="22" height="40" rx="5" fill="rgba(255,255,255,0.14)" />
        <rect x="86" y="140" width="22" height="56" rx="5" fill="rgba(255,255,255,0.18)" />
        <rect x="118" y="128" width="22" height="68" rx="5" fill="rgba(255,255,255,0.22)" />
        <rect x="150" y="110" width="22" height="86" rx="5" fill="rgba(255,74,28,0.45)" />
        <rect x="182" y="96" width="22" height="100" rx="5" fill="rgba(255,74,28,0.72)" />
        <rect x="214" y="80" width="22" height="116" rx="5" fill="#FF4A1C" />

        {/* Abstract funnel stages */}
        <polygon points="46,216 246,216 226,240 66,240" fill="rgba(255,255,255,0.08)" />
        <polygon points="68,248 224,248 202,272 90,272" fill="rgba(255,74,28,0.25)" />
        <polygon points="92,280 200,280 180,304 112,304" fill="#FF4A1C" />

        {/* Top-right: Search result card skeleton */}
        <rect x="282" y="38" width="210" height="130" rx="12" fill="#161616" stroke="rgba(255,255,255,0.1)" />
        <rect x="298" y="54" width="178" height="24" rx="12" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <circle cx="312" cy="66" r="4.5" stroke="#FF4A1C" strokeWidth="1.5" />
        <line x1="315.5" y1="69.5" x2="319" y2="73" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="326" y="63" width="84" height="6" rx="3" fill="rgba(255,255,255,0.35)" />

        <rect x="298" y="92" width="128" height="9" rx="4.5" fill="rgba(255,255,255,0.8)" />
        <rect x="298" y="108" width="166" height="6" rx="3" fill="rgba(255,255,255,0.24)" />
        <rect x="298" y="120" width="142" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
        <rect x="298" y="138" width="56" height="14" rx="7" fill="rgba(255,74,28,0.18)" stroke="rgba(255,74,28,0.45)" />
        <rect x="362" y="138" width="56" height="14" rx="7" fill="rgba(255,255,255,0.06)" />

        {/* Bottom-right: Ad card skeleton */}
        <rect x="282" y="184" width="210" height="138" rx="12" fill="#161616" stroke="rgba(255,74,28,0.45)" />
        <circle cx="308" cy="206" r="10" fill="rgba(255,255,255,0.12)" />
        <rect x="326" y="198" width="66" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
        <rect x="326" y="209" width="40" height="5" rx="2.5" fill="#FF4A1C" fillOpacity="0.8" />

        <rect x="298" y="226" width="178" height="54" rx="8" fill="#121212" stroke="rgba(255,255,255,0.08)" />
        <rect x="312" y="240" width="76" height="8" rx="4" fill="rgba(255,255,255,0.72)" />
        <rect x="312" y="255" width="54" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
        <rect x="424" y="236" width="38" height="34" rx="6" fill="rgba(255,74,28,0.22)" />

        <rect x="298" y="290" width="96" height="18" rx="7" fill="rgba(255,255,255,0.06)" />
        <rect x="404" y="290" width="72" height="18" rx="7" fill="#FF4A1C" />
      </svg>
      <figcaption className="sr-only">
        Abstract illustration of a performance marketing funnel and rising bars alongside search result and social ad card skeletons.
      </figcaption>
    </figure>
  );
}
