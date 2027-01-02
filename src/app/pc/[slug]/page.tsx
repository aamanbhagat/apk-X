import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppDetailView } from '@/components/detail/AppDetailView';
import { getAppBySlug, getApps } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const { items } = await getApps({ kind: 'pc', limit: 200 });
  return items.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'pc');
  if (!app) return {};

  return {
    ...buildPageMetadata({
      title: app.seo.title,
      description: app.seo.description,
      path: `/pc/${app.slug}`,
    }),
    keywords: app.seo.keywords,
  };
}

export default async function PcAppDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'pc');
  if (!app) notFound();

  return <AppDetailView app={app} />;
}
