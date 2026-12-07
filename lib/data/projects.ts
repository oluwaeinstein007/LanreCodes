export type ProjectCategory = 'ai' | 'product' | 'open-source' | 'api';

export type ProjectStatus = 'live' | 'building' | 'shipped' | 'open-source';

/** An image with an optional light-theme capture, swapped in when the site is in light mode. */
export type Shot = { src: string; light?: string };

export type Screen = Shot & { alt: string; caption: string };

/** A set of product screens shown in the case-study gallery. */
export type ScreenGroup = { title: string; kind: 'desktop' | 'mobile'; screens: Screen[] };

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  /** Short pitch used on cards. */
  description: string;
  /** Concrete things built / owned — shown on featured case studies. */
  highlights?: string[];
  /** My part in it. */
  role?: string;
  tags: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  /** Designed SVG cover (used when there is no screenshot). */
  image?: string;
  /** Real product screenshot, shown inside a browser frame. */
  screenshot?: string;
  /** Light-mode version of `screenshot`, swapped in when the site is in light theme. */
  screenshotLight?: string;
  /** Two phone screens floated either side of the browser frame on the cover. */
  devices?: [Shot, Shot];
  /** Product screens grouped by app, shown in the case-study modal. */
  gallery?: ScreenGroup[];
  /** Per-project brand colour used for glows, badges and the generated cover. */
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  npmUrl?: string;
  featured?: boolean;
  date: string;
};

/** Screens exported from each repo's docs/screenshots: `<slug>.webp` (dark) and `<slug>-light.webp`. */
const screen = (id: string, slug: string, caption: string, alt: string): Screen => ({
  src: `/projects/shots/${id}/${slug}.webp`,
  light: `/projects/shots/${id}/${slug}-light.webp`,
  caption,
  alt,
});

const anthyxPhones = [
  screen('anthyx', 'mobile-overview', 'Overview', 'Anthyx mobile overview with posts, reviews and engagement'),
  screen('anthyx', 'mobile-review', 'Review queue', 'Anthyx mobile review queue for approving posts'),
  screen('anthyx', 'mobile-calendar', 'Calendar', 'Anthyx mobile content calendar'),
  screen('anthyx', 'mobile-inbox', 'Inbox', 'Anthyx mobile unified inbox'),
];

const nvestpadiPhones = [
  screen('nvestpadi', 'mobile-dashboard', 'Markets', 'nVestPadi mobile market dashboard'),
  screen('nvestpadi', 'mobile-signals', 'Signals', 'nVestPadi mobile buy and sell signals'),
  screen('nvestpadi', 'mobile-stock-panel', 'Stock panel', 'nVestPadi mobile stock chart and signal'),
];

const anfaniPhones = [
  screen('anfani', 'mobile-matches', 'Matches', 'Anfani mobile funding matches ranked by eligibility'),
  // The dark capture of this screen was taken mid-load, so the light one is used in both themes.
  { src: '/projects/shots/anfani/mobile-verdict.webp', caption: 'Verdict', alt: 'Anfani mobile eligibility verdict with evidence' },
];

export const projects: Project[] = [
  {
    id: 'anthyx',
    title: 'Anthyx',
    subtitle: 'AI Branding & Marketing Workspace',
    description:
      'One workspace that replaces the fragmented marketing stack. A four-agent AI pipeline — Strategist, Copywriter, Reviewer, Publisher — keeps brand voice consistent while publishing natively across 23 platforms, alongside CRM, approvals, competitive intelligence, ads and analytics.',
    highlights: [
      'Multi-agent content pipeline on Gemini with Claude fallback, circuit breakers, and a human-in-the-loop approval chain.',
      'Full marketing surface: lead forms and CRM with attribution, client portals, asset library, paid ads, listening and an inbox with brand-voice auto-replies.',
      'Six deployables: user dashboard, API + BullMQ workers, super-admin, affiliate portal, landing site and a public status page.',
      'Founded, designed, built and operated solo — product, engineering and go-to-market.',
    ],
    role: 'Founder & CEO — solo full-stack',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Gemini', 'Claude', 'Qdrant', 'BullMQ', 'Multi-Agent'],
    category: 'ai',
    status: 'live',
    screenshot: '/projects/shots/anthyx/posts.webp',
    screenshotLight: '/projects/shots/anthyx/posts-light.webp',
    devices: [anthyxPhones[0], anthyxPhones[1]],
    gallery: [
      {
        title: 'Workspace',
        kind: 'desktop',
        screens: [
          screen('anthyx', 'overview', 'Overview', 'Anthyx overview: posts published, pending reviews, engagement and next scheduled post'),
          screen('anthyx', 'posts', 'Posts', 'Anthyx posts library with AI-generated on-brand creatives'),
          screen('anthyx', 'calendar', 'Content calendar', 'Anthyx monthly content calendar across brands and platforms'),
          screen('anthyx', 'review-queue', 'Review queue', 'Anthyx review queue with brand-fit scores before publishing'),
          screen('anthyx', 'inbox', 'Unified inbox', 'Anthyx inbox with brand-voice reply drafts across channels'),
          screen('anthyx', 'ai-visibility', 'AI visibility', 'Anthyx AI visibility tracking brand mentions in ChatGPT, Gemini, Claude and Perplexity'),
        ],
      },
      { title: 'Mobile', kind: 'mobile', screens: anthyxPhones },
    ],
    accent: '#f97316',
    liveUrl: 'https://useanthyx.com',
    featured: true,
    date: 'April 2026 – Present',
  },
  {
    id: 'etigo',
    title: 'E-TiGO',
    subtitle: 'Electric Ride-Hailing Platform',
    description:
      'An electric-vehicle ride-hailing platform for Nigeria — passenger and driver apps, an operator admin dashboard, and the realtime backend underneath. On a build contract, I led the engineering team and designed and built the entire backend and cloud infrastructure.',
    highlights: [
      'Led the engineering team across the Laravel backend, Flutter passenger + driver apps and the Next.js operator dashboard.',
      'Built the API end to end: ride matching and dispatch, upfront fares with surge and tier pricing, scheduled rides, ratings, disputes, lost items, SOS escalation and promo codes.',
      'Realtime layer on Laravel Reverb (WebSockets) for live driver location, ride status and nearby-map updates, plus Firebase push and WhatsApp notifications.',
      'Money layer: double-entry ledger, wallets, Paystack and Flutterwave with automatic failover, driver payouts, daily remittance and reconciliation jobs.',
      'EV-specific features — charging stations and stall reservations, trip carbon scores — plus fleet management with driver documents, KYC, shifts, repairs and maintenance.',
      'Owned infrastructure and delivery: provisioned servers, zero-downtime releases, staging CI/CD, Postgres, Redis and queue workers.',
    ],
    role: 'Engineering Lead (contract) — backend & infrastructure',
    tags: ['Laravel 13', 'PHP 8.5', 'PostgreSQL', 'Redis', 'Reverb', 'Flutter', 'Next.js', 'Paystack', 'CI/CD'],
    category: 'product',
    status: 'live',
    screenshot: '/projects/shots/etigo/admin-dark.webp',
    screenshotLight: '/projects/shots/etigo/admin-light.webp',
    devices: [{ src: '/projects/shots/etigo/rider-choose.webp' }, { src: '/projects/shots/etigo/driver-offline.webp' }],
    gallery: [
      {
        title: 'Operator dashboard',
        kind: 'desktop',
        screens: [
          { src: '/projects/shots/etigo/admin-dark.webp', alt: 'E-TiGO admin overview in dark mode with live Lagos operations map', caption: 'Overview — dark' },
          { src: '/projects/shots/etigo/admin-light.webp', alt: 'E-TiGO admin overview in light mode with KPIs and attention queue', caption: 'Overview — light' },
        ],
      },
      {
        title: 'Passenger app',
        kind: 'mobile',
        screens: [
          { src: '/projects/shots/etigo/rider-home.webp', alt: 'E-TiGO passenger home screen with destination search and CO2 saved', caption: 'Where to?' },
          { src: '/projects/shots/etigo/rider-who.webp', alt: 'E-TiGO booking for yourself or someone else', caption: 'Book for someone' },
          { src: '/projects/shots/etigo/rider-choose.webp', alt: 'E-TiGO ride tier selection with upfront fares', caption: 'Upfront fares' },
          { src: '/projects/shots/etigo/rider-finding.webp', alt: 'E-TiGO matching the passenger with the nearest electric driver', caption: 'Matching a driver' },
        ],
      },
      {
        title: 'Driver app',
        kind: 'mobile',
        screens: [
          { src: '/projects/shots/etigo/driver-offline.webp', alt: 'E-TiGO driver app offline with the GO button', caption: 'Go online' },
          { src: '/projects/shots/etigo/driver-online.webp', alt: 'E-TiGO driver app online with a high-demand surge hint', caption: 'Demand hints' },
          { src: '/projects/shots/etigo/driver-account.webp', alt: 'E-TiGO driver account with wallet, documents, compliance and EV charging tools', caption: 'Driver tools' },
        ],
      },
    ],
    accent: '#22c55e',
    liveUrl: 'https://www.etigorides.com',
    featured: true,
    date: 'September 2026 – December 2026',
  },
  {
    id: 'vektor',
    title: 'VEKTOR',
    subtitle: 'Real-Time Sensor Fusion & Decision Support',
    description:
      'A seven-repo polyrepo platform that ingests camera, GPS and AIS feeds, fuses them into one live geospatial picture, and uses RAG + an LLM to generate ranked courses of action — from cloud core down to a Jetson edge node that works offline.',
    highlights: [
      'TypeScript microservices over Kafka, Redis and PostGIS/TimescaleDB: ingest, geospatial, fusion (EKF + cross-sensor correlation), alerting, audit and reporting.',
      'Python kept in a two-service gRPC enclave (YOLOv8 training, vLLM) behind a Zod/protobuf contract repo, so the language boundary is an explicit reviewed PR.',
      'Terraform + ArgoCD + Vault + Istio mTLS infrastructure; k3s edge bootstrap, LUKS disk encryption and offline map packs for Jetson nodes.',
      'Operator dashboard on MapLibre GL and a field PWA with browser camera capture.',
    ],
    role: 'Architect & lead engineer',
    tags: ['TypeScript', 'Kafka', 'PostGIS', 'Qdrant', 'gRPC', 'Terraform', 'Kubernetes', 'YOLOv8', 'vLLM'],
    category: 'ai',
    status: 'building',
    image: '/projects/vektor.svg',
    accent: '#38bdf8',
    githubUrl: 'https://github.com/oluwaeinstein007/vektor-backend',
    featured: true,
    date: 'May 2026 – Present',
  },
  {
    id: 'nvestpadi',
    title: 'nVestPadi',
    subtitle: 'AI Research Desk for NGX, US Stocks & Crypto',
    description:
      'Open-source research desk for Nigerian (NGX) stocks, US stocks and crypto: plain-English technical reports, buy/sell signals with a public track record, portfolio and dividends, alerts and daily digests on Telegram, Discord and email, and an AI analyst that cites its sources.',
    highlights: [
      'Full NGX daily board plus NYSE/Nasdaq and the top 100 coins, with up to two years of history and no data subscription.',
      'Signals scored after costs, with hindsight analytics showing how each rule actually played out.',
      'RAG answers over Qdrant that cite numbered sources and are barred from inventing figures.',
      'One codebase, two modes: hosted cloud (Free / Pro on Paystack) or self-hosted with everything unlocked.',
    ],
    role: 'Creator & maintainer',
    tags: ['TypeScript', 'Node.js', 'SQLite', 'Qdrant', 'RAG', 'Paystack', 'Telegram', 'Discord'],
    category: 'ai',
    status: 'open-source',
    screenshot: '/projects/shots/nvestpadi/stock-panel.webp',
    screenshotLight: '/projects/shots/nvestpadi/stock-panel-light.webp',
    devices: [nvestpadiPhones[0], nvestpadiPhones[2]],
    gallery: [
      {
        title: 'Web app',
        kind: 'desktop',
        screens: [
          screen('nvestpadi', 'dashboard', 'US markets', 'nVestPadi dashboard with market breadth, movers, signals and portfolio'),
          screen('nvestpadi', 'stock-panel', 'Stock panel', 'nVestPadi stock panel with candlestick chart, best trade and signal'),
          screen('nvestpadi', 'hindsight', 'Hindsight', 'nVestPadi hindsight analytics showing how each signal played out'),
          screen('nvestpadi', 'ngx-dashboard', 'Nigerian Exchange', 'nVestPadi Nigerian Exchange dashboard'),
          screen('nvestpadi', 'landing', 'Landing', 'nVestPadi landing page: AI research desk for Nigerian stocks, US stocks and crypto'),
          screen('nvestpadi', 'sign-up', 'Sign up', 'nVestPadi sign-up screen'),
        ],
      },
      { title: 'Mobile', kind: 'mobile', screens: nvestpadiPhones },
    ],
    accent: '#10b981',
    liveUrl: 'https://nvestpadi.rumptycloud.app/app',
    githubUrl: 'https://github.com/oluwaeinstein007/nVestPadi',
    featured: true,
    date: 'December 2025 – Present',
  },
  {
    id: 'anfani',
    title: 'àǹfààní',
    subtitle: 'Funding Copilot for African Founders & NGOs',
    description:
      'Finds open grants, prizes and accelerators, gives honest eligibility verdicts with the funder’s own wording, makes missing a deadline close to impossible, and drafts and scores applications against the funder’s published rubric.',
    tags: ['Next.js', 'Hono', 'Prisma', 'PostgreSQL', 'BullMQ', 'LLM', 'Paystack'],
    category: 'ai',
    status: 'building',
    screenshot: '/projects/shots/anfani/landing.webp',
    screenshotLight: '/projects/shots/anfani/landing-light.webp',
    devices: [anfaniPhones[0], anfaniPhones[1]],
    gallery: [
      {
        title: 'Web app',
        kind: 'desktop',
        screens: [
          screen('anfani', 'landing', 'Landing', 'Anfani landing page: find the funding you qualify for before the deadline passes'),
          screen('anfani', 'matches', 'Matches', 'Anfani funding matches ranked by eligibility and fit'),
          screen('anfani', 'verdict', 'Eligibility verdict', 'Anfani eligibility verdict quoting the funder’s own requirements'),
          screen('anfani', 'documents', 'Documents to profile', 'Anfani document upload that fills the organisation profile'),
          screen('anfani', 'application-draft', 'Application draft', 'Anfani grounded application draft with attachments, budget and rubric'),
          screen('anfani', 'award-reporting', 'Award reporting', 'Anfani award reporting schedule and progress reports'),
        ],
      },
      { title: 'Mobile', kind: 'mobile', screens: anfaniPhones },
    ],
    accent: '#a78bfa',
    date: 'November 2026 – Present',
  },
  {
    id: 'rolecall',
    title: 'RoleCall',
    subtitle: 'Your AI Career Copilot',
    description:
      'Self-hosted, human-in-the-loop job-search copilot: crawls the boards you pick, scores every posting against your real experience, tailors a resume and cover letter per role, applies only where it’s safe, and coaches you through interviews and offers.',
    tags: ['TypeScript', 'Hono', 'BullMQ', 'Playwright', 'Browser Extension', 'Multi-LLM'],
    category: 'ai',
    status: 'live',
    screenshot: '/projects/shots/rolecall/overview.webp',
    gallery: [
      {
        title: 'Web app',
        kind: 'desktop',
        screens: [
          { src: '/projects/shots/rolecall/overview.webp', caption: 'Overview', alt: 'RoleCall overview with pipeline counts, next tasks and recent activity' },
          { src: '/projects/shots/rolecall/application.webp', caption: 'Follow-up drafts', alt: 'RoleCall drafting a thank-you message after an interview' },
          { src: '/projects/shots/rolecall/offers.webp', caption: 'Offer comparison', alt: 'RoleCall comparing offers side by side' },
          { src: '/projects/shots/rolecall/contacts-dark.webp', caption: 'Contacts', alt: 'RoleCall contacts for recruiters and referrers in dark mode' },
        ],
      },
      {
        title: 'Mobile',
        kind: 'mobile',
        screens: [{ src: '/projects/shots/rolecall/mobile-overview.webp', caption: 'Overview', alt: 'RoleCall mobile overview' }],
      },
    ],
    accent: '#f43f5e',
    liveUrl: 'https://rolecall.rumptycloud.app/',
    date: 'August 2026 – Present',
  },
  {
    id: 'permitoai',
    title: 'PermitoAI',
    subtitle: 'AI Safety & Compliance Agent',
    description:
      'AI-powered Electronic Permit-to-Work system for Nigerian oil and gas operations: multi-agent risk assessment, compliance checking, SIMOP management, predictive scheduling, hazard suggestion and intelligent routing for safety-critical workflows.',
    tags: ['TypeScript', 'LLM', 'Multi-Agent', 'RAG Pipeline', 'Qdrant'],
    category: 'ai',
    status: 'shipped',
    image: '/projects/permitoai.svg',
    accent: '#f59e0b',
    date: 'February 2026',
  },
  {
    id: 'pharmassist',
    title: 'PharmAssist',
    subtitle: 'AI Pharmacy Agent for MedPlus',
    description:
      'Pharmaceutical search agent built for MedPlus. Embeddings and vector search power intelligent drug-information retrieval and query resolution for users and pharmacy staff.',
    tags: ['LLM', 'Embeddings', 'Docker', 'TypeScript', 'RAG Pipeline', 'Qdrant'],
    category: 'ai',
    status: 'shipped',
    image: '/projects/pharmassist.svg',
    accent: '#14b8a6',
    githubUrl: 'https://github.com/oluwaeinstein007/PharmAssist',
    date: 'December 2025',
  },
  {
    id: 'megamind',
    title: 'MegaMind',
    subtitle: 'MCP Ingestion & Semantic Search Server',
    description:
      'A TypeScript MCP server that crawls web pages, parses PDF/DOCX/XLSX and RSS feeds, chunks text intelligently, embeds it with OpenAI or Gemini, and serves hybrid retrieval from SQLite + Qdrant to AI applications.',
    tags: ['TypeScript', 'MCP', 'Qdrant', 'SQLite', 'Embeddings'],
    category: 'open-source',
    status: 'open-source',
    accent: '#6366f1',
    githubUrl: 'https://github.com/oluwaeinstein007/MegaMind',
    date: 'July 2026',
  },
  {
    id: 'socialmcp',
    title: 'social-mcp',
    subtitle: 'MCP Server on npm',
    description:
      'Published on npm (v2.14): lets AI agents post, reply and manage interactions across Telegram, X, Discord, WhatsApp, Instagram, LinkedIn, Reddit, Threads, TikTok, email and more.',
    tags: ['TypeScript', 'MCP', 'npm', 'Telegram', 'X API', 'Discord'],
    category: 'open-source',
    status: 'open-source',
    image: '/projects/socialmcp.svg',
    accent: '#0ea5e9',
    githubUrl: 'https://github.com/oluwaeinstein007/social-mcp',
    npmUrl: 'https://www.npmjs.com/package/social-mcp',
    date: 'June 2025 – Present',
  },
  {
    id: 'maiisha',
    title: 'MAI_ISHA',
    subtitle: 'Fashion & Beauty E-Commerce',
    description:
      'E-commerce platform with a Laravel 13 API (auth, catalogue, cart, checkout, orders, admin) and a Next.js storefront and admin dashboard, shipped as a Dockerised stack.',
    tags: ['Laravel 13', 'Next.js', 'Docker', 'MySQL'],
    category: 'product',
    status: 'shipped',
    accent: '#ec4899',
    githubUrl: 'https://github.com/oluwaeinstein007/maiisha',
    date: 'October 2026',
  },
  {
    id: 'adninja',
    title: 'AdNinja',
    subtitle: 'Multi-Platform Ads API',
    description:
      'An advert API for distributing paid ads — in any currency — across multiple platforms and countries.',
    tags: ['Laravel', 'REST API', 'Multi-Currency'],
    category: 'api',
    status: 'open-source',
    accent: '#ef4444',
    githubUrl: 'https://github.com/oluwaeinstein007/AdNinja',
    date: '2026',
  },
  {
    id: 'travelmind',
    title: 'TravelMind',
    subtitle: 'AI Travel Agent',
    description:
      'Conversational AI travel agent for end-to-end itinerary planning and recommendations, powered by LLM reasoning and real-time information retrieval.',
    tags: ['LLM', 'AI Agents', 'Next.js'],
    category: 'ai',
    status: 'open-source',
    image: '/projects/travelmind.svg',
    accent: '#3b82f6',
    githubUrl: 'https://github.com/oluwaeinstein007/TravelMind',
    date: 'November 2024',
  },
  {
    id: 'siteprox',
    title: 'SiteProx GIS API',
    subtitle: 'Optimal-Site Distance Engine',
    description:
      'GIS API computing optimal origin-to-destination distances across n×m location matrices with Google Distance Matrix — for industrial site selection and logistics.',
    tags: ['Laravel', 'PHPUnit', 'Guzzle', 'Google Distance Matrix'],
    category: 'api',
    status: 'open-source',
    image: '/projects/siteprox.svg',
    accent: '#8b5cf6',
    githubUrl: 'https://github.com/oluwaeinstein007/SiteProx-GIS-API',
    date: 'May 2024',
  },
  {
    id: 'keypal',
    title: 'KeyPal Vault',
    subtitle: 'Open-Source Secrets Manager',
    description:
      'Collaborative secrets API for team sharing of website passwords, environment variables and file secrets, with role-based Super Admin and Admin controls.',
    tags: ['Laravel', 'MySQL', 'PHPUnit'],
    category: 'open-source',
    status: 'open-source',
    image: '/projects/keypal.svg',
    accent: '#eab308',
    githubUrl: 'https://github.com/oluwaeinstein007/KeyPalVault',
    date: 'June 2023',
  },
];
