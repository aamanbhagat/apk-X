import type { Metadata } from 'next';
import { AdminCmsClient } from '@/components/admin/AdminCmsClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Admin Console',
  description: 'Manage APK-X catalog releases and user submissions.',
  path: '/admin',
  noIndex: true,
});

export default function AdminPage() {
  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 1020 }}>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Admin', path: '/admin' }]} />
      <header className="catalog-header">
        <h1>Admin CMS</h1>
        <p>Publish release updates and moderate incoming requests, feedback, and DMCA notices.</p>
      </header>
      <AdminCmsClient />
    </div>
  );
}
