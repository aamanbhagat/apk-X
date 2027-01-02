import { APPS } from '@/data/apps';
import { ALL_CATEGORIES, APP_CATEGORIES, GAME_CATEGORIES, PC_CATEGORIES } from '@/data/categories';
import { DEVELOPERS } from '@/data/developers';
import { EDITORIAL_POSTS, GLOBAL_FAQS } from '@/data/editorial';
import { GAMES } from '@/data/games';
import { PC_APPS } from '@/data/pc-apps';
import type {
  AppEntry,
  AppFaq,
  AppKind,
  AppQueryParams,
  Category,
  CategoryWithCount,
  Developer,
  EditorialPost,
  PaginatedResult,
  PostKind,
} from '@/types/catalog';

/**
 * Typed Repository Layer.
 * Phase 1 reads from curated in-repo catalog modules for zero-latency SSG/ISR.
 * Phase 2 can swap these async functions to Firestore / Postgres with zero UI changes.
 */

const ALL_ENTRIES: AppEntry[] = [...GAMES, ...APPS, ...PC_APPS];

function sortEntries(items: AppEntry[], sort: AppQueryParams['sort'] = 'updated'): AppEntry[] {
  const copy = [...items];
  switch (sort) {
    case 'rating':
      return copy.sort((a, b) => b.rating.value - a.rating.value || b.rating.count - a.rating.count);
    case 'popular':
      return copy.sort((a, b) => b.downloadsCount - a.downloadsCount);
    case 'new':
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case 'updated':
    default:
      return copy.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }
}

function searchScore(entry: AppEntry, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const title = entry.title.toLowerCase();
  const dev = entry.developerSlug.replace(/-/g, ' ');
  const cat = entry.categorySlug.replace(/-/g, ' ');
  let score = 0;
  if (title === q) score += 100;
  else if (title.startsWith(q)) score += 60;
  else if (title.includes(q)) score += 40;
  if (entry.modLabel?.toLowerCase().includes(q)) score += 20;
  if (entry.tags.some((t) => t.toLowerCase().includes(q))) score += 25;
  if (cat.includes(q)) score += 18;
  if (dev.includes(q)) score += 15;
  if (entry.shortDescription.toLowerCase().includes(q)) score += 8;
  return score;
}

/** Returns true when an entry has its own raster app icon rather than a generated SVG monogram. */
export function hasOwnIcon(entry: Pick<AppEntry, 'iconUrl'>): boolean {
  const url = entry.iconUrl?.trim().toLowerCase() ?? '';
  return url.length > 0 && !url.endsWith('.svg');
}

export async function getApps(params: AppQueryParams = {}): Promise<PaginatedResult<AppEntry>> {
  const {
    kind,
    categorySlug,
    developerSlug,
    isMod,
    isOffline,
    isFeatured,
    hasOwnIcon: requireOwnIcon,
    sourceType,
    q,
    sort = 'updated',
    page = 1,
    limit = 12,
  } = params;

  let filtered = ALL_ENTRIES;

  if (kind) filtered = filtered.filter((item) => item.kind === kind);
  if (categorySlug) filtered = filtered.filter((item) => item.categorySlug === categorySlug);
  if (developerSlug) filtered = filtered.filter((item) => item.developerSlug === developerSlug);
  if (sourceType) filtered = filtered.filter((item) => item.sourceType === sourceType);
  if (typeof isMod === 'boolean') filtered = filtered.filter((item) => item.isMod === isMod);
  if (typeof isOffline === 'boolean') filtered = filtered.filter((item) => item.isOffline === isOffline);
  if (typeof isFeatured === 'boolean') filtered = filtered.filter((item) => item.isFeatured === isFeatured);
  if (typeof requireOwnIcon === 'boolean') {
    filtered = filtered.filter((item) => hasOwnIcon(item) === requireOwnIcon);
  }

  if (q && q.trim().length > 0) {
    filtered = filtered
      .map((entry) => ({ entry, score: searchScore(entry, q) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || b.entry.downloadsCount - a.entry.downloadsCount)
      .map((r) => r.entry);
  } else {
    filtered = sortEntries(filtered, sort);
  }

  const safeLimit = Math.max(1, Math.min(limit, 200));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * safeLimit;

  return {
    items: filtered.slice(start, start + safeLimit),
    total,
    page: safePage,
    totalPages,
    limit: safeLimit,
  };
}

export async function getAllEntries(): Promise<AppEntry[]> {
  return sortEntries(ALL_ENTRIES, 'updated');
}

export async function getAppBySlug(slug: string, kind?: AppKind): Promise<AppEntry | null> {
  const entry = ALL_ENTRIES.find((item) => item.slug === slug && (!kind || item.kind === kind));
  return entry ?? null;
}

export async function getRelatedApps(entry: AppEntry, limit = 6): Promise<AppEntry[]> {
  const candidates = ALL_ENTRIES.filter((item) => item.id !== entry.id);
  return candidates
    .map((candidate) => {
      let score = 0;
      if (candidate.categorySlug === entry.categorySlug) score += 5;
      if (candidate.kind === entry.kind) score += 3;
      if (candidate.developerSlug === entry.developerSlug) score += 2;
      const sharedTags = candidate.tags.filter((t) => entry.tags.includes(t)).length;
      score += sharedTags;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || b.candidate.downloadsCount - a.candidate.downloadsCount)
    .slice(0, limit)
    .map((r) => r.candidate);
}

export async function getCategories(kind?: AppKind): Promise<Category[]> {
  if (kind === 'game') return GAME_CATEGORIES;
  if (kind === 'app') return APP_CATEGORIES;
  if (kind === 'pc') return PC_CATEGORIES;
  return ALL_CATEGORIES;
}

export async function getCategoriesWithCounts(kind?: AppKind): Promise<CategoryWithCount[]> {
  const cats = await getCategories(kind);
  return cats.map((cat) => {
    const liveCount = ALL_ENTRIES.filter((e) => e.kind === cat.kind && e.categorySlug === cat.slug).length;
    return { ...cat, count: liveCount };
  });
}

export async function getCategoryBySlug(slug: string, kind?: AppKind): Promise<Category | null> {
  const cat = ALL_CATEGORIES.find((c) => c.slug === slug && (!kind || c.kind === kind));
  return cat ?? null;
}

export async function getDevelopers(): Promise<Developer[]> {
  return DEVELOPERS;
}

export async function getDeveloperBySlug(slug: string): Promise<Developer | null> {
  return DEVELOPERS.find((d) => d.slug === slug) ?? null;
}

export async function getPosts(kind?: PostKind, limit?: number): Promise<EditorialPost[]> {
  const filtered = kind ? EDITORIAL_POSTS.filter((p) => p.kind === kind) : EDITORIAL_POSTS;
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

export async function getPostBySlug(slug: string, kind?: PostKind): Promise<EditorialPost | null> {
  return EDITORIAL_POSTS.find((p) => p.slug === slug && (!kind || p.kind === kind)) ?? null;
}

export async function getGlobalFaqs(): Promise<AppFaq[]> {
  return GLOBAL_FAQS;
}
