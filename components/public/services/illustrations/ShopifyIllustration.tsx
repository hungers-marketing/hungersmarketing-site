import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function ShopifyIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <figure className="relative w-full">
      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <rect x="8" y="16" width="384" height="320" rx="16" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <rect x="8" y="16" width="384" height="36" rx="16" fill="#161616" />
        <rect x="8" y="40" width="384" height="12" fill="#161616" />
        <line x1="8" y1="52" x2="392" y2="52" stroke="rgba(255,255,255,0.08)" />
        <circle cx="28" cy="34" r="4" fill="rgba(255,255,255,0.22)" />
        <circle cx="42" cy="34" r="4" fill="rgba(255,255,255,0.16)" />
        <circle cx="56" cy="34" r="4" fill="rgba(255,255,255,0.12)" />
        <rect x="108" y="27" width="180" height="14" rx="7" fill="rgba(255,255,255,0.06)" />

        {/* Storefront hero block */}
        <rect x="26" y="68" width="236" height="96" rx="12" fill="#161616" stroke="rgba(255,255,255,0.1)" />
        <rect x="42" y="84" width="64" height="8" rx="4" fill="#FF4A1C" fillOpacity="0.85" />
        <rect x="42" y="100" width="136" height="12" rx="6" fill="rgba(255,255,255,0.82)" />
        <rect x="42" y="118" width="104" height="8" rx="4" fill="rgba(255,255,255,0.24)" />
        <rect x="42" y="136" width="68" height="18" rx="8" fill="#FF4A1C" />
        <rect x="192" y="82" width="54" height="68" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />

        {/* Product grid */}
        <rect x="26" y="178" width="72" height="138" rx="10" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="34" y="186" width="56" height="64" rx="8" fill="rgba(255,255,255,0.06)" />
        <rect x="34" y="260" width="44" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />
        <rect x="34" y="274" width="32" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
        <rect x="34" y="292" width="56" height="14" rx="6" fill="rgba(255,74,28,0.18)" stroke="rgba(255,74,28,0.45)" />

        <rect x="108" y="178" width="72" height="138" rx="10" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="116" y="186" width="56" height="64" rx="8" fill="rgba(255,255,255,0.06)" />
        <rect x="116" y="260" width="48" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />
        <rect x="116" y="274" width="30" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
        <rect x="116" y="292" width="56" height="14" rx="6" fill="rgba(255,255,255,0.06)" />

        <rect x="190" y="178" width="72" height="138" rx="10" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="198" y="186" width="56" height="64" rx="8" fill="rgba(255,255,255,0.06)" />
        <rect x="198" y="260" width="42" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />
        <rect x="198" y="274" width="34" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
        <rect x="198" y="292" width="56" height="14" rx="6" fill="rgba(255,255,255,0.06)" />

        {/* Cart drawer */}
        <rect x="274" y="68" width="102" height="248" rx="12" fill="#0F0F0F" stroke="rgba(255,255,255,0.1)" />
        <rect x="286" y="82" width="48" height="8" rx="4" fill="rgba(255,255,255,0.72)" />
        <rect x="286" y="102" width="78" height="36" rx="8" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="294" y="110" width="20" height="20" rx="5" fill="rgba(255,255,255,0.08)" />
        <rect x="320" y="112" width="36" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <rect x="320" y="122" width="24" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        <rect x="286" y="148" width="78" height="36" rx="8" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="294" y="156" width="20" height="20" rx="5" fill="rgba(255,255,255,0.08)" />
        <rect x="320" y="158" width="34" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <rect x="320" y="168" width="22" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        <line x1="286" y1="258" x2="364" y2="258" stroke="rgba(255,255,255,0.1)" />
        <rect x="286" y="270" width="40" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
        <rect x="286" y="286" width="78" height="20" rx="8" fill="#FF4A1C" />

        {/* Floating Theme Sections panel */}
        <rect x="364" y="114" width="148" height="196" rx="14" fill="#161616" stroke="rgba(255,74,28,0.45)" />
        <rect x="378" y="130" width="76" height="8" rx="4" fill="#FF4A1C" />
        <text x="378" y="154" fill="rgba(255,255,255,0.78)" fontSize="10" fontFamily="system-ui, sans-serif">
          Theme sections
        </text>
        <rect x="378" y="166" width="120" height="24" rx="7" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <circle cx="390" cy="178" r="3" fill="#FF4A1C" />
        <rect x="400" y="175" width="56" height="6" rx="3" fill="rgba(255,255,255,0.65)" />

        <rect x="378" y="198" width="120" height="24" rx="7" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <circle cx="390" cy="210" r="3" fill="rgba(255,255,255,0.35)" />
        <rect x="400" y="207" width="68" height="6" rx="3" fill="rgba(255,255,255,0.48)" />

        <rect x="378" y="230" width="120" height="24" rx="7" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <circle cx="390" cy="242" r="3" fill="rgba(255,255,255,0.35)" />
        <rect x="400" y="239" width="50" height="6" rx="3" fill="rgba(255,255,255,0.48)" />

        <rect x="378" y="266" width="120" height="28" rx="8" fill="rgba(255,74,28,0.14)" stroke="rgba(255,74,28,0.4)" strokeDasharray="4 3" />
        <rect x="414" y="277" width="48" height="6" rx="3" fill="#FF4A1C" />
      </svg>
      <figcaption className="sr-only">
        Abstract illustration of a custom Shopify storefront layout with hero banner, product grid, cart drawer and modular theme sections panel.
      </figcaption>
    </figure>
  );
}
