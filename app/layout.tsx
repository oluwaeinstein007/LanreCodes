import type { Metadata } from 'next';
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

const BASE_URL = 'https://lanre-codes.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Lanre Sanni — CTO & AI Engineer',
    template: '%s | Lanre Sanni',
  },
  description:
    'Sanni Olanrewaju (Lanre) is an Engineering Lead, CTO and AI Engineer with 6+ years building scalable products across fintech, mobility, travel, and AI. Founder of Anthyx, CTO at Travel Avatar, and recently led engineering at E-TiGO. Expert in Laravel, Next.js, LLM agents, and cloud infrastructure.',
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
  ],
  authors: [{ name: 'Sanni Olanrewaju', url: 'https://github.com/oluwaeinstein007' }],
  creator: 'Sanni Olanrewaju',
  publisher: 'Sanni Olanrewaju',
  category: 'technology',
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: 'Lanre Sanni — CTO & AI Engineer',
    description:
      'Strategic CTO and AI Engineer building scalable systems, AI agents, and engineering teams across fintech, travel, and emerging tech.',
    url: BASE_URL,
    siteName: 'Lanre Sanni',
    type: 'profile',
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
    title: 'Lanre Sanni — CTO & AI Engineer',
    description:
      'Strategic CTO and AI Engineer building scalable systems, AI agents, and engineering teams.',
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
      { url: '/favicon.png', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sanni Olanrewaju',
  alternateName: ['Lanre Sanni', 'Lanre Codes'],
  url: BASE_URL,
  image: `${BASE_URL}/profile/lanre.jpg`,
  jobTitle: 'Chief Technology Officer & AI Engineer',
  description:
    'Strategic CTO and AI Engineer with 6+ years building scalable products across fintech, travel, and emerging technology.',
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Large Language Models',
    'AI Agents',
    'Software Architecture',
    'Cloud Infrastructure',
    'Fintech',
    'Next.js',
    'Laravel',
    'TypeScript',
  ],
  sameAs: [
    'https://github.com/oluwaeinstein007',
    'https://www.linkedin.com/in/lanre-codes',
    'https://x.com/lanrecodes',
  ],
  worksFor: [
    {
      '@type': 'Organization',
      name: 'Anthyx',
      url: 'https://useanthyx.com',
    },
    {
      '@type': 'Organization',
      name: 'Travel Avatar',
    },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lagos',
    addressCountry: 'NG',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Lanre Sanni — CTO & AI Engineer',
  url: BASE_URL,
  description:
    'Personal portfolio and professional profile of Sanni Olanrewaju, CTO and AI Engineer.',
  author: {
    '@type': 'Person',
    name: 'Sanni Olanrewaju',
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
      <head>
        <meta name="geo.region" content="NG-LA" />
        <meta name="geo.placename" content="Lagos, Nigeria" />
        <meta name="theme-color" content="#09090d" />
      </head>
      <body>
        {/* Apply saved accent / font size / motion preference before first paint */}
        <Script id="preference-boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: preferenceBootScript }} />
        <Script
          id="schema-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          strategy="beforeInteractive"
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          strategy="beforeInteractive"
        />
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
        </ThemeProvider>
      </body>
    </html>
  );
}
