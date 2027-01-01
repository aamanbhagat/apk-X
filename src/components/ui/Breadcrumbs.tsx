import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Fragment } from 'react';
import type { BreadcrumbItem } from '@/lib/seo/schema';
import styles from './Breadcrumbs.module.css';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Fragment key={item.path}>
            {index > 0 && <ChevronRight size={13} className={styles.sep} aria-hidden="true" />}
            {isLast ? (
              <span className={styles.current} aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className={styles.link}>
                {item.name}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
