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
  const categories = await getCategories('pc');
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const [cat, res] = await Promise.all([
    getCategoryBySlug(slug, 'pc'),
    getApps({ kind: 'pc', categorySlug: slug, limit: 1 }),
  ]);
  if (!cat) return {};
  return buildPageMetadata({
    title: cat.seoTitle,
    description: cat.description,
    path: `/pc-apps/${cat.slug}`,
    noIndex: res.total === 0,
  });
}

export default async function PcCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ sort?: string; page?: string }>;
}) {
  const [{ category: slug }, sp] = await Promise.all([params, searchParams]);
  const cat = await getCategoryBySlug(slug, 'pc');
  if (!cat) notFound();

  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'popular';

  const [categories, result] = await Promise.all([
    getCategoriesWithCounts('pc'),
    getApps({
      kind: 'pc',
      categorySlug: slug,
      sort,
      page,
      limit: 24,
    }),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'PC Apps', path: '/pc-apps' },
    { name: cat.name, path: `/pc-apps/${cat.slug}` },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd(`${cat.name} PC Software`, result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <h1>{cat.name} for PC</h1>
        <p>{cat.description}</p>
      </header>

      <CategoryRail categories={categories} basePath="/pc-apps" allLabel="All PC Apps" />

      <Suspense fallback={null}>
        <CatalogFilterBar total={result.total} />
      </Suspense>

      {result.items.length > 0 ? (
        <AppGrid apps={result.items} prioritizeFirst={5} />
      ) : (
        <div
          style={{
            padding: '48px 20px',
            textAlign: 'center',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            color: 'var(--text-secondary)',
          }}
        >
          No PC apps in this category yet.
        </div>
      )}

      <Pagination
        basePath={`/pc-apps/${cat.slug}`}
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ sort: sp.sort }}
      />
    </div>
  );
}
