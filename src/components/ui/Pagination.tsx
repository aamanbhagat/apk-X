import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import styles from './Pagination.module.css';

interface PaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  extraParams?: Record<string, string | undefined>;
}

function buildHref(basePath: string, targetPage: number, extraParams?: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      if (v) sp.set(k, v);
    }
  }
  if (targetPage > 1) sp.set('page', String(targetPage));
  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({ basePath, page, totalPages, extraParams }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className={styles.wrap} aria-label="Pagination">
      <Link
        href={buildHref(basePath, Math.max(1, page - 1), extraParams)}
        className={`${styles.pageLink} ${page <= 1 ? styles.disabled : ''}`}
        aria-disabled={page <= 1}
        rel={page > 1 ? 'prev' : undefined}
      >
        <ChevronLeft size={16} /> Prev
      </Link>

      {pages.map((p) => (
        <Link
          key={p}
          href={buildHref(basePath, p, extraParams)}
          className={`${styles.pageLink} ${p === page ? styles.active : ''}`}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </Link>
      ))}

      <Link
        href={buildHref(basePath, Math.min(totalPages, page + 1), extraParams)}
        className={`${styles.pageLink} ${page >= totalPages ? styles.disabled : ''}`}
        aria-disabled={page >= totalPages}
        rel={page < totalPages ? 'next' : undefined}
      >
        Next <ChevronRight size={16} />
      </Link>
    </nav>
  );
}
