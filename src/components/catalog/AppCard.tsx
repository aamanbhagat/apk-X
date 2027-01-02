import Image from 'next/image';
import Link from 'next/link';
import { RatingStars } from '@/components/ui/RatingStars';
import { slugToLabel } from '@/lib/utils/format';
import type { AppEntry } from '@/types/catalog';
import styles from './AppCard.module.css';

interface AppCardProps {
  app: AppEntry;
  variant?: 'default' | 'compact';
  priority?: boolean;
}

export function AppCard({ app, variant = 'default', priority = false }: AppCardProps) {
  const href = `/${app.kind}/${app.slug}`;
  const isSvg = app.iconUrl.endsWith('.svg');

  if (variant === 'compact') {
    return (
      <Link href={href} className={`${styles.card} ${styles.compact}`}>
        <div className={`app-icon-frame ${styles.iconWrap}`}>
          <Image
            src={app.iconUrl}
            alt={`${app.title} icon`}
            width={52}
            height={52}
            unoptimized={isSvg}
          />
        </div>
        <div className={styles.body}>
          <h3 className={styles.title}>{app.title}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <RatingStars value={app.rating.value} compact size={12} />
            <span className={styles.size}>{app.latestVersion.sizeLabel}</span>
            {app.isMod && <span className="badge badge-mod">MOD</span>}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className={styles.card}>
      <div className={styles.iconRow}>
        <div className={`app-icon-frame ${styles.iconWrap}`}>
          <Image
            src={app.iconUrl}
            alt={`${app.title} ${app.kind === 'pc' ? 'PC' : 'Android'} icon`}
            width={76}
            height={76}
            priority={priority}
            unoptimized={isSvg}
            sizes="76px"
          />
        </div>
        {app.isMod ? (
          <span className="badge badge-mod">MOD</span>
        ) : app.kind === 'pc' ? (
          <span className="badge badge-verified">PC</span>
        ) : app.sourceType === 'opensource-apk' ? (
          <span className="badge badge-accent">APK</span>
        ) : (
          <span className="badge badge-verified">Official</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{app.title}</h3>
        <span className={styles.dev}>{slugToLabel(app.developerSlug)}</span>
      </div>

      <div className={styles.footer}>
        <RatingStars value={app.rating.value} compact size={13} />
        <span className={styles.size}>{app.latestVersion.sizeLabel}</span>
      </div>
    </Link>
  );
}
