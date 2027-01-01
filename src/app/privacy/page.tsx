import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/seo/config';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: `How ${SITE_CONFIG.name} handles search requests and form submissions.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="container page-stack" style={{ gap: 20, maxWidth: 780 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }]} />
      <article className="prose">
        <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: 8 }}>Privacy Policy</h1>
        <p>Last updated: January 1, 2027</p>
        <h2>Data Minimization</h2>
        <p>
          {SITE_CONFIG.name} is designed to work without mandatory accounts or invasive tracking
          scripts.
        </p>
        <h2>Form Submissions</h2>
        <p>
          When you submit a feedback message, app request, or DMCA notice, we only use your name
          and email address to respond to that specific request.
        </p>
        <h2>Third-Party Links</h2>
        <p>
          Catalog pages may reference developer websites or external download mirrors governed by
          their own privacy policies.
        </p>
      </article>
    </div>
  );
}
