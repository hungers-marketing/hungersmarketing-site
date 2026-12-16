const permanentRedirects = [
  ['/pages/portfolio', '/case-studies'],
  ['/pages/shopify-virtual-assistant', '/services/shopify-store-development'],
  ['/pages/barkadilly', '/case-studies'],
  ['/blogs/blogs/:slug', '/blog/:slug'],
  ['/blogs/:slug', '/blog/:slug'],
  ['/portfolio', '/case-studies'],
  ['/portfolio/:slug*', '/case-studies/:slug*'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [
      { pathname: '/images/**' },
      { pathname: '/hungers-logo.png' },
    ],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
    ],
  },
  turbopack: {},
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // One canonical host: apex (hungersmarketing.com) -> www. Override with env vars if needed.
      {
        source: '/:path*',
        has: [{ type: 'host', value: process.env.APEX_DOMAIN || 'hungersmarketing.com' }],
        destination: `https://${process.env.CANONICAL_DOMAIN || 'www.hungersmarketing.com'}/:path*`,
        permanent: true,
      },
      ...permanentRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  webpack: (config) => {
    const fs = require('fs');
    const path = require('path');
    const canonicalDir = fs.realpathSync.native ? fs.realpathSync.native(__dirname) : fs.realpathSync(__dirname);
    config.context = canonicalDir;
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@': canonicalDir,
      next: path.resolve(canonicalDir, 'node_modules/next'),
    };
    return config;
  },
};

const withBundleAnalyzer = process.env.ANALYZE === 'true'
  ? require('@next/bundle-analyzer')({ enabled: true, openAnalyzer: false })
  : (config) => config;

module.exports = withBundleAnalyzer(nextConfig);
