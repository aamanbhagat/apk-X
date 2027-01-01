import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Feedback & Contact',
  description: 'Report a broken mirror, suggest improvements, or contact the APK-X editorial team.',
  path: '/feedback',
});

export default function FeedbackPage() {
  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 780 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Feedback', path: '/feedback' }]} />
      <header className="catalog-header">
        <h1>Feedback &amp; Contact</h1>
        <p>Found a broken link or have an idea to make APK-X even faster? Let us know.</p>
      </header>
      <SubmissionForm
        kind="feedback"
        subjectLabel="Topic"
        subjectPlaceholder="e.g. Broken mirror, typo, or feature idea"
        detailsPlaceholder="Share the page URL or details so our team can reproduce and address it quickly."
        includeUrl
        submitLabel="Send Feedback"
      />
    </div>
  );
}
