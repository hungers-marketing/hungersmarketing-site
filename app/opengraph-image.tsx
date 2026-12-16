import { ImageResponse } from 'next/og';
import { getBrandLogoDataUri, getOgPoppinsFonts } from '@/lib/og-assets';

export const runtime = 'nodejs';

export const alt = 'Hungers Marketing - Shopify Development & Paid Media Agency';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  const logoSrc = getBrandLogoDataUri();
  const fonts = getOgPoppinsFonts();

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0A',
          padding: '72px 80px',
          fontFamily: 'Poppins',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={220} height={63} alt="Hungers Marketing" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              display: 'flex',
              padding: '8px 18px',
              borderRadius: '100px',
              backgroundColor: 'rgba(255, 74, 28, 0.12)',
              border: '1px solid rgba(255, 74, 28, 0.35)',
              color: '#FF4A1C',
              fontSize: '18px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
            }}
          >
            Shopify Partner Agency
          </div>
          <h1
            style={{
              fontSize: '62px',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.08,
              letterSpacing: '-1px',
              margin: 0,
            }}
          >
            Shopify Development &amp; Paid Media Agency
          </h1>
          <p style={{ fontSize: '24px', color: 'rgba(255, 255, 255, 0.72)', margin: 0, lineHeight: 1.4, fontWeight: 400 }}>
            Custom Shopify 2.0 Stores • Meta &amp; Google Ads • Klaviyo Retention • CRO
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '24px',
          }}
        >
          <span style={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: '18px', fontWeight: 400 }}>
            www.hungersmarketing.com
          </span>
          <span style={{ color: '#FF4A1C', fontSize: '18px', fontWeight: 600 }}>
            UK • USA • UAE
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    },
  );
}
