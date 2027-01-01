import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { AppGrid } from '@/components/catalog/AppGrid';
import { CatalogFilterBar } from '@/components/catalog/CatalogFilterBar';
import { CategoryRail } from '@/components/catalog/CategoryRail';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Pagination } from '@/components/ui/Pagination';
import { getApps, getCategories, getCategoriesWithCounts, getCategoryBySlug } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';

export async function generateStaticParams() {
  const categories = await getCategories('game');
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const [cat, res] = await Promise.all([
    getCategoryBySlug(slug, 'game'),
    getApps({ kind: 'game', categorySlug: slug, limit: 1 }),
  ]);
  if (!cat) return {};
  return buildPageMetadata({
    title: cat.seoTitle,
    description: cat.description,
    path: `/games/${cat.slug}`,
    noIndex: res.total === 0,
  });
}

export default async function GameCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ mod?: string; offline?: string; sort?: string; page?: string }>;
}) {
  const [{ category: slug }, sp] = await Promise.all([params, searchParams]);
  const cat = await getCategoryBySlug(slug, 'game');
  if (!cat) notFound();

  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'updated';

  const [categories, result] = await Promise.all([
    getCategoriesWithCounts('game'),
    getApps({
      kind: 'game',
      categorySlug: slug,
      isMod: sp.mod === '1' ? true : undefined,
      isOffline: sp.offline === '1' ? true : undefined,
      sort,
      page,
      limit: 15,
    }),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Games', path: '/games' },
    { name: cat.name, path: `/games/${cat.slug}` },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd(`${cat.name} Games`, result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <h1>{cat.name} Games</h1>
          <span className="badge badge-accent mono">{cat.baseCatalogCount} titles</span>
        </div>
        <p>{cat.description}</p>
      </header>

      <CategoryRail
        categories={categories}
        basePath="/games"
        allLabel="All Games"
        activeSlug={cat.slug}
      />

      <Suspense fallback={null}>
        <CatalogFilterBar total={result.total} />
      </Suspense>

      {result.items.length > 0 ? (
        <AppGrid apps={result.items} prioritizeFirst={5} />
      ) : (
        <div
          style={{
            padding: '44px 20px',
            textAlign: 'center',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            color: 'var(--text-secondary)',
          }}
        >
          More {cat.name} titles are being added to this showcase soon. Explore other genres using
          the rail above!
        </div>
      )}

      <Pagination
        basePath={`/games/${cat.slug}`}
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ mod: sp.mod, offline: sp.offline, sort: sp.sort }}
      />
    </div>
  );
}
