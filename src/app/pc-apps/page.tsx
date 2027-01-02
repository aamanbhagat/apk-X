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
  title: 'PC Software — Free Official Windows & Desktop Apps',
  description:
    'Download essential free and open-source PC software including VS Code, VLC, OBS Studio, Blender, 7-Zip, Notepad++, Firefox, and Git from official sources.',
  path: '/pc-apps',
});

interface PcAppsPageProps {
  searchParams: Promise<{ sort?: string; page?: string }>;
}

export default async function PcAppsPage({ searchParams }: PcAppsPageProps) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'popular';

  const [categories, result] = await Promise.all([
    getCategoriesWithCounts('pc'),
    getApps({
      kind: 'pc',
      sort,
      page,
      limit: 24,
    }),
  ]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'PC Apps', path: '/pc-apps' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('PC Software Catalog', result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <h1>PC Apps &amp; Desktop Software</h1>
        <p>
          Verified free and open-source software for Windows, macOS, and Linux — linked directly to
          official GitHub Releases and publisher download pages.
        </p>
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
          No PC apps match the active filters yet.
        </div>
      )}

      <Pagination
        basePath="/pc-apps"
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ sort: sp.sort }}
      />
    </div>
  );
}
