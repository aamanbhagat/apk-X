import type { MetadataRoute } from 'next';
import { CURATED_COLLECTIONS } from '@/data/collections';
import { getAllEntries, getCategoriesWithCounts, getDevelopers, getPosts } from '@/lib/data/repository';
import { SITE_CONFIG } from '@/lib/seo/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [entries, categories, developers, posts] = await Promise.all([
    getAllEntries(),
    getCategoriesWithCounts(),
    getDevelopers(),
    getPosts(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_CONFIG.url}`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_CONFIG.url}/games`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_CONFIG.url}/apps`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_CONFIG.url}/pc-apps`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${SITE_CONFIG.url}/mods`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/updates`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/collections`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/news`, lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE_CONFIG.url}/guides`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_CONFIG.url}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_CONFIG.url}/request-app`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_CONFIG.url}/feedback`, lastModified: now, changeFrequency: 'monthly', priority: 0.35 },
    { url: `${SITE_CONFIG.url}/dmca`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_CONFIG.url}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_CONFIG.url}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = CURATED_COLLECTIONS.map((col) => ({
    url: `${SITE_CONFIG.url}/collections/${col.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((cat) => cat.count > 0)
    .map((cat) => ({
      url: `${SITE_CONFIG.url}/${cat.kind === 'game' ? 'games' : cat.kind === 'pc' ? 'pc-apps' : 'apps'}/${cat.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    }));

  const appRoutes: MetadataRoute.Sitemap = entries.map((entry) => ({
    url: `${SITE_CONFIG.url}/${entry.kind}/${entry.slug}`,
    lastModified: new Date(entry.updatedAt),
    changeFrequency: 'weekly',
    priority: entry.isFeatured ? 0.95 : 0.9,
  }));

  const developerRoutes: MetadataRoute.Sitemap = developers.map((dev) => ({
    url: `${SITE_CONFIG.url}/developer/${dev.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/${post.kind === 'guide' ? 'guides' : 'news'}/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: post.kind === 'guide' ? 0.8 : 0.75,
  }));

  return [
    ...staticRoutes,
    ...collectionRoutes,
    ...categoryRoutes,
    ...appRoutes,
    ...developerRoutes,
    ...postRoutes,
  ];
}
