import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from 'next-themes';
import Script from 'next/script';
import '../styles/globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SettingsPanel from '@/components/layout/SettingsPanel';
import CustomCursor from '@/components/layout/CustomCursor';
import PreferenceSync from '@/components/layout/PreferenceSync';
import { preferenceBootScript } from '@/lib/preferenceBootScript';
import CommandPalette from '@/components/layout/CommandPalette';
import Toaster from '@/components/ui/Toaster';
import SuppressWarnings from '@/components/layout/SuppressWarnings';

// Self-hosted variable fonts so builds never depend on the Google Fonts network.
// The latin-ext files are separate families used as per-glyph fallbacks (e.g. ǹ in "àǹfààní").
const syne = localFont({
  src: './fonts/syne-latin.woff2',
  weight: '400 800',
  variable: '--font-syne',
  display: 'swap',
});
const syneExt = localFont({
  src: './fonts/syne-latin-ext.woff2',
  weight: '400 800',
  variable: '--font-syne-ext',
  display: 'swap',
  preload: false,
});

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans',
  display: 'swap',
});
const dmSansExt = localFont({
  src: './fonts/dm-sans-latin-ext.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans-ext',
  display: 'swap',
  preload: false,
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '100 800',
  variable: '--font-jetbrains',
  display: 'swap',
});

import { BASE_URL } from '@/lib/seo';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090d' },
    { media: '(prefers-color-scheme: light)', color: '#f5f4f0' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
    template: '%s | Lanre Sanni',
  },
  description:
    'Sanni Olanrewaju (Lanre) — Engineering Lead, CTO & AI Engineer in Lagos. 6+ years building fintech, mobility and AI products: multi-agent LLM systems, realtime platforms and the teams behind them.',
  keywords: [
    'Lanre Sanni',
    'Sanni Olanrewaju',
    'CTO',
    'AI Engineer',
    'Backend Engineer',
    'Fintech',
    'Next.js',
    'Laravel',
    'Nigeria',
    'Lagos',
    'LLM',
    'AI Agents',
    'Software Engineer',
    'Full Stack',
    'Cloud Architecture',
    'AWS',
    'TypeScript',
    'React',
    'NestJS',
    'RAG Pipeline',
    'Vector Database',
    'MCP',
    'Chief Technology Officer',
    'Engineering Lead',
    'E-TiGO',
    'Anthyx',
    'Tech Lead',
    'Portfolio',
    'Lagos Software Engineer',
    'Nigerian CTO',
    'Multi-Agent Systems',
    'Ride-Hailing Backend',
    'Hire AI Engineer',
  ],
  authors: [{ name: 'Sanni Olanrewaju', url: 'https://github.com/oluwaeinstein007' }],
  creator: 'Sanni Olanrewaju',
  applicationName: 'Lanre Sanni',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  publisher: 'Sanni Olanrewaju',
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
    description:
      'Case studies, open-source AI tools and the resume of Sanni Olanrewaju — building fintech, mobility and multi-agent AI products from Lagos.',
    url: BASE_URL,
    siteName: 'Lanre Sanni',
    type: 'profile',
    firstName: 'Olanrewaju',
    lastName: 'Sanni',
    username: 'lanrecodes',
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Lanre Sanni — CTO & AI Engineer',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
    description:
      'Case studies, open-source AI tools and the resume of Sanni Olanrewaju (Lanre).',
    creator: '@lanrecodes',
    site: '@lanrecodes',
    images: [
      {
        url: '/opengraph-image',
        alt: 'Lanre Sanni — CTO & AI Engineer',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon-48.png',
  },
  other: {
    'geo.region': 'NG-LA',
    'geo.placename': 'Lagos, Nigeria',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${syneExt.variable} ${dmSans.variable} ${dmSansExt.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {/* Apply saved accent / font size / motion preference before first paint */}
        <Script id="preference-boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: preferenceBootScript }} />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="lanre-theme"
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            Skip to content
          </a>
          <SuppressWarnings />
          <PreferenceSync />
          <CustomCursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <SettingsPanel />
          <CommandPalette />
          <Toaster />
          <div className="page-grain" aria-hidden="true" />
        </ThemeProvider>
      </body>
    </html>
  );
}
