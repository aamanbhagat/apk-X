import { CheckCircle2, Download, ShieldCheck, Sparkles, WifiOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AppGrid } from '@/components/catalog/AppGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { RatingStars } from '@/components/ui/RatingStars';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getCategoryBySlug, getDeveloperBySlug, getRelatedApps } from '@/lib/data/repository';
import { buildAppJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';
import { formatDate, slugToLabel } from '@/lib/utils/format';
import type { AppEntry } from '@/types/catalog';
import styles from './AppDetailView.module.css';
import { ExpandableDescription } from './ExpandableDescription';
import { InteractiveRating } from './InteractiveRating';
import { ScreenshotGallery } from './ScreenshotGallery';
import { ShareAndQrActions } from './ShareAndQrActions';
import { SpecsSidebar } from './SpecsSidebar';
import { StickyMobileCta } from './StickyMobileCta';

interface AppDetailViewProps {
  app: AppEntry;
}

export async function AppDetailView({ app }: AppDetailViewProps) {
  const [category, developer, related] = await Promise.all([
    getCategoryBySlug(app.categorySlug, app.kind),
    getDeveloperBySlug(app.developerSlug),
    getRelatedApps(app, 5),
  ]);

  const categoryName = category?.name ?? slugToLabel(app.categorySlug);
  const developerName = developer?.name ?? slugToLabel(app.developerSlug);
  const isPc = app.kind === 'pc';
  const sectionPath = app.kind === 'game' ? '/games' : isPc ? '/pc-apps' : '/apps';
  const sectionLabel = app.kind === 'game' ? 'Games' : isPc ? 'PC Apps' : 'Apps';
  const isSvg = app.iconUrl.endsWith('.svg');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: sectionLabel, path: sectionPath },
    { name: categoryName, path: `${sectionPath}/${app.categorySlug}` },
    { name: app.title, path: `/${app.kind}/${app.slug}` },
  ];

  const mergedFaqs =
    app.faqs.length > 0
      ? app.faqs
      : [
          {
            question: `How do I update ${app.title} without losing progress?`,
            answer: `Download the latest ${app.latestVersion.format} release and install it over the existing version without uninstalling first.`,
          },
          {
            question: `Is ${app.title} safe to install on ${isPc ? 'PC' : 'Android'}?`,
            answer: `This listing is sourced directly from ${app.securityScan.sourceLabel} with authentic publisher signing and zero repackaging.`,
          },
        ];

  return (
    <div className="container page-stack" style={{ gap: 24 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildAppJsonLd(app, categoryName, developerName)} />
      <JsonLd data={buildFaqJsonLd(mergedFaqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <div className={styles.layout}>
        <article className={styles.main}>
          <header className={styles.heroCard}>
            <div className={styles.heroTop}>
              <div className={`app-icon-frame ${styles.heroIcon}`}>
                <Image
                  src={app.iconUrl}
                  alt={`${app.title} app icon`}
                  width={108}
                  height={108}
                  priority
                  unoptimized={isSvg}
                  sizes="108px"
                />
              </div>

              <div className={styles.heroMeta}>
                <h1 className={styles.title}>
                  {app.title}
                  {app.modLabel ? ` (${app.modLabel})` : ''}
                </h1>
                <Link href={`/developer/${app.developerSlug}`} className={styles.devLink}>
                  {developerName}
                </Link>
                <div className={styles.badgeRow}>
                  {app.sourceType === 'opensource-apk' ? (
                    <span className="badge badge-accent">Open Source APK</span>
                  ) : app.sourceType === 'opensource-pc' ? (
                    <span className="badge badge-accent">Open Source PC</span>
                  ) : app.sourceType === 'official-pc' ? (
                    <span className="badge badge-verified">Official PC App</span>
                  ) : (
                    <span className="badge badge-verified">Official Play Store</span>
                  )}
                  <span className="badge badge-verified">
                    <ShieldCheck size={11} /> Verified
                  </span>
                  {app.isOffline && (
                    <span className="badge badge-neutral">
                      <WifiOff size={11} /> Offline
                    </span>
                  )}
                  <span className="badge badge-neutral mono">v{app.latestVersion.version}</span>
                </div>
                <RatingStars value={app.rating.value} count={app.rating.count} size={15} />
              </div>
            </div>

            <div className={styles.heroActions}>
              <Link
                id="hero-download-cta"
                href={`/download/${app.slug}`}
                className="btn btn-primary btn-lg"
              >
                <Download size={18} />
                {app.sourceType === 'official-store'
                  ? 'Get on Google Play'
                  : isPc
                    ? app.latestVersion.sizeBytes > 0
                      ? `Download for PC (${app.latestVersion.sizeLabel})`
                      : 'Download Official PC Installer'
                    : `Download APK (${app.latestVersion.sizeLabel})`}
              </Link>
              <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {isPc
                  ? `${app.platforms?.join(' / ') || 'Windows / macOS / Linux'} · ${app.latestVersion.format}`
                  : `Android ${app.latestVersion.minAndroid}+ · ${app.latestVersion.architecture}`}
              </span>
            </div>

            <ShareAndQrActions
              slug={app.slug}
              kind={app.kind}
              title={app.title}
              version={app.latestVersion.version}
              iconUrl={app.iconUrl}
            />
          </header>

          {app.seo.highlights && app.seo.highlights.length > 0 && (
            <section className={styles.modBox} aria-label="Key highlights">
              <h2 className={styles.modTitle}>
                <Sparkles size={17} /> Key Highlights
              </h2>
              <ul className={styles.modList}>
                {app.seo.highlights.map((feat) => (
                  <li key={feat} className={styles.modItem}>
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: 3 }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {app.screenshots.length > 0 && (
            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Screenshots</h2>
              <ScreenshotGallery screenshots={app.screenshots} />
            </section>
          )}

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>About {app.title}</h2>
            <ExpandableDescription paragraphs={app.descriptionParagraphs} />
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>What&apos;s New in v{app.latestVersion.version}</h2>
            <div className={styles.changelogBox}>
              <strong style={{ color: 'var(--text-primary)' }}>
                Updated {formatDate(app.latestVersion.releasedAt)}:
              </strong>{' '}
              {app.latestVersion.changelog}
            </div>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Rate This Release</h2>
            <InteractiveRating
              appSlug={app.slug}
              initialValue={app.rating.value}
              initialCount={app.rating.count}
              appTitle={app.title}
            />
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Permissions &amp; Tags</h2>
            <div className={styles.pillList}>
              {app.permissions.map((perm) => (
                <span key={perm} className="badge badge-neutral">
                  {perm}
                </span>
              ))}
              {app.tags.map((tag) => (
                <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`} className="badge badge-accent">
                  #{tag}
                </Link>
              ))}
            </div>
          </section>

          {app.previousVersions.length > 0 && (
            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Previous Versions</h2>
              <div className={styles.versionList}>
                {app.previousVersions.map((ver) => (
                  <div key={ver.version} className={styles.versionRow}>
                    <div>
                      <strong className="mono" style={{ color: 'var(--text-primary)' }}>
                        v{ver.version}
                      </strong>{' '}
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        · {ver.sizeLabel} · {ver.format} · {formatDate(ver.releasedAt)}
                      </span>
                    </div>
                    <Link
                      href={`/download/${app.slug}?v=${encodeURIComponent(ver.version)}`}
                      className="btn btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                      Get v{ver.version}
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Questions &amp; Answers</h2>
            <FaqAccordion faqs={mergedFaqs} />
          </section>
        </article>

        <SpecsSidebar app={app} categoryName={categoryName} developerName={developerName} />
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 12 }}>
          <SectionHeader
            title={`More ${categoryName} & Related`}
            href={`${sectionPath}/${app.categorySlug}`}
            linkLabel="See category"
          />
          <AppGrid apps={related} />
        </section>
      )}

      <StickyMobileCta
        slug={app.slug}
        title={app.title}
        version={app.latestVersion.version}
        sizeLabel={app.latestVersion.sizeLabel}
        iconUrl={app.iconUrl}
      />
    </div>
  );
}
