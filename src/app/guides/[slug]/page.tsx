import { Clock, Lightbulb } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getPostBySlug, getPosts } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildHowToJsonLd } from '@/lib/seo/schema';
import { formatDate } from '@/lib/utils/format';

export async function generateStaticParams() {
  const posts = await getPosts('guide');
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'guide');
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/guides/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    image: post.coverUrl,
  });
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'guide');
  if (!post) notFound();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: post.title, path: `/guides/${post.slug}` },
  ];

  return (
    <article className="container page-stack" style={{ gap: 22, maxWidth: 820 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(post)} />
      <JsonLd data={buildHowToJsonLd(post)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="catalog-header">
        <div className="catalog-meta-row">
          <span className="badge badge-accent">{post.category}</span>
          <time dateTime={post.updatedAt} style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Updated {formatDate(post.updatedAt)}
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

      {post.steps && post.steps.length > 0 && (
        <section
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: 22,
          }}
        >
          <h2 style={{ fontSize: '1.15rem', marginBottom: 14 }}>Quick Step-by-Step Checklist</h2>
          <ol style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: 20 }}>
            {post.steps.map((step) => (
              <li key={step.name} style={{ color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{step.name}:</strong> {step.text}
              </li>
            ))}
          </ol>
        </section>
      )}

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
            {section.tip && (
              <div
                style={{
                  marginTop: 14,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-text)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  fontSize: '0.9rem',
                }}
              >
                <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{section.tip}</span>
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
