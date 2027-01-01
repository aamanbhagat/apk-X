import type { AppEntry } from '@/types/catalog';

export interface CuratedCollection {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  badge: string;
  filter: (entry: AppEntry) => boolean;
}

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    slug: 'best-offline-games',
    title: 'Best Offline Android Games',
    seoTitle: 'Best Offline Android Games APK (No Wi-Fi Required)',
    description:
      'Top-rated racing, samurai action, farming, strategy, and puzzle games that play smoothly without an internet connection.',
    badge: 'Offline',
    filter: (e) => e.kind === 'game' && e.isOffline,
  },
  {
    slug: 'best-mod-games',
    title: 'Top MOD Games Collection',
    seoTitle: 'Best MOD Games APK — Unlimited Money & Ad-Free Builds',
    description:
      'Most popular verified MOD games featuring unlimited currency, unlocked content, and ad-free progression.',
    badge: 'MOD Hub',
    filter: (e) => e.kind === 'game' && e.isMod,
  },
  {
    slug: 'lightweight-apps-under-50mb',
    title: 'Lightweight Apps Under 50 MB',
    seoTitle: 'Lightweight Android Apps APK Under 50 MB',
    description:
      'Fast, battery-friendly VPNs, file managers, launchers, notes, weather widgets, and audio tools that barely touch storage.',
    badge: '< 50 MB',
    filter: (e) => e.kind === 'app' && e.latestVersion.sizeBytes < 50 * 1024 * 1024,
  },
  {
    slug: 'pro-video-photo-editors',
    title: 'Pro Video & Photo Editors',
    seoTitle: 'Best Video & Photo Editor APKs for Android (4K & RAW)',
    description:
      'Studio-grade timeline editors, RAW DNG color graders, and audio tools tailored for mobile creators.',
    badge: 'Creators',
    filter: (e) =>
      e.kind === 'app' && (e.categorySlug === 'music-video' || e.categorySlug === 'photography'),
  },
  {
    slug: 'essential-privacy-file-tools',
    title: 'Essential Privacy & XAPK Tools',
    seoTitle: 'Best Android Privacy, VPN & XAPK Installer APKs',
    description:
      'Core power-user utilities for encrypted browsing, SHA-256 verification, archive extraction, and XAPK/OBB installs.',
    badge: 'Utilities',
    filter: (e) =>
      e.kind === 'app' &&
      (e.categorySlug === 'tools' ||
        e.categorySlug === 'file-managers' ||
        e.categorySlug === 'office'),
  },
  {
    slug: 'top-rated-releases',
    title: 'Highest Rated on APK-X',
    seoTitle: 'Top Rated Android Games & Apps APK (4.5+ Stars)',
    description:
      'Community favorites scoring 4.5 stars and higher across both Android games and essential everyday apps.',
    badge: '4.5+ Stars',
    filter: (e) => e.rating.value >= 4.5,
  },
];
