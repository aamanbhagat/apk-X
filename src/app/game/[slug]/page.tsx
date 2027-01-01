import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppDetailView } from '@/components/detail/AppDetailView';
import { getAppBySlug, getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const games = await getApps({ kind: 'game', limit: 48 });
  return games.items.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'game');
  if (!app) return {};
  const modPart = app.modLabel ? ` (${app.modLabel})` : '';
  return buildPageMetadata({
    title: `Download ${app.title}${modPart} ${app.latestVersion.version} APK for Android`,
    description: app.shortDescription,
    path: `/game/${app.slug}`,
    image: app.iconUrl,
    keywords: app.tags,
  });
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'game');
  if (!app) notFound();
  return <AppDetailView app={app} />;
}
