import { projects } from '@/lib/data/projects';
import { timeline } from '@/lib/data/timeline';
import { SOCIAL } from '@/lib/data/social';

export const BASE_URL = 'https://lanre-codes.vercel.app';
export const PERSON_ID = `${BASE_URL}/#person`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Sanni Olanrewaju',
  givenName: 'Olanrewaju',
  familyName: 'Sanni',
  alternateName: ['Lanre Sanni', 'Lanre Codes', 'Lanre'],
  url: BASE_URL,
  image: `${BASE_URL}/profile/profile.jpg`,
  email: `mailto:${SOCIAL.email.handle}`,
  jobTitle: ['Engineering Lead', 'Chief Technology Officer', 'AI Engineer'],
  description:
    'Engineering Lead, CTO and AI Engineer with 6+ years building scalable products across fintech, mobility, travel and AI. Founder of Anthyx.',
  knowsAbout: [
    'Artificial Intelligence', 'Large Language Models', 'AI Agents', 'Multi-Agent Systems', 'Retrieval-Augmented Generation',
    'Model Context Protocol', 'Software Architecture', 'Cloud Infrastructure', 'Fintech', 'Ride-Hailing Platforms',
    'Laravel', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Engineering Leadership',
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Obafemi Awolowo University', sameAs: 'https://oauife.edu.ng' },
  hasOccupation: { '@type': 'Occupation', name: 'Software Engineering Lead', occupationLocation: { '@type': 'City', name: 'Lagos' } },
  sameAs: [SOCIAL.github.href, SOCIAL.linkedin.href, SOCIAL.x.href],
  worksFor: timeline
    .filter((t) => t.current)
    .map((t) => ({ '@type': 'Organization', name: t.company, ...(t.company === 'Anthyx' ? { url: 'https://useanthyx.com' } : {}) })),
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  nationality: { '@type': 'Country', name: 'Nigeria' },
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: BASE_URL,
  name: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
  description: 'Portfolio, case studies and resume of Sanni Olanrewaju (Lanre).',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

/** Full graph for the home page: who, the site, the profile page and every project. */
export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'ProfilePage',
        '@id': `${BASE_URL}/#profile`,
        url: BASE_URL,
        name: 'Lanre Sanni — Engineering Lead, CTO & AI Engineer',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        dateModified: new Date().toISOString().slice(0, 10),
      },
      {
        '@type': 'ItemList',
        '@id': `${BASE_URL}/#projects`,
        name: 'Projects by Sanni Olanrewaju',
        numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': p.category === 'open-source' || p.githubUrl ? 'SoftwareSourceCode' : 'SoftwareApplication',
            name: p.title,
            description: `${p.subtitle}. ${p.description}`,
            ...(p.liveUrl ? { url: p.liveUrl } : {}),
            ...(p.githubUrl ? { codeRepository: p.githubUrl } : {}),
            ...(p.screenshot || p.image ? { image: `${BASE_URL}${p.screenshot ?? p.image}` } : {}),
            keywords: p.tags.join(', '),
            creator: { '@id': PERSON_ID },
            ...(p.githubUrl ? {} : { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' }),
          },
        })),
      },
    ],
  };
}

export function resumeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'ProfilePage',
        '@id': `${BASE_URL}/resume#page`,
        url: `${BASE_URL}/resume`,
        name: 'Resume — Sanni Olanrewaju',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Resume', item: `${BASE_URL}/resume` },
        ],
      },
    ],
  };
}

/** Serialises JSON-LD safely for an inline <script> (no `</script>` breakouts). */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
