import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppGrid } from '@/components/catalog/AppGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getApps, getDeveloperBySlug, getDevelopers } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';

export async function generateStaticParams() {
  const devs = await getDevelopers();
  return devs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dev = await getDeveloperBySlug(slug);
  if (!dev) return {};
  return buildPageMetadata({
    title: `${dev.name} Android Games & Apps APK`,
    description: dev.bio,
    path: `/developer/${dev.slug}`,
  });
}

export default async function DeveloperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [dev, result] = await Promise.all([
    getDeveloperBySlug(slug),
    getApps({ developerSlug: slug, limit: 24 }),
  ]);
  if (!dev) notFound();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Developers', path: '/games' },
    { name: dev.name, path: `/developer/${dev.slug}` },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd(`${dev.name} Releases`, result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(20px, 3vw, 30px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div className="catalog-meta-row">
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800 }}>{dev.name}</h1>
          <span className="badge badge-neutral">{dev.country}</span>
          <span className="badge badge-accent mono">{result.total} releases</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '66ch', fontSize: '0.98rem' }}>
          {dev.bio}
        </p>
      </header>

      <AppGrid apps={result.items} prioritizeFirst={5} />
    </div>
  );
}
