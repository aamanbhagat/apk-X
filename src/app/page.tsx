import type { Metadata } from 'next';
import { AppGrid } from '@/components/catalog/AppGrid';
import { ArticleCard } from '@/components/editorial/ArticleCard';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { HeroSection } from '@/components/home/HeroSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getApps, getCategoryBySlug, getPosts } from '@/lib/data/repository';
import { SITE_CONFIG } from '@/lib/seo/config';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildItemListJsonLd } from '@/lib/seo/schema';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_CONFIG.name} — Open-Source APKs & Official Android Apps`,
  description: SITE_CONFIG.description,
  path: '/',
});

export default async function HomePage() {
  const [latestGames, latestApps, latestPcApps, posts, catArcade, catStrategy, catAdventure, catTools, catVideo, catInternet] =
    await Promise.all([
      getApps({ kind: 'game', hasOwnIcon: true, sort: 'popular', limit: 200 }),
      getApps({ kind: 'app', hasOwnIcon: true, sort: 'popular', limit: 200 }),
      getApps({ kind: 'pc', hasOwnIcon: true, sort: 'popular', limit: 200 }),
      getPosts(undefined, 3),
      getCategoryBySlug('arcade', 'game'),
      getCategoryBySlug('strategy', 'game'),
      getCategoryBySlug('adventure', 'game'),
      getCategoryBySlug('tools', 'app'),
      getCategoryBySlug('music-video', 'app'),
      getCategoryBySlug('internet', 'app'),
    ]);

  const [arcadeApps, strategyApps, adventureApps, toolApps, videoApps, internetApps] = await Promise.all([
    getApps({ kind: 'game', categorySlug: 'arcade', hasOwnIcon: true, sort: 'popular', limit: 3 }),
    getApps({ kind: 'game', categorySlug: 'strategy', hasOwnIcon: true, sort: 'popular', limit: 3 }),
    getApps({ kind: 'game', categorySlug: 'adventure', hasOwnIcon: true, sort: 'popular', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'tools', hasOwnIcon: true, sort: 'popular', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'music-video', hasOwnIcon: true, sort: 'popular', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'internet', hasOwnIcon: true, sort: 'popular', limit: 3 }),
  ]);

  const showcaseBuckets = [
    ...(catArcade ? [{ category: catArcade, apps: arcadeApps.items }] : []),
    ...(catStrategy ? [{ category: catStrategy, apps: strategyApps.items }] : []),
    ...(catAdventure ? [{ category: catAdventure, apps: adventureApps.items }] : []),
    ...(catTools ? [{ category: catTools, apps: toolApps.items }] : []),
    ...(catVideo ? [{ category: catVideo, apps: videoApps.items }] : []),
    ...(catInternet ? [{ category: catInternet, apps: internetApps.items }] : []),
  ].filter((b) => b.apps.length > 0);

  return (
    <div className="container page-stack">
      <JsonLd data={buildItemListJsonLd('Featured Android Games', latestGames.items)} />
      <JsonLd data={buildItemListJsonLd('Featured Android Apps', latestApps.items.slice(0, 20))} />
      <JsonLd data={buildItemListJsonLd('Featured PC Software', latestPcApps.items)} />

      <HeroSection />

      <section aria-label="Featured Android games">
        <SectionHeader
          title="Popular Games"
          subtitle={`${latestGames.total} verified open-source Android games with official icons`}
          href="/games"
          linkLabel="All games"
        />
        <AppGrid apps={latestGames.items} prioritizeFirst={5} />
      </section>

      <section aria-label="Featured Android apps">
        <SectionHeader
          title="Apps & Tools"
          subtitle={`${latestApps.total} real Android apps with official icons and previous versions`}
          href="/apps"
          linkLabel="All apps"
        />
        <AppGrid apps={latestApps.items} />
      </section>

      <section aria-label="Featured PC software">
        <SectionHeader
          title="PC Apps & Software"
          subtitle={`${latestPcApps.total} free Windows, macOS & Linux apps from official releases`}
          href="/pc-apps"
          linkLabel="All PC apps"
        />
        <AppGrid apps={latestPcApps.items} />
      </section>

      <section aria-label="Browse by popular category">
        <SectionHeader
          title="Browse by Category"
          subtitle="Jump straight into popular Android game genres and utility hubs"
          href="/mods"
          linkLabel="Explore direct APKs"
        />
        <CategoryShowcase buckets={showcaseBuckets} />
      </section>

      <section aria-label="Latest news and installation guides">
        <SectionHeader
          title="Guides & Android News"
          subtitle="Step-by-step APK/XAPK tutorials, architecture explainers, and seasonal picks"
          href="/guides"
          linkLabel="All guides"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
          }}
        >
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section
        aria-label="About APK-X catalog"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(22px, 3vw, 32px)',
        }}
      >
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Download Open-Source Android APKs &amp; Official Apps</h2>
          <p>
            <strong>APK-X</strong> brings together verified open-source Android APKs from F-Droid
            and official Google Play Store listings in one fast, distraction-free archive. Every
            release page documents the exact version, minimum Android requirement, CPU architecture
            (<code>arm64-v8a</code>, <code>armeabi-v7a</code>, or <code>universal</code>), license,
            and previous version history so you always know what you are installing.
          </p>
          <p>
            The homepage automatically highlights every game and app with its own official icon.
            Browse the full catalog under Games and Apps, or press <code>Ctrl+K</code> to search
            all releases including official Google Play listings.
          </p>
        </div>
      </section>
    </div>
  );
}
