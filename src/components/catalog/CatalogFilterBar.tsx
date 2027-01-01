'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import styles from './CatalogFilterBar.module.css';

interface CatalogFilterBarProps {
  total: number;
  hideModToggle?: boolean;
}

export function CatalogFilterBar({ total, hideModToggle = false }: CatalogFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const modFilter = searchParams.get('mod');
  const offlineFilter = searchParams.get('offline');
  const sort = searchParams.get('sort') ?? 'updated';

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value === null || value === '') next.delete(key);
    else next.set(key, value);
    next.delete('page');
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <div className={styles.bar}>
      <div className={styles.chips}>
        <button
          type="button"
          className={`${styles.chip} ${!modFilter && !offlineFilter ? styles.chipActive : ''}`}
          onClick={() => {
            const next = new URLSearchParams(searchParams.toString());
            next.delete('mod');
            next.delete('offline');
            next.delete('page');
            const qs = next.toString();
            router.push(qs ? `${pathname}?${qs}` : pathname);
          }}
        >
          All ({total})
        </button>

        {!hideModToggle && (
          <button
            type="button"
            className={`${styles.chip} ${modFilter === '1' ? styles.chipActive : ''}`}
            onClick={() => updateParam('mod', modFilter === '1' ? null : '1')}
          >
            MOD only
          </button>
        )}

        <button
          type="button"
          className={`${styles.chip} ${offlineFilter === '1' ? styles.chipActive : ''}`}
          onClick={() => updateParam('offline', offlineFilter === '1' ? null : '1')}
        >
          Offline
        </button>
      </div>

      <label className={styles.sortWrap}>
        <span>Sort:</span>
        <select
          className={styles.select}
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          aria-label="Sort catalog"
        >
          <option value="updated">Recently Updated</option>
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="new">Newest Added</option>
        </select>
      </label>
    </div>
  );
}
