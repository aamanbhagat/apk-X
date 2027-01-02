import Link from 'next/link';
import { AppCard } from '@/components/catalog/AppCard';
import type { AppEntry, Category } from '@/types/catalog';
import styles from './CategoryShowcase.module.css';

interface ShowcaseBucket {
  category: Category;
  apps: AppEntry[];
}

interface CategoryShowcaseProps {
  buckets: ShowcaseBucket[];
}

export function CategoryShowcase({ buckets }: CategoryShowcaseProps) {
  return (
    <div className={styles.grid}>
      {buckets.map(({ category, apps }) => (
        <div key={category.slug} className={styles.bucket}>
          <div className={styles.bucketHead}>
            <h3 className={styles.bucketTitle}>
              {category.name}
              <span className={styles.bucketCount}>{category.baseCatalogCount}</span>
            </h3>
            <Link
              href={`/${category.kind === 'game' ? 'games' : category.kind === 'pc' ? 'pc-apps' : 'apps'}/${category.slug}`}
              className={styles.bucketMore}
            >
              More →
            </Link>
          </div>
          <div className={styles.items}>
            {apps.map((app) => (
              <AppCard key={app.id} app={app} variant="compact" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
