import { NextRequest, NextResponse } from 'next/server';
import { getApps } from '@/lib/data/repository';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() ?? '';
  const limitParam = Number(req.nextUrl.searchParams.get('limit') ?? '6');
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 12) : 6;

  if (!q) {
    const popular = await getApps({ sort: 'popular', limit });
    return NextResponse.json(
      {
        results: popular.items.map((item) => ({
          slug: item.slug,
          kind: item.kind,
          title: item.title,
          modLabel: item.modLabel ?? null,
          version: item.latestVersion.version,
          iconUrl: item.iconUrl,
          rating: item.rating.value,
          categorySlug: item.categorySlug,
        })),
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=600',
        },
      }
    );
  }

  const found = await getApps({ q, limit });
  return NextResponse.json(
    {
      results: found.items.map((item) => ({
        slug: item.slug,
        kind: item.kind,
        title: item.title,
        modLabel: item.modLabel ?? null,
        version: item.latestVersion.version,
        iconUrl: item.iconUrl,
        rating: item.rating.value,
        categorySlug: item.categorySlug,
      })),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    }
  );
}
