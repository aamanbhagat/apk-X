import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppDetailView } from '@/components/detail/AppDetailView';
import { getAppBySlug, getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const games = await getApps({ kind: 'game', limit: 200 });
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
  return buildPageMetadata({
    title: app.seo.title,
    description: app.seo.description,
    path: `/game/${app.slug}`,
    image: app.iconUrl,
    keywords: app.seo.keywords,
  });
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'game');
  if (!app) notFound();
  return <AppDetailView app={app} />;
}
