import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function DesignIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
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

        {/* Artboard 1: Wireframe */}
        <rect x="28" y="42" width="174" height="236" rx="12" fill="#121212" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
        <rect x="42" y="58" width="52" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
        <rect x="42" y="76" width="146" height="62" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <line x1="42" y1="76" x2="188" y2="138" stroke="rgba(255,255,255,0.08)" />
        <line x1="188" y1="76" x2="42" y2="138" stroke="rgba(255,255,255,0.08)" />
        <rect x="42" y="152" width="110" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
        <rect x="42" y="168" width="136" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
        <rect x="42" y="182" width="96" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
        <rect x="42" y="204" width="66" height="54" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <rect x="118" y="204" width="70" height="54" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />

        {/* Artboard 2: Refined UI Card */}
        <rect x="166" y="74" width="194" height="244" rx="14" fill="#161616" stroke="rgba(255,74,28,0.55)" />
        <rect x="182" y="92" width="162" height="84" rx="10" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <circle cx="212" cy="134" r="18" fill="rgba(255,74,28,0.18)" stroke="#FF4A1C" />
        <rect x="242" y="116" width="84" height="10" rx="5" fill="rgba(255,255,255,0.8)" />
        <rect x="242" y="134" width="64" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
        <rect x="242" y="148" width="44" height="14" rx="6" fill="#FF4A1C" />

        <rect x="182" y="192" width="74" height="52" rx="8" fill="#121212" stroke="rgba(255,255,255,0.08)" />
        <rect x="192" y="204" width="38" height="7" rx="3.5" fill="rgba(255,255,255,0.65)" />
        <rect x="192" y="218" width="52" height="6" rx="3" fill="rgba(255,255,255,0.22)" />

        <rect x="268" y="192" width="76" height="52" rx="8" fill="#121212" stroke="rgba(255,255,255,0.08)" />
        <rect x="278" y="204" width="42" height="7" rx="3.5" fill="rgba(255,255,255,0.65)" />
        <rect x="278" y="218" width="50" height="6" rx="3" fill="rgba(255,255,255,0.22)" />

        <rect x="182" y="260" width="162" height="36" rx="10" fill="#FF4A1C" />
        <rect x="234" y="275" width="58" height="6" rx="3" fill="#FFFFFF" />

        {/* Artboard 3: Colour & Typography Swatches */}
        <rect x="342" y="42" width="150" height="196" rx="12" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <text x="358" y="68" fill="#FFFFFF" fontSize="22" fontWeight="500" fontFamily="system-ui, sans-serif">
          Aa
        </text>
        <rect x="394" y="54" width="74" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />
        <rect x="394" y="67" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        <line x1="358" y1="88" x2="476" y2="88" stroke="rgba(255,255,255,0.08)" />

        {/* Swatch tiles */}
        <rect x="358" y="102" width="34" height="34" rx="8" fill="#FF4A1C" />
        <rect x="400" y="102" width="34" height="34" rx="8" fill="#E03B10" />
        <rect x="442" y="102" width="34" height="34" rx="8" fill="#FFFFFF" />
        <rect x="358" y="144" width="34" height="34" rx="8" fill="#161616" stroke="rgba(255,255,255,0.18)" />
        <rect x="400" y="144" width="34" height="34" rx="8" fill="#2A2A2A" />
        <rect x="442" y="144" width="34" height="34" rx="8" fill="#737373" />

        <rect x="358" y="194" width="118" height="28" rx="8" fill="#161616" stroke="rgba(255,255,255,0.1)" />
        <rect x="368" y="205" width="44" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
        <circle cx="462" cy="208" r="5" fill="#FF4A1C" />

        {/* Bezier curve and pen-tool cursor */}
        <path d="M126 286 C198 228, 302 318, 396 266" stroke="#FF4A1C" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="126" cy="286" r="4" fill="#0A0A0A" stroke="#FF4A1C" strokeWidth="1.5" />
        <circle cx="396" cy="266" r="4" fill="#0A0A0A" stroke="#FF4A1C" strokeWidth="1.5" />
        <g transform="translate(396 266)">
          <path d="M2 2 L24 10 L14 14 L10 24 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
        </g>
      </svg>
      <figcaption className="sr-only">
        Abstract illustration of overlapping design artboards showing a wireframe, refined UI card, colour and typography swatches and a pen-tool cursor.
      </figcaption>
    </figure>
  );
}
