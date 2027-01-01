import type { Metadata } from 'next';
import { SavedWatchlistClient } from '@/components/saved/SavedWatchlistClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Saved Watchlist',
  description: 'Your saved Android games and apps watchlist.',
  path: '/saved',
  noIndex: true,
});

export default function SavedPage() {
  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 960 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Saved Watchlist', path: '/saved' }]} />
      <header className="catalog-header">
        <h1>Saved Watchlist</h1>
        <p>Apps and games you saved to check for future APK updates.</p>
      </header>
      <SavedWatchlistClient />
    </div>
  );
}
