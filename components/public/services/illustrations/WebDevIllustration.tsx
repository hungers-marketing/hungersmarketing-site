import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function WebDevIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <figure className="relative w-full">
      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* Left: Code window */}
        <rect x="8" y="24" width="246" height="312" rx="16" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <rect x="8" y="24" width="246" height="34" rx="16" fill="#161616" />
        <rect x="8" y="46" width="246" height="12" fill="#161616" />
        <line x1="8" y1="58" x2="254" y2="58" stroke="rgba(255,255,255,0.08)" />
        <circle cx="28" cy="41" r="4" fill="rgba(255,255,255,0.22)" />
        <circle cx="42" cy="41" r="4" fill="rgba(255,255,255,0.16)" />
        <circle cx="56" cy="41" r="4" fill="rgba(255,255,255,0.12)" />
        <text x="76" y="45" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="monospace">
          page.tsx
        </text>

        {/* Generic harmless JSX lines */}
        <text x="26" y="86" fill="#FF4A1C" fontSize="11" fontFamily="monospace">
          export default function
        </text>
        <text x="184" y="86" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
          Page()
        </text>
        <text x="26" y="108" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="monospace">
          {'  return ('}
        </text>
        <text x="26" y="130" fill="rgba(255,255,255,0.72)" fontSize="11" fontFamily="monospace">
          {'    <main className="grid">'}
        </text>
        <text x="26" y="152" fill="#FF4A1C" fontSize="11" fontFamily="monospace">
          {'      <HeroSection />'}
        </text>
        <text x="26" y="174" fill="rgba(255,255,255,0.72)" fontSize="11" fontFamily="monospace">
          {'      <FeatureGrid />'}
        </text>
        <text x="26" y="196" fill="rgba(255,255,255,0.72)" fontSize="11" fontFamily="monospace">
          {'      <PortalData />'}
        </text>
        <text x="26" y="218" fill="rgba(255,255,255,0.72)" fontSize="11" fontFamily="monospace">
          {'    </main>'}
        </text>
        <text x="26" y="240" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="monospace">
          {'  );'}
        </text>
        <text x="26" y="262" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="monospace">
          {'}'}
        </text>

        <rect x="26" y="286" width="210" height="32" rx="8" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <circle cx="42" cy="302" r="4" fill="#FF4A1C" />
        <rect x="54" y="299" width="82" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
        <rect x="174" y="295" width="48" height="14" rx="6" fill="rgba(255,74,28,0.18)" />

        {/* Right: Responsive desktop layout preview */}
        <rect x="274" y="24" width="238" height="218" rx="14" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <rect x="274" y="24" width="238" height="28" rx="14" fill="#161616" />
        <rect x="274" y="42" width="238" height="10" fill="#161616" />
        <line x1="274" y1="52" x2="512" y2="52" stroke="rgba(255,255,255,0.08)" />
        <rect x="292" y="34" width="64" height="8" rx="4" fill="rgba(255,255,255,0.16)" />

        <rect x="290" y="68" width="206" height="66" rx="10" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="304" y="82" width="96" height="10" rx="5" fill="rgba(255,255,255,0.78)" />
        <rect x="304" y="98" width="70" height="6" rx="3" fill="rgba(255,255,255,0.24)" />
        <rect x="304" y="112" width="52" height="12" rx="6" fill="#FF4A1C" />
        <rect x="424" y="78" width="58" height="46" rx="8" fill="rgba(255,255,255,0.06)" />

        <rect x="290" y="148" width="62" height="76" rx="8" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="300" y="160" width="24" height="24" rx="6" fill="rgba(255,74,28,0.18)" />
        <rect x="300" y="194" width="42" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
        <rect x="300" y="206" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        <rect x="362" y="148" width="62" height="76" rx="8" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="372" y="160" width="24" height="24" rx="6" fill="rgba(255,255,255,0.08)" />
        <rect x="372" y="194" width="42" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
        <rect x="372" y="206" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        {/* Overlapping Mobile frame */}
        <rect x="412" y="164" width="94" height="172" rx="16" fill="#0A0A0A" stroke="rgba(255,74,28,0.6)" strokeWidth="1.5" />
        <rect x="444" y="174" width="30" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        <rect x="424" y="190" width="70" height="44" rx="8" fill="#161616" />
        <rect x="432" y="200" width="44" height="7" rx="3.5" fill="rgba(255,255,255,0.75)" />
        <rect x="432" y="213" width="32" height="10" rx="5" fill="#FF4A1C" />
        <rect x="424" y="244" width="70" height="32" rx="8" fill="#161616" />
        <rect x="432" y="254" width="48" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <rect x="432" y="264" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
        <rect x="424" y="286" width="70" height="34" rx="8" fill="#161616" />
        <rect x="432" y="296" width="42" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <rect x="432" y="306" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
      </svg>
      <figcaption className="sr-only">
        Abstract illustration of a TypeScript JSX code editor alongside responsive desktop and mobile website layout previews.
      </figcaption>
    </figure>
  );
}
