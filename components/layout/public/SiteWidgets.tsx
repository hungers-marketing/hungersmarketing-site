'use client';

import dynamic from 'next/dynamic';

const WhatsAppButton = dynamic(() => import('@/components/ui/WhatsAppButton'), { ssr: false });
const LeadCapturePopup = dynamic(() => import('@/components/public/lead-capture/LeadCapturePopup'), { ssr: false });

export default function SiteWidgets() {
  return (
    <>
      <WhatsAppButton />
      <LeadCapturePopup />
    </>
  );
}
