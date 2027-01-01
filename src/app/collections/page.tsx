import { ArrowRight, Layers } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CURATED_COLLECTIONS } from '@/data/collections';
import { getAllEntries } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Curated Android APK Collections',
  description:
    'Hand-picked APK-X collections: open-source direct APKs, official Play Store favorites, retro emulators, lightweight apps under 50 MB, and privacy tools.',
  path: '/collections',
});

export default async function CollectionsIndexPage() {
  const all = await getAllEntries();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/collections' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="catalog-header">
        <h1>Curated Collections</h1>
        <p>Hand-picked lists of verified Android games and apps grouped by how you use your phone.</p>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: 16,
        }}
      >
        {CURATED_COLLECTIONS.map((col) => {
          const count = all.filter(col.filter).length;
          return (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="badge badge-accent">{col.badge}</span>
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {count} titles
                </span>
              </div>
              <h2 style={{ fontSize: '1.18rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} style={{ color: 'var(--accent-primary)' }} />
                {col.title}
              </h2>
              <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', lineHeight: 1.55, flex: 1 }}>
                {col.description}
              </p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.86rem' }}>
                Explore collection <ArrowRight size={14} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
