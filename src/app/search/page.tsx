import { Search } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AppGrid } from '@/components/catalog/AppGrid';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildPageMetadata({
    title: sp.q ? `Search results for "${sp.q}"` : 'Search Android Games & Apps',
    description: 'Search the APK-X archive of open-source Android APKs, games, and official utility apps.',
    path: '/search',
    noIndex: true,
  });
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; mod?: string; offline?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? '';
  const kind = sp.type === 'game' ? 'game' : sp.type === 'app' ? 'app' : undefined;

  const result = await getApps({
    q: q || undefined,
    kind,
    isMod: sp.mod === '1' ? true : undefined,
    isOffline: sp.offline === '1' ? true : undefined,
    sort: q ? undefined : 'popular',
    limit: 24,
  });

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Search', path: '/search' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <h1>{q ? `Results for “${q}”` : 'Search APK-X'}</h1>
        <form
          action="/search"
          method="GET"
          style={{
            display: 'flex',
            gap: 8,
            maxWidth: 600,
            marginTop: 8,
            background: 'var(--bg-surface)',
            border: '1.5px solid var(--border-default)',
            borderRadius: 'var(--radius-md)',
            padding: '6px 6px 6px 14px',
            alignItems: 'center',
          }}
        >
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <label htmlFor="search-page-input" className="sr-only">
            Search query
          </label>
          <input
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Try drift, samurai, vpn, offline, photo…"
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: '0.96rem',
            }}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          {result.total} {result.total === 1 ? 'item' : 'items'} found
          {!q && ' — showing most popular releases'}
        </p>
      </header>

      {result.items.length > 0 ? (
        <AppGrid apps={result.items} prioritizeFirst={5} />
      ) : (
        <div
          style={{
            padding: '48px 20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <p style={{ color: 'var(--text-secondary)' }}>
            No games or apps matched &ldquo;{q}&rdquo;.
          </p>
          <Link href="/request-app" className="btn btn-primary">
            Request this app
          </Link>
        </div>
      )}
    </div>
  );
}
