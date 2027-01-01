import type { Metadata } from 'next';
import { ArticleCard } from '@/components/editorial/ArticleCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getPosts } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Android News & Roundups',
  description: 'Latest Android platform updates, gaming roundups, and mobile software news.',
  path: '/news',
});

export default async function NewsPage() {
  const posts = await getPosts('news');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="catalog-header">
        <h1>Android News &amp; Roundups</h1>
        <p>Updates on Android releases, security enhancements, and curated game picks.</p>
      </header>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 18,
        }}
      >
        {posts.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
