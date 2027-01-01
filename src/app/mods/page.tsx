import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { AppGrid } from '@/components/catalog/AppGrid';
import { CatalogFilterBar } from '@/components/catalog/CatalogFilterBar';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Pagination } from '@/components/ui/Pagination';
import { getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'MOD Games & Unlocked Apps APK Hub',
  description:
    'Browse the latest verified MOD games and unlocked Android apps. Unlimited coins, ad-free builds, pro unlocks, transparent SHA-256 hashes, and offline options.',
  path: '/mods',
});

export default async function ModsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; offline?: string; sort?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? '1') || 1);
  const kind = sp.type === 'games' ? 'game' : sp.type === 'apps' ? 'app' : undefined;
  const sort =
    sp.sort === 'rating' || sp.sort === 'popular' || sp.sort === 'new' ? sp.sort : 'updated';

  const result = await getApps({
    kind,
    isMod: true,
    isOffline: sp.offline === '1' ? true : undefined,
    sort,
    page,
    limit: 15,
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'MOD Hub', path: '/mods' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('MOD Games and Unlocked Apps', result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <h1>MOD Games &amp; Unlocked Apps</h1>
          <span className="badge badge-mod">Curated MODs</span>
        </div>
        <p>
          Explore every modified release in our catalog with clearly listed changes, offline
          support flags, and verified integrity checksums.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
          <Link href="/mods" className={`btn ${!kind ? 'btn-primary' : 'btn-secondary'}`}>
            All MODs
          </Link>
          <Link href="/mods?type=games" className={`btn ${kind === 'game' ? 'btn-primary' : 'btn-secondary'}`}>
            MOD Games
          </Link>
          <Link href="/mods?type=apps" className={`btn ${kind === 'app' ? 'btn-primary' : 'btn-secondary'}`}>
            MOD Apps
          </Link>
        </div>
      </header>

      <Suspense fallback={null}>
        <CatalogFilterBar total={result.total} hideModToggle />
      </Suspense>

      <AppGrid apps={result.items} prioritizeFirst={5} />

      <Pagination
        basePath="/mods"
        page={result.page}
        totalPages={result.totalPages}
        extraParams={{ type: sp.type, offline: sp.offline, sort: sp.sort }}
      />
    </div>
  );
}
