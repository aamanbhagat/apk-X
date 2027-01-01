import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/seo/config';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'DMCA Policy & Removal Request',
  description: 'Submit a copyright takedown or DMCA notice to APK-X for prompt review.',
  path: '/dmca',
});

export default function DmcaPage() {
  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 780 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'DMCA Policy', path: '/dmca' }]} />
      <header className="catalog-header">
        <h1>DMCA Policy</h1>
        <p>
          {SITE_CONFIG.name} respects the intellectual property rights of developers and publishers.
          If you are a copyright owner or authorized agent and believe content on this site
          infringes your rights, please submit a notice using the form below
          {SITE_CONFIG.email ? (
            <>
              {' '}or email <strong className="mono">{SITE_CONFIG.email}</strong>
            </>
          ) : null}
          .
        </p>
      </header>
      <SubmissionForm
        kind="dmca"
        subjectLabel="Work / App Name"
        subjectPlaceholder="Name of the copyrighted application or game"
        detailsPlaceholder="Include proof of authorization, exact URLs to review, and a good-faith statement."
        includeUrl
        submitLabel="Submit DMCA Notice"
      />
    </div>
  );
}
