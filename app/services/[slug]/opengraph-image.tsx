import { ImageResponse } from 'next/og';
import { getServiceBySlug } from '@/data/services';
import { getBrandLogoDataUri, getOgPoppinsFonts } from '@/lib/og-assets';

export const runtime = 'nodejs';

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const title = service?.h1 || service?.title || 'Shopify, Marketplace, Web & App Services';
  const subtitle = service?.shortDesc || 'Shopify development, marketplace management, design, marketing, web and app development for UK, US and UAE brands.';
  const eyebrow = service?.eyebrow || 'Hungers Marketing';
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={200} height={57} alt="Hungers Marketing" />
          <span style={{ color: '#FF4A1C', fontSize: '18px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.5px' }}>
            {eyebrow}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px' }}>
          <h1
            style={{
              fontSize: '58px',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.08,
              letterSpacing: '-1px',
              margin: 0,
            }}
          >
            {title}
          </h1>
          <p style={{ fontSize: '24px', color: 'rgba(255, 255, 255, 0.72)', margin: 0, lineHeight: 1.4, fontWeight: 400 }}>
            {subtitle}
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
          <span style={{ color: '#FF4A1C', fontSize: '18px', fontWeight: 600 }}>
            UK • USA • UAE
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: '18px', fontWeight: 400 }}>
            hungersmarketing.com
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
