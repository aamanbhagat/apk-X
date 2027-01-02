import { getAllEntries, getCategories } from '@/lib/data/repository';
import { SITE_CONFIG } from '@/lib/seo/config';

export async function GET() {
  const [entries, categories] = await Promise.all([getAllEntries(), getCategories()]);

  const lines = [
    `# ${SITE_CONFIG.name}`,
    '',
    `> ${SITE_CONFIG.description}`,
    '',
    '## Key Sections',
    `- [Games Catalog](${SITE_CONFIG.url}/games): Verified Android games across 17 genres`,
    `- [Apps Catalog](${SITE_CONFIG.url}/apps): Productivity, media, security, and utility APKs`,
    `- [PC Apps & Software](${SITE_CONFIG.url}/pc-apps): Free Windows, macOS & Linux apps from official releases`,
    `- [Direct Open-Source APKs](${SITE_CONFIG.url}/mods): Verified open-source F-Droid Android APK downloads`,
    `- [Installation Guides](${SITE_CONFIG.url}/guides): APK, XAPK, OBB, and architecture tutorials`,
    `- [Android News](${SITE_CONFIG.url}/news): Platform updates and seasonal game roundups`,
    `- [FAQ](${SITE_CONFIG.url}/faq): Answers on updates, safety, checksums, and non-root installs`,
    '',
    '## Categories',
    ...categories.slice(0, 16).map(
      (cat) => `- [${cat.name}](${SITE_CONFIG.url}/${cat.kind === 'game' ? 'games' : cat.kind === 'pc' ? 'pc-apps' : 'apps'}/${cat.slug}): ${cat.description}`
    ),
    '',
    '## Featured Releases',
    ...entries.slice(0, 10).map(
      (e) =>
        `- [${e.title} v${e.latestVersion.version}](${SITE_CONFIG.url}/${e.kind}/${e.slug}): ${e.tagline}`
    ),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
