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
  title: `${SITE_CONFIG.name} — Download Free Android Games, MOD APKs & Apps`,
  description: SITE_CONFIG.description,
  path: '/',
});

export default async function HomePage() {
  const [latestGames, latestApps, posts, catRace, catAction, catSim, catTools, catVideo, catFiles] =
    await Promise.all([
      getApps({ kind: 'game', sort: 'updated', limit: 10 }),
      getApps({ kind: 'app', sort: 'updated', limit: 10 }),
      getPosts(undefined, 3),
      getCategoryBySlug('race', 'game'),
      getCategoryBySlug('action', 'game'),
      getCategoryBySlug('simulations', 'game'),
      getCategoryBySlug('tools', 'app'),
      getCategoryBySlug('music-video', 'app'),
      getCategoryBySlug('file-managers', 'app'),
    ]);

  const [raceApps, actionApps, simApps, toolApps, videoApps, fileApps] = await Promise.all([
    getApps({ kind: 'game', categorySlug: 'race', limit: 3 }),
    getApps({ kind: 'game', categorySlug: 'action', limit: 3 }),
    getApps({ kind: 'game', categorySlug: 'simulations', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'tools', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'music-video', limit: 3 }),
    getApps({ kind: 'app', categorySlug: 'file-managers', limit: 3 }),
  ]);

  const showcaseBuckets = [
    ...(catAction ? [{ category: catAction, apps: actionApps.items }] : []),
    ...(catRace ? [{ category: catRace, apps: raceApps.items }] : []),
    ...(catSim ? [{ category: catSim, apps: simApps.items }] : []),
    ...(catTools ? [{ category: catTools, apps: toolApps.items }] : []),
    ...(catVideo ? [{ category: catVideo, apps: videoApps.items }] : []),
    ...(catFiles ? [{ category: catFiles, apps: fileApps.items }] : []),
  ].filter((b) => b.apps.length > 0);

  return (
    <div className="container page-stack">
      <JsonLd data={buildItemListJsonLd('Latest Android Games', latestGames.items)} />

      <HeroSection />

      <section aria-label="Latest Android games">
        <SectionHeader
          title="Latest Games"
          subtitle="Freshly updated Android games and verified MOD releases"
          href="/games"
          linkLabel="All games"
        />
        <AppGrid apps={latestGames.items} prioritizeFirst={5} />
      </section>

      <section aria-label="Latest Android apps">
        <SectionHeader
          title="Latest Apps & Tools"
          subtitle="Video editors, privacy VPNs, file managers, and everyday essentials"
          href="/apps"
          linkLabel="All apps"
        />
        <AppGrid apps={latestApps.items} />
      </section>

      <section aria-label="Browse by popular category">
        <SectionHeader
          title="Browse by Category"
          subtitle="Jump straight into the most popular Android game genres and utility hubs"
          href="/mods"
          linkLabel="Explore MOD hub"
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
          <h2 style={{ marginTop: 0 }}>Download Free Android Games &amp; Verified APKs</h2>
          <p>
            <strong>APK-X</strong> brings together popular Android games, unlocked MOD releases,
            and essential utility apps in one fast, distraction-free archive. Every release page
            documents the exact version code, minimum Android requirement, CPU architecture (
            <code>arm64-v8a</code>, <code>armeabi-v7a</code>, or <code>universal</code>), file
            format (<code>APK</code> / <code>XAPK</code> / <code>APKS</code>), and SHA-256
            integrity checksum so you always know what you are installing.
          </p>
          <p>
            Whether you prefer offline racing simulators, tactical tower defense, or lightweight
            privacy tools, our structured category hubs and instant keyboard search (
            <code>Ctrl+K</code>) help you find the right build in seconds.
          </p>
        </div>
      </section>
    </div>
  );
}
