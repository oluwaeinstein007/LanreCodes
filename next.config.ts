import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [
      { pathname: '/profile/**' },
      { pathname: '/speaking/**' },
      { pathname: '/projects/**' },
    ],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        // No global canonical header here: it pointed every route (e.g. /resume) at the home page.
        // Each page declares its own canonical via metadata.alternates.
        headers: securityHeaders,
      },
      {
        source: '/(.*)\\.(jpg|jpeg|png|svg|webp|avif|ico|gif)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/cv/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Old resume filename — keep previously shared links working.
        source: '/cv/Sanni_Lanre_Resume.pdf',
        destination: '/cv/Sanni_Olanrewaju_Resume.pdf',
        permanent: false,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
