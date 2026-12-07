/**
 * Single source of truth for the resume. Rendered at /resume and printed to
 * public/cv/Sanni_Olanrewaju_Resume.pdf by scripts/generate-resume-pdf.mjs.
 */

export type ResumeRole = {
  company: string;
  role: string;
  location: string;
  period: string;
  context?: string;
  url?: string;
  bullets: string[];
  stack: string;
};

export type ResumeProject = { name: string; tagline: string; description: string; url?: string };

export const resume = {
  name: 'Sanni Olanrewaju',
  preferredName: 'Lanre',
  title: 'Engineering Lead · CTO · AI Engineer',
  location: 'Lagos, Nigeria',
  contact: [
    { label: 'slanre26@gmail.com', href: 'mailto:slanre26@gmail.com' },
    { label: 'lanre-codes.vercel.app', href: 'https://lanre-codes.vercel.app' },
    { label: 'github.com/oluwaeinstein007', href: 'https://github.com/oluwaeinstein007' },
    { label: 'linkedin.com/in/lanre-codes', href: 'https://www.linkedin.com/in/lanre-codes' },
  ],

  summary:
    'Engineering leader and AI engineer with 7+ years designing, building and scaling production systems across fintech, mobility, travel and AI. Founder of Anthyx, an AI marketing workspace, and CTO at Travel Avatar; most recently led engineering on contract at E-TiGO, an electric ride-hailing platform, designing and building its entire backend and infrastructure. Strongest where architecture meets delivery: payments and ledgers, realtime systems, cloud infrastructure, and shipping LLM agents, RAG pipelines and MCP servers to production — while hiring, mentoring and setting the standards that let teams ship reliably.',

  highlights: [
    'Built a four-agent AI pipeline publishing natively to 23 platforms, as a solo founder.',
    'Scaled a fintech platform from 2K to 40K+ users with Redis caching and EC2 auto-scaling.',
    'Designed and built an EV ride-hailing backend end to end: dispatch, pricing, ledger, payouts, KYC.',
    'Published MCP servers on npm connecting AI agents to DeFi protocols and 14+ social platforms.',
  ],

  skills: [
    { group: 'Languages & Frameworks', items: 'PHP (Laravel, Lumen), TypeScript (Node.js, Express, NestJS, Next.js), Flutter/Dart (familiar)' },
    { group: 'AI & LLM Engineering', items: 'Gemini, Claude, OpenAI; multi-agent pipelines, RAG, embeddings, Qdrant / vector databases, MCP (Model Context Protocol)' },
    { group: 'Cloud & DevOps', items: 'AWS (EC2, RDS, S3, Elastic Beanstalk), GCP, DigitalOcean, Docker, CI/CD, Terraform, Kubernetes, Sentry' },
    { group: 'Data & Messaging', items: 'PostgreSQL, MySQL, Redis, BullMQ, Kafka, PostGIS, WebSockets (Laravel Reverb)' },
    { group: 'Architecture', items: 'Event-driven & microservice systems, payments & double-entry ledgers, realtime systems, REST API design, multi-tenancy' },
    { group: 'Leadership', items: 'Technical strategy & roadmapping, Agile delivery, cross-functional alignment, mentorship, technical recruitment' },
  ],

  experience: [
    {
      company: 'Anthyx',
      role: 'Founder & CEO',
      location: 'Lagos, NG',
      period: 'Apr 2026 – Present',
      context: 'AI branding & marketing workspace',
      url: 'https://useanthyx.com',
      bullets: [
        'Built a four-agent AI pipeline (Strategist → Copywriter → Reviewer → Publisher) on Gemini with Claude fallback, circuit breakers and human-in-the-loop approvals, publishing natively across 23 platforms.',
        'Designed, built and operate six deployables solo — dashboard, API + workers, admin, affiliate portal, landing site and status page — covering CRM, approvals, ads, competitive intelligence and analytics.',
      ],
      stack: 'Next.js, Express, PostgreSQL, Gemini, Claude, Qdrant, BullMQ',
    },
    {
      company: 'E-TiGO',
      role: 'Engineering Lead (Contract)',
      location: 'Lagos, NG',
      period: 'Sep 2026 – Dec 2026',
      context: 'Electric-vehicle ride-hailing platform',
      url: 'https://www.etigorides.com',
      bullets: [
        'Led the engineering team across the Laravel backend, Flutter passenger and driver apps, and the Next.js operator dashboard, taking the platform from build to launch.',
        'Designed and built the entire backend and infrastructure: realtime dispatch and ride lifecycle, upfront fares with surge and tier pricing, wallets on a double-entry ledger, driver payouts and reconciliation, KYC, SOS safety, EV charging reservations and fleet management.',
        'Built the realtime layer on Laravel Reverb (WebSockets) for live driver location and ride status, and integrated Paystack and Flutterwave with automatic failover.',
        'Owned delivery end to end: server provisioning, zero-downtime releases, staging CI/CD, code-review standards and client-facing technical documentation.',
      ],
      stack: 'Laravel 13, PHP 8.5, PostgreSQL, Redis, Reverb, Flutter, Next.js, Paystack, CI/CD',
    },
    {
      company: 'Travel Avatar',
      role: 'Chief Technology Officer',
      location: 'California, US (Remote)',
      period: 'Sep 2023 – Present',
      context: 'Travel & leisure',
      bullets: [
        'Introduced industry-standard engineering practices that improved development velocity and code quality.',
        'Own the technical roadmap, aligning development cycles and cross-functional teams with business goals.',
      ],
      stack: 'Laravel, PHPUnit, PostgreSQL / MySQL, Sentry, AWS',
    },
    {
      company: 'Collo Africa',
      role: 'Engineering Lead',
      location: 'Lagos, NG',
      period: 'Apr 2025 – Aug 2026',
      context: 'FinTech',
      bullets: [
        'Architected cloud infrastructure that scaled the platform from 2K to 40K+ users (20×) with Redis caching and EC2 auto-scaling.',
        'Led the 2025 Private MGR stabilisation and authored the 2026 Engineering Strategic Plan; oversaw rollout of the Public MGR, Savings Plan and Loan modules.',
        'Spearheaded technical recruitment and mentorship programmes to grow the engineering team.',
      ],
      stack: 'Laravel, Next.js, Flutter, AWS (Elastic Beanstalk, RDS, EC2), MySQL, Redis, Sentry',
    },
    {
      company: 'IQAICom',
      role: 'AI Engineer (Backend)',
      location: 'US (Remote)',
      period: 'Jan 2025 – Jul 2025',
      context: 'Web3 AI',
      bullets: [
        'Deployed AI agents with Docker and CI/CD; migrated hosting from DigitalOcean to GCP and the LLM from OpenAI to Gemini.',
        'Published MCP packages to npm (MCP-Fraxlend, MCP-Odos, MCP-ABI, MCP-Near); built agents on the IQAI ADK.',
        'Wrote documentation for the IQAI ADK, its MCP servers and parts of the Brain docs.',
      ],
      stack: 'TypeScript, NestJS, FastMCP, Docker, GCP, vector DB, CI/CD',
    },
    {
      company: 'Maldorini',
      role: 'Backend Engineer',
      location: 'Lagos, NG',
      period: 'Jul 2024 – Oct 2024',
      context: 'Crypto social',
      bullets: [
        'Built the Community Server (posts, ad views, MDX token earning) with a personalised timeline-ranking algorithm.',
      ],
      stack: 'Laravel, PostgreSQL, Redis, React Native, AWS',
    },
    {
      company: 'Centiiv Technologies',
      role: 'Engineering Team Lead',
      location: 'Lagos, NG',
      period: 'Jun 2023 – Nov 2023',
      context: 'FinTech',
      bullets: [
        'Streamlined the roadmap, enforced standards, led a codebase refactor and coordinated feature delivery.',
        'Integrated crypto on/off-ramp APIs and expanded fiat options, reducing reliance on third-party exchange rates.',
      ],
      stack: 'Node.js, Express, Prisma, PostgreSQL, Redis, BullMQ',
    },
    {
      company: 'Tramango Limited',
      role: 'Backend Engineer',
      location: 'Lagos, NG',
      period: 'Mar 2022 – Jun 2023',
      context: 'Travel & leisure',
      bullets: [
        'Built five major travel products and integrated third-party APIs including Amadeus and Alliance.',
        'Built a five-currency wallet with vendor cashout and admin-set rates, scheduled jobs and barcode event check-in.',
      ],
      stack: 'Laravel, MySQL, PostgreSQL',
    },
    {
      company: 'Balaga Int. Limited',
      role: 'Software Developer',
      location: 'Lagos, NG',
      period: 'Dec 2021 – Aug 2023',
      context: 'Dating, social & e-commerce',
      bullets: [
        'Led the software team across Android and iOS dating, chat and shopping apps, including secure matching.',
      ],
      stack: 'React Native, Laravel',
    },
  ] satisfies ResumeRole[],

  projects: [
    {
      name: 'nVestPadi',
      tagline: 'Open-source AI research desk',
      description: 'NGX, US-stock and crypto signals with a public track record and source-citing RAG answers.',
      url: 'https://nvestpadi.rumptycloud.app',
    },
    {
      name: 'VEKTOR',
      tagline: 'Sensor-fusion & decision support',
      description: 'TypeScript microservices on Kafka/PostGIS, Python gRPC enclave (YOLOv8, vLLM), Terraform.',
    },
    {
      name: 'RoleCall',
      tagline: 'Self-hosted AI career copilot',
      description: 'role matching, tailored resumes and human-in-the-loop applications.',
      url: 'https://rolecall.rumptycloud.app',
    },
    {
      name: 'àǹfààní',
      tagline: 'Funding copilot for African founders',
      description: 'eligibility verdicts, deadline tracking, grounded drafts and rubric scoring.',
    },
    {
      name: 'PermitoAI',
      tagline: 'AI Permit-to-Work for oil & gas',
      description: 'multi-agent risk assessment, compliance checks and SIMOP management.',
    },
    {
      name: 'PharmAssist',
      tagline: 'AI pharmacy agent for MedPlus',
      description: 'drug-information retrieval with embeddings and vector search.',
    },
    {
      name: 'social-mcp & MegaMind',
      tagline: 'MCP servers',
      description: 'social posting to 14+ platforms (npm) and document ingestion with semantic search.',
      url: 'https://www.npmjs.com/package/social-mcp',
    },
  ] satisfies ResumeProject[],

  education: {
    school: 'Obafemi Awolowo University, Ile-Ife, Nigeria',
    degree: 'BSc Engineering Physics, Second Class Honours',
    period: '2016 – 2021',
    notes: 'Thesis: “Spin-Orbital Interactions and Superposition Theory”. Computer Coordinator, Physics & Engineering Physics Students’ Association (2017/18).',
  },

  speaking: [
    'The Navon Klub, 2026 — “Problem Selection: Pain vs Vibes”',
    'PennyWise by Pennyvest, 2026 — “Is Hard Work Enough to Become Wealthy Today?”',
    'The OpenUp Series, 2025 — “Humans Behind the Tech: Building with AI, AR/VR and IoT”',
    'Cabalversity by FoundersCabal, 2023 — “Securing Your Startup Software Infrastructure”',
  ],

  recognition: [
    'Google Africa Developer Scholarship, 2020 & 2021',
    'Facebook Developer Circles × Andela #BuildForSDG, Cohort 1, 2020',
  ],
};
