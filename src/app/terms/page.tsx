import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/seo/config';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: `Terms governing the use of ${SITE_CONFIG.name} catalog listings and guides.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="container page-stack" style={{ gap: 20, maxWidth: 780 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms of Service', path: '/terms' }]} />
      <article className="prose">
        <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: 8 }}>Terms of Service</h1>
        <p>Last updated: January 1, 2027</p>
        <h2>Informational Showcase</h2>
        <p>
          All listings, version metadata, and install guides on {SITE_CONFIG.name} are provided for
          informational and demonstration purposes. Always verify package checksums and install
          software only from lawful sources you trust.
        </p>
        <h2>Trademarks</h2>
        <p>
          All product names, logos, and brands belong to their respective owners. Mention of any
          third-party trademark does not imply endorsement.
        </p>
      </article>
    </div>
  );
}
