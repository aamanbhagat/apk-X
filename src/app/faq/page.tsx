import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { getGlobalFaqs } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'FAQ — Questions & Answers',
  description:
    'Answers to common questions about installing APKs without root, updating games without losing saves, XAPK/OBB files, SHA-256 verification, and DMCA requests.',
  path: '/faq',
});

export default async function FaqPage() {
  const faqs = await getGlobalFaqs();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 820 }}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <Breadcrumbs items={breadcrumbs} />
      <header className="catalog-header">
        <h1>Questions &amp; Answers</h1>
        <p>Everything you need to know about downloading, verifying, and updating Android packages.</p>
      </header>
      <FaqAccordion faqs={faqs} />
      <div
        style={{
          padding: 20,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          Still have a question or spotted a broken mirror?
        </span>
        <Link href="/feedback" className="btn btn-primary">
          Send Feedback
        </Link>
      </div>
    </div>
  );
}
