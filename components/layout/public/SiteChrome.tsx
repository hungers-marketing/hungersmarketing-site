'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from '@/components/layout/public/Navbar';
import Footer from '@/components/layout/Footer';
import SiteWidgets from '@/components/layout/public/SiteWidgets';

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="site-main">{children}</main>
        <Footer />
        <SiteWidgets />
      </MotionConfig>
    </LazyMotion>
  );
}
