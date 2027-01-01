import { getAllEntries, getPosts } from '@/lib/data/repository';
import { SITE_CONFIG } from '@/lib/seo/config';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const [entries, posts] = await Promise.all([getAllEntries(), getPosts()]);

  const items = [
    ...entries.slice(0, 15).map((entry) => ({
      title: `${entry.title}${entry.modLabel ? ` (${entry.modLabel})` : ''} v${entry.latestVersion.version}`,
      link: `${SITE_CONFIG.url}/${entry.kind}/${entry.slug}`,
      description: entry.shortDescription,
      pubDate: new Date(entry.updatedAt).toUTCString(),
    })),
    ...posts.map((post) => ({
      title: post.title,
      link: `${SITE_CONFIG.url}/${post.kind === 'guide' ? 'guides' : 'news'}/${post.slug}`,
      description: post.excerpt,
      pubDate: new Date(post.updatedAt).toUTCString(),
    })),
  ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)}</title>
    <link>${escapeXml(SITE_CONFIG.url)}</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(SITE_CONFIG.url)}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items
      .map(
        (item) => `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
      )
      .join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
