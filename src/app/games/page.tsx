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
  title: 'Android Games — Open-Source APKs & Official Links',
  description:
    'Browse real Android games across Action, Arcade, Strategy, Racing, Emulators, and Puzzle genres with direct F-Droid APK downloads and official store links.',
  path: '/games',
});

interface GamesPageProps {
  searchParams: Promise<{ mod?: string; offline?: string; sort?: string; page?: string }>;
}

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'updated';

  const [categories, result] = await Promise.all([
    getCategoriesWithCounts('game'),
    getApps({
      kind: 'game',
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
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('Android Games Catalog', result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <h1>Android Games Catalog</h1>
        <p>
          Discover verified Android games — filter by open-source APKs, offline play, ratings, or
          newest version releases.
        </p>
      </header>

      <CategoryRail categories={categories} basePath="/games" allLabel="All Games" />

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
          No games match the active filters yet. Try clearing a filter above.
        </div>
      )}

      <Pagination
        basePath="/games"
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ mod: sp.mod, offline: sp.offline, sort: sp.sort }}
      />
    </div>
  );
}
