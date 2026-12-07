import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
    id: '/',
    short_name: 'Lanre Sanni',
    description:
      'Strategic CTO and AI Engineer with 6+ years building scalable products across fintech, travel, and emerging technology.',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090d',
    theme_color: '#4f6cf7',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    categories: ['portfolio', 'technology', 'business'],
    lang: 'en',
    dir: 'ltr',
  };
}
