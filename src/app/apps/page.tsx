import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AppGrid } from '@/components/catalog/AppGrid';
import { CatalogFilterBar } from '@/components/catalog/CatalogFilterBar';
import { CategoryRail } from '@/components/catalog/CategoryRail';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Pagination } from '@/components/ui/Pagination';
import { getApps, getCategoriesWithCounts } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Android Apps & Programs APK — Free Downloads',
  description:
    'Download essential Android apps across 16 categories: Tools, Video Editors, Photography, File Managers, Personalization, Weather, and Productivity.',
  path: '/apps',
});

export default async function AppsPage({
  searchParams,
}: {
  searchParams: Promise<{ mod?: string; offline?: string; sort?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'updated';

  const [categories, result] = await Promise.all([
    getCategoriesWithCounts('app'),
    getApps({
      kind: 'app',
      isMod: sp.mod === '1' ? true : undefined,
      isOffline: sp.offline === '1' ? true : undefined,
      sort,
      page,
      limit: 15,
    }),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Apps', path: '/apps' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('Android Apps Catalog', result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <h1>Android Apps &amp; Utilities</h1>
        <p>
          Explore clean, verified Android programs across 16 categories — from 4K video editors to
          lightweight VPNs and XAPK file managers.
        </p>
      </header>

      <CategoryRail categories={categories} basePath="/apps" allLabel="All Apps" />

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
          No apps match the active filters.
        </div>
      )}

      <Pagination
        basePath="/apps"
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ mod: sp.mod, offline: sp.offline, sort: sp.sort }}
      />
    </div>
  );
}
