import Link from 'next/link';
import type { CategoryWithCount } from '@/types/catalog';
import styles from './CategoryRail.module.css';

interface CategoryRailProps {
  categories: CategoryWithCount[];
  basePath: string;
  allLabel: string;
  activeSlug?: string;
}

export function CategoryRail({ categories, basePath, allLabel, activeSlug }: CategoryRailProps) {
  return (
    <div className={`${styles.rail} no-scrollbar`} role="navigation" aria-label="Categories">
      <Link href={basePath} className={`${styles.pill} ${!activeSlug ? styles.active : ''}`}>
        {allLabel}
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`${basePath}/${cat.slug}`}
          className={`${styles.pill} ${activeSlug === cat.slug ? styles.active : ''}`}
          aria-current={activeSlug === cat.slug ? 'page' : undefined}
        >
          <span>{cat.name}</span>
          <span className={styles.count}>{cat.baseCatalogCount}</span>
        </Link>
      ))}
    </div>
  );
}
