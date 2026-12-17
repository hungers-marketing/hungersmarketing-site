import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function AppIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <figure className="relative w-full">
      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <rect x="8" y="16" width="504" height="328" rx="16" fill="#0F0F0F" stroke="rgba(255,255,255,0.1)" />

        {/* Left phone frame: List + chart shape */}
        <rect x="66" y="36" width="174" height="288" rx="24" fill="#121212" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        <rect x="132" y="48" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        {/* Header bar */}
        <rect x="84" y="68" width="78" height="9" rx="4.5" fill="rgba(255,255,255,0.78)" />
        <circle cx="212" cy="72" r="10" fill="rgba(255,74,28,0.18)" stroke="#FF4A1C" />

        {/* Abstract chart card */}
        <rect x="84" y="92" width="138" height="84" rx="12" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="96" y="104" width="52" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <path
          d="M96 158 C114 156, 122 132, 142 138 C162 144, 174 118, 210 112"
          stroke="#FF4A1C"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="210" cy="112" r="4" fill="#FF4A1C" />

        {/* List items */}
        <rect x="84" y="188" width="138" height="34" rx="9" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="96" y="198" width="14" height="14" rx="4" fill="rgba(255,74,28,0.22)" />
        <rect x="118" y="199" width="66" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
        <rect x="118" y="209" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        <rect x="84" y="230" width="138" height="34" rx="9" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="96" y="240" width="14" height="14" rx="4" fill="rgba(255,255,255,0.1)" />
        <rect x="118" y="241" width="58" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
        <rect x="118" y="251" width="46" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        <rect x="84" y="272" width="138" height="34" rx="9" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="96" y="282" width="14" height="14" rx="4" fill="rgba(255,255,255,0.1)" />
        <rect x="118" y="283" width="72" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
        <rect x="118" y="293" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        {/* Right phone frame: Assistant / Chat UI */}
        <rect x="280" y="36" width="174" height="288" rx="24" fill="#121212" stroke="rgba(255,74,28,0.55)" strokeWidth="1.5" />
        <rect x="346" y="48" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />

        <rect x="298" y="68" width="64" height="9" rx="4.5" fill="rgba(255,255,255,0.78)" />
        <rect x="404" y="66" width="32" height="14" rx="7" fill="rgba(255,74,28,0.18)" />

        {/* Incoming chat bubble */}
        <rect x="298" y="96" width="112" height="44" rx="12" fill="#161616" stroke="rgba(255,255,255,0.08)" />
        <rect x="310" y="109" width="84" height="6" rx="3" fill="rgba(255,255,255,0.62)" />
        <rect x="310" y="121" width="60" height="6" rx="3" fill="rgba(255,255,255,0.28)" />

        {/* Outgoing accent chat bubble */}
        <rect x="326" y="152" width="110" height="44" rx="12" fill="#FF4A1C" />
        <rect x="338" y="165" width="78" height="6" rx="3" fill="#FFFFFF" />
        <rect x="338" y="177" width="52" height="6" rx="3" fill="rgba(255,255,255,0.72)" />

        {/* Smart action card inside chat */}
        <rect x="298" y="208" width="138" height="58" rx="12" fill="#161616" stroke="rgba(255,74,28,0.4)" />
        <circle cx="314" cy="224" r="5" fill="#FF4A1C" />
        <rect x="326" y="221" width="72" height="6" rx="3" fill="rgba(255,255,255,0.75)" />
        <rect x="310" y="238" width="114" height="16" rx="6" fill="rgba(255,255,255,0.06)" />

        {/* Input bar */}
        <rect x="298" y="280" width="138" height="28" rx="14" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <rect x="312" y="291" width="64" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
        <circle cx="420" cy="294" r="9" fill="#FF4A1C" />
      </svg>
      <figcaption className="sr-only">
        Abstract illustration of two mobile app frames showing an analytics list view and an interactive in-app assistant chat screen.
      </figcaption>
    </figure>
  );
}
