import { Clock } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getPostBySlug, getPosts } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo/schema';
import { formatDate } from '@/lib/utils/format';

export async function generateStaticParams() {
  const posts = await getPosts('news');
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'news');
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    image: post.coverUrl,
  });
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'news');
  if (!post) notFound();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
    { name: post.title, path: `/news/${post.slug}` },
  ];

  return (
    <article className="container page-stack" style={{ gap: 22, maxWidth: 820 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(post)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <span className="badge badge-neutral">{post.category}</span>
          <time dateTime={post.publishedAt} style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {formatDate(post.publishedAt)}
          </time>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
            }}
          >
            <Clock size={14} /> {post.readTimeMinutes} min read
          </span>
        </div>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>

      <div
        style={{
          position: 'relative',
          aspectRatio: '16 / 9',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <Image src={post.coverUrl} alt={post.coverAlt} fill priority style={{ objectFit: 'cover' }} />
      </div>

      <div className="prose">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
