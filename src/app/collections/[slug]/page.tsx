import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppGrid } from '@/components/catalog/AppGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CURATED_COLLECTIONS } from '@/data/collections';
import { getAllEntries } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';

export async function generateStaticParams() {
  return CURATED_COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = CURATED_COLLECTIONS.find((c) => c.slug === slug);
  if (!col) return {};
  return buildPageMetadata({
    title: col.seoTitle,
    description: col.description,
    path: `/collections/${col.slug}`,
  });
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = CURATED_COLLECTIONS.find((c) => c.slug === slug);
  if (!col) notFound();

  const all = await getAllEntries();
  const apps = all
    .filter(col.filter)
    .sort((a, b) => b.rating.value - a.rating.value || b.downloadsCount - a.downloadsCount);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/collections' },
    { name: col.title, path: `/collections/${col.slug}` },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd(col.title, apps)} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="catalog-header">
        <div className="catalog-meta-row">
          <h1>{col.title}</h1>
          <span className="badge badge-accent">{col.badge}</span>
          <span className="badge badge-neutral mono">{apps.length} items</span>
        </div>
        <p>{col.description}</p>
      </header>
      <AppGrid apps={apps} prioritizeFirst={5} />
    </div>
  );
}
