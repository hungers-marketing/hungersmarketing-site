import React from 'react';
import ShopifyIllustration from './ShopifyIllustration';
import MarketplaceIllustration from './MarketplaceIllustration';
import DesignIllustration from './DesignIllustration';
import PerformanceIllustration from './PerformanceIllustration';
import WebDevIllustration from './WebDevIllustration';
import AppIllustration from './AppIllustration';

interface ServiceIllustrationProps {
  slug: string;
  className?: string;
}

export default function ServiceIllustration({ slug, className }: ServiceIllustrationProps) {
  switch (slug) {
    case 'shopify-development':
      return <ShopifyIllustration className={className} />;
    case 'ecommerce-marketplace-management':
      return <MarketplaceIllustration className={className} />;
    case 'graphic-ui-ux-design':
      return <DesignIllustration className={className} />;
    case 'performance-marketing':
      return <PerformanceIllustration className={className} />;
    case 'web-development':
      return <WebDevIllustration className={className} />;
    case 'app-development':
      return <AppIllustration className={className} />;
    default:
      return <ShopifyIllustration className={className} />;
  }
}
