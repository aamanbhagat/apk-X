import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({ title, subtitle, href, linkLabel = 'View all' }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.titles}>
        <h2 className={styles.title}>{title}</h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className={styles.more}>
          {linkLabel} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
