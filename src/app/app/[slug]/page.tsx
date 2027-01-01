import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppDetailView } from '@/components/detail/AppDetailView';
import { getAppBySlug, getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const apps = await getApps({ kind: 'app', limit: 200 });
  return apps.items.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'app');
  if (!app) return {};
  return buildPageMetadata({
    title: app.seo.title,
    description: app.seo.description,
    path: `/app/${app.slug}`,
    image: app.iconUrl,
    keywords: app.seo.keywords,
  });
}

export default async function AppDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'app');
  if (!app) notFound();
  return <AppDetailView app={app} />;
}
