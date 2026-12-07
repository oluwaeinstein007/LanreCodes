import type { MetadataRoute } from 'next';
import { projects } from '@/lib/data/projects';
import { BASE_URL } from '@/lib/seo';

// Only real, crawlable URLs — search engines ignore #fragments, so sections aren't listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const shots = projects.flatMap((p) => {
    const cover = p.screenshot ?? p.image;
    const screens = p.gallery?.flatMap((g) => g.screens.map((s) => s.src)) ?? [];
    return [...new Set([...(cover ? [cover] : []), ...screens])].map((src) => `${BASE_URL}${src}`);
  });

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${BASE_URL}/profile/profile.jpg`, ...shots],
    },
    {
      url: `${BASE_URL}/resume`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];
}
