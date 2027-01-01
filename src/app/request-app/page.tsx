import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Request an Android App or Game',
  description: 'Suggest a game, update, or Android utility to add to the APK-X catalog.',
  path: '/request-app',
});

export default function RequestAppPage() {
  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 780 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Request App', path: '/request-app' }]} />
      <header className="catalog-header">
        <h1>Request an App or Update</h1>
        <p>
          Looking for a specific Android game, older version, or utility? Share the title and
          preferred version below.
        </p>
      </header>
      <SubmissionForm
        kind="request-app"
        subjectLabel="App or Game Title"
        subjectPlaceholder="e.g. VLC for Android v3.7.3"
        detailsPlaceholder="Mention Android version, architecture (arm64-v8a / universal), and an official F-Droid, GitHub, or Google Play link."
        includeUrl
        submitLabel="Submit App Request"
      />
    </div>
  );
}
