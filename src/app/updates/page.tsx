import { Download, RefreshCw } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getAllEntries } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo/schema';
import { formatDate } from '@/lib/utils/format';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Latest APK Updates & Release Changelog',
  description:
    'Track every newly updated Android game, open-source APK, and official app version with release notes, file sizes, and direct download access.',
  path: '/updates',
});

export default async function UpdatesPage() {
  const entries = await getAllEntries();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Updates', path: '/updates' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 960 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildItemListJsonLd('Recently Updated Android APKs', entries)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <h1>Latest Updates &amp; Changelog</h1>
          <span className="badge badge-accent">
            <RefreshCw size={11} /> Daily Feed
          </span>
        </div>
        <p>
          Every recent Android game, open-source APK, and app update — sorted chronologically with
          changelogs, version numbers, and direct download links.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {entries.map((entry) => {
          const prev = entry.previousVersions[0];
          const isSvg = entry.iconUrl.endsWith('.svg');
          return (
            <article
              key={entry.id}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px 18px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 16,
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <Link
                href={`/${entry.kind}/${entry.slug}`}
                className="app-icon-frame"
                style={{ width: 60, height: 60 }}
              >
                <Image
                  src={entry.iconUrl}
                  alt={`${entry.title} icon`}
                  width={60}
                  height={60}
                  unoptimized={isSvg}
                />
              </Link>

              <div style={{ flex: 1, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Link
                    href={`/${entry.kind}/${entry.slug}`}
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.02rem' }}
                  >
                    {entry.title}
                  </Link>
                  {entry.isMod && <span className="badge badge-mod">MOD</span>}
                  <span className="badge badge-accent mono">
                    {prev ? `v${prev.version} → v${entry.latestVersion.version}` : `v${entry.latestVersion.version}`}
                  </span>
                </div>

                <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  {entry.latestVersion.changelog}
                </p>

                <div
                  className="mono"
                  style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 2 }}
                >
                  Updated {formatDate(entry.updatedAt)} · {entry.latestVersion.sizeLabel} ·{' '}
                  {entry.latestVersion.format} · Android {entry.latestVersion.minAndroid}+
                </div>
              </div>

              <Link
                href={`/download/${entry.slug}`}
                className="btn btn-primary"
                style={{ padding: '9px 15px', fontSize: '0.84rem' }}
              >
                <Download size={15} />
                Get
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
