import { Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/utils/format';
import type { EditorialPost } from '@/types/catalog';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
  post: EditorialPost;
}

export function ArticleCard({ post }: ArticleCardProps) {
  const href = `/${post.kind === 'guide' ? 'guides' : 'news'}/${post.slug}`;
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.media}>
        <Image
          src={post.coverUrl}
          alt={post.coverAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={post.kind === 'guide' ? 'badge badge-accent' : 'badge badge-neutral'}>
            {post.category}
          </span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={12} /> {post.readTimeMinutes} min read
          </span>
        </div>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
      </div>
    </Link>
  );
}
