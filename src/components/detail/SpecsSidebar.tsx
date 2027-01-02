import { ArrowRight, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils/format';
import type { AppEntry } from '@/types/catalog';
import styles from './SpecsSidebar.module.css';

interface SpecsSidebarProps {
  app: AppEntry;
  categoryName: string;
  developerName: string;
}

export function SpecsSidebar({ app, categoryName, developerName }: SpecsSidebarProps) {
  const { latestVersion: v, securityScan } = app;
  const isOfficialStore = app.sourceType === 'official-store';
  const isPc = app.kind === 'pc';
  const catBasePath = app.kind === 'game' ? 'games' : isPc ? 'pc-apps' : 'apps';

  return (
    <aside className={styles.sidebar} aria-label="Package specifications and download">
      <div className={styles.card}>
        <Link
          id="sidebar-download-cta"
          href={`/download/${app.slug}`}
          className={`btn btn-primary btn-lg ${styles.ctaBtn}`}
        >
          {isOfficialStore ? <ExternalLink size={18} /> : <Download size={18} />}
          {isOfficialStore
            ? 'Get on Play Store'
            : isPc && v.sizeBytes === 0
              ? 'Get Official Installer'
              : `Download (${v.sizeLabel})`}
        </Link>

        <div className={styles.safety}>
          <ShieldCheck size={18} style={{ flexShrink: 0 }} />
          <span>{securityScan.sourceLabel}</span>
        </div>

        <h2 className={styles.specHeading}>Technical Details</h2>
        <dl className={styles.specList}>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Version</dt>
            <dd className={`${styles.specVal} mono`}>v{v.version}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>{isPc ? 'Identifier' : 'Package'}</dt>
            <dd className={`${styles.specVal} mono`} style={{ fontSize: '0.76rem' }}>
              {app.packageName}
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Source</dt>
            <dd className={styles.specVal}>
              {isOfficialStore
                ? 'Google Play'
                : isPc
                  ? app.sourceCodeUrl
                    ? 'GitHub / Official'
                    : 'Official Site'
                  : 'F-Droid Official'}
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>License</dt>
            <dd className={styles.specVal} style={{ fontSize: '0.8rem' }}>
              {app.license}
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Size</dt>
            <dd className={`${styles.specVal} mono`}>{v.sizeLabel}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>{isPc ? 'Platforms' : 'Android'}</dt>
            <dd className={`${styles.specVal} mono`}>
              {isPc ? app.platforms?.join(', ') || v.minAndroid : `${v.minAndroid}+`}
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Architecture</dt>
            <dd className={`${styles.specVal} mono`}>{v.architecture}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Category</dt>
            <dd className={styles.specVal}>
              <Link
                href={`/${catBasePath}/${app.categorySlug}`}
                style={{ color: 'var(--accent-text)' }}
              >
                {categoryName}
              </Link>
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Developer</dt>
            <dd className={styles.specVal}>
              <Link href={`/developer/${app.developerSlug}`} style={{ color: 'var(--accent-text)' }}>
                {developerName}
              </Link>
            </dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Updated</dt>
            <dd className={styles.specVal}>{formatDate(app.updatedAt)}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Users</dt>
            <dd className={styles.specVal}>{app.installsLabel}</dd>
          </div>
          <div className={styles.specRow}>
            <dt className={styles.specKey}>Price</dt>
            <dd className={styles.specVal}>{app.priceLabel}</dd>
          </div>
        </dl>
      </div>

      {app.sourceCodeUrl && (
        <a
          href={app.sourceCodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.helpLink}
        >
          <span>View Source Code</span>
          <ExternalLink size={15} />
        </a>
      )}

      {!isPc && (
        <Link href="/guides/how-to-install-apk-xapk-obb" className={styles.helpLink}>
          <span>How to install APK files</span>
          <ArrowRight size={15} />
        </Link>
      )}
    </aside>
  );
}
