import React from 'react';

interface IllustrationProps {
  className?: string;
}

export default function MarketplaceIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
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

        {/* Connection lines from central hub to four marketplaces */}
        <path d="M214 162 L134 102" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M306 162 L386 102" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M214 198 L134 258" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M306 198 L386 258" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Stock sync ring around central store node */}
        <path
          d="M260 112 A68 68 0 0 1 324 156"
          stroke="#FF4A1C"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M318 153 L325 159 L327 149" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M260 248 A68 68 0 0 1 196 204"
          stroke="#FF4A1C"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M202 207 L195 201 L193 211" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Central Store / Shopify Hub */}
        <rect x="208" y="138" width="104" height="84" rx="14" fill="#161616" stroke="rgba(255,74,28,0.65)" strokeWidth="1.5" />
        <rect x="242" y="152" width="36" height="28" rx="6" fill="rgba(255,74,28,0.16)" stroke="#FF4A1C" strokeWidth="1.5" />
        <path d="M248 162 L260 168 L272 162" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="260" y1="168" x2="260" y2="177" stroke="#FF4A1C" strokeWidth="1.5" />
        <text x="260" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="500" fontFamily="system-ui, sans-serif">
          Shopify Hub
        </text>
        <text x="260" y="212" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="system-ui, sans-serif">
          Stock sync
        </text>

        {/* Top-left: Amazon */}
        <rect x="34" y="54" width="128" height="72" rx="12" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <circle cx="62" cy="90" r="16" fill="rgba(255,255,255,0.06)" />
        <g transform="translate(53 81) scale(0.036)">
          <path
            d="M257.2 162.7c-48.7 1.8-169.5 15.5-169.5 117.5 0 109.5 138.3 114 183.5 43.2 6.5 10.2 35.4 37.5 45.3 46.8l56.8-56S341 288.9 341 261.4V114.3C341 89 316.5 32 228.7 32 140.7 32 94 87 94 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5 40.7-.1 35.5 29.8 35.5 69.1zm0 86.8c0 80-84.2 68-84.2 17.2 0-47.2 50.5-56.7 84.2-57.8v40.6zm136 163.5c-7.7 10-70 67-174.5 67S34.2 408.5 9.7 379c-6.8-7.7 1-11.3 5.5-8.3C88.5 415.2 203 488.5 387.7 401c7.5-3.7 13.3 2 5.5 12zm39.8 2.2c-6.5 15.8-16 26.8-21.2 31-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2-10.8 1-13 2-14-.3-2.3-5.7 21.7-15.5 37.5-17.5 15.7-1.8 41-.8 46 5.7 3.7 5.1 0 27.1-6.5 43.1z"
            fill="#FFFFFF"
          />
        </g>
        <text x="88" y="88" fill="#FFFFFF" fontSize="12" fontWeight="500" fontFamily="system-ui, sans-serif">
          Amazon
        </text>
        <rect x="88" y="96" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        {/* Top-right: eBay */}
        <rect x="358" y="54" width="128" height="72" rx="12" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <rect x="372" y="74" width="38" height="32" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
        <text x="391" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
          eBay
        </text>
        <text x="420" y="88" fill="#FFFFFF" fontSize="12" fontWeight="500" fontFamily="system-ui, sans-serif">
          eBay
        </text>
        <rect x="420" y="96" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        {/* Bottom-left: TikTok Shop */}
        <rect x="34" y="234" width="128" height="72" rx="12" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <circle cx="62" cy="270" r="16" fill="rgba(255,255,255,0.06)" />
        <g transform="translate(54 262) scale(0.68)">
          <path
            d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
            fill="#FFFFFF"
          />
        </g>
        <text x="86" y="268" fill="#FFFFFF" fontSize="11" fontWeight="500" fontFamily="system-ui, sans-serif">
          TikTok Shop
        </text>
        <rect x="86" y="276" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        {/* Bottom-right: Temu */}
        <rect x="358" y="234" width="128" height="72" rx="12" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <rect x="372" y="254" width="38" height="32" rx="8" fill="rgba(255,74,28,0.16)" stroke="rgba(255,74,28,0.45)" />
        <text x="391" y="274" textAnchor="middle" fill="#FF4A1C" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
          Temu
        </text>
        <text x="420" y="268" fill="#FFFFFF" fontSize="12" fontWeight="500" fontFamily="system-ui, sans-serif">
          Temu
        </text>
        <rect x="420" y="276" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

        {/* Sync status chip */}
        <rect x="206" y="286" width="108" height="26" rx="13" fill="#161616" stroke="rgba(255,255,255,0.12)" />
        <circle cx="222" cy="299" r="3.5" fill="#FF4A1C" />
        <text x="234" y="303" fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="system-ui, sans-serif">
          Orders + stock
        </text>
      </svg>
      <figcaption className="sr-only">
        Abstract diagram showing a central Shopify store hub syncing inventory and orders to Amazon, eBay, TikTok Shop and Temu.
      </figcaption>
    </figure>
  );
}
