import type { Metadata } from 'next';
import { ArticleCard } from '@/components/editorial/ArticleCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getPosts } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Android Installation Guides & Tips',
  description:
    'Step-by-step tutorials for installing APK, XAPK, APKS, and OBB files, verifying SHA-256 hashes, and choosing arm64-v8a builds.',
  path: '/guides',
});

export default async function GuidesPage() {
  const posts = await getPosts('guide');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="catalog-header">
        <h1>Guides &amp; Tutorials</h1>
        <p>Clear, tested instructions for safely installing and updating Android packages.</p>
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
