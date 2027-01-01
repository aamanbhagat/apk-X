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
  title: 'Open-Source Direct APKs & Free Releases Hub',
  description:
    'Browse 50+ verified open-source Android apps and games with direct official F-Droid APK downloads, previous versions, and zero adware.',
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
    sourceType: 'opensource-apk',
    isOffline: sp.offline === '1' ? true : undefined,
    sort,
    page,
    limit: 20,
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Direct APKs', path: '/mods' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 20 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('Verified Open-Source Android APKs', result.items)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <h1>Open-Source Direct APKs</h1>
          <span className="badge badge-accent">{result.total} verified</span>
        </div>
        <p>
          Safe, freely licensed Android games and apps served directly from official upstream
          repositories with archived previous versions.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
          <Link href="/mods" className={`btn ${!kind ? 'btn-primary' : 'btn-secondary'}`}>
            All Direct APKs
          </Link>
          <Link href="/mods?type=games" className={`btn ${kind === 'game' ? 'btn-primary' : 'btn-secondary'}`}>
            Games &amp; Emulators
          </Link>
          <Link href="/mods?type=apps" className={`btn ${kind === 'app' ? 'btn-primary' : 'btn-secondary'}`}>
            Apps &amp; Tools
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
