import type { AppEntry } from '@/types/catalog';
import { AppCard } from './AppCard';
import styles from './AppGrid.module.css';

interface AppGridProps {
  apps: AppEntry[];
  prioritizeFirst?: number;
}

export function AppGrid({ apps, prioritizeFirst = 0 }: AppGridProps) {
  return (
    <div className={styles.grid}>
      {apps.map((app, idx) => (
        <AppCard key={app.id} app={app} priority={idx < prioritizeFirst} />
      ))}
    </div>
  );
}
