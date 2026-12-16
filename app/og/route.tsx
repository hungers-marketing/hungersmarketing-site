import { ImageResponse } from 'next/og';
import { getBrandLogoDataUri, getOgPoppinsFonts } from '@/lib/og-assets';

export const runtime = 'nodejs';

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'Shopify Development & Paid Media Agency';
  const category = searchParams.get('category') || 'Shopify Partner Agency';
  const logoSrc = getBrandLogoDataUri();
  const fonts = getOgPoppinsFonts();

  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0A0A',
          color: '#FFFFFF',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          fontFamily: 'Poppins',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={210} height={60} alt="Hungers Marketing" />
          <div style={{ color: '#FF4A1C', fontSize: 20, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
            {category}
          </div>
        </div>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>
          {title}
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
          <span style={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: 18, fontWeight: 400 }}>
            www.hungersmarketing.com
          </span>
          <span style={{ color: '#FF4A1C', fontSize: 18, fontWeight: 600 }}>
            UK • USA • UAE
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
