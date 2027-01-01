import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppDetailView } from '@/components/detail/AppDetailView';
import { getAppBySlug, getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const apps = await getApps({ kind: 'app', limit: 48 });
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
  const modPart = app.modLabel ? ` (${app.modLabel})` : '';
  return buildPageMetadata({
    title: `Download ${app.title}${modPart} ${app.latestVersion.version} APK for Android`,
    description: app.shortDescription,
    path: `/app/${app.slug}`,
    image: app.iconUrl,
    keywords: app.tags,
  });
}

export default async function AppDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'app');
  if (!app) notFound();
  return <AppDetailView app={app} />;
}
