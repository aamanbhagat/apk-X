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
    slug: 'open-source-direct-apks',
    title: 'Open-Source Direct APKs',
    seoTitle: 'Open-Source Android APKs — Direct Downloads',
    description:
      '50+ real, freely licensed open-source Android apps and games with direct official APK downloads and archived previous versions.',
    badge: 'Direct APK',
    filter: (e) => e.sourceType === 'opensource-apk',
  },
  {
    slug: 'best-free-pc-software',
    title: 'Best Free PC Software',
    seoTitle: 'Best Free PC Software — Official Downloads',
    description:
      'Essential Windows, macOS, and Linux apps — VS Code, VLC, OBS Studio, Blender, 7-Zip, Notepad++, Firefox, and more — linked straight to official releases.',
    badge: 'PC Apps',
    filter: (e) => e.kind === 'pc',
  },
  {
    slug: 'official-play-store-favorites',
    title: 'Most Popular Android Apps & Games',
    seoTitle: 'Top Popular Android Apps & Games (Official Store Links)',
    description:
      'Massive mainstream favorites — Minecraft, Roblox, WhatsApp, Telegram, Spotify, Clash of Clans, and more — linked directly to Google Play.',
    badge: 'Official',
    filter: (e) => e.sourceType === 'official-store',
  },
  {
    slug: 'best-offline-games',
    title: 'Best Offline Android Games',
    seoTitle: 'Best Offline Android Games APK (No Wi-Fi Required)',
    description:
      'Top emulators, strategy classics, roguelikes, racing games, and puzzle hits that run completely offline.',
    badge: 'Offline',
    filter: (e) => e.kind === 'game' && e.isOffline,
  },
  {
    slug: 'emulators-and-retro-gaming',
    title: 'Best Android Emulators & Retro Classics',
    seoTitle: 'Best Android Emulators APK — PPSSPP, Dolphin & RetroArch',
    description:
      'Open-source console emulators and classic engines for PSP, GameCube, Wii, and retro gaming on Android.',
    badge: 'Emulators',
    filter: (e) =>
      e.slug === 'ppsspp-psp-emulator' ||
      e.slug === 'dolphin-emulator' ||
      e.slug === 'retroarch' ||
      e.slug === 'openttd' ||
      e.slug === 'mindustry' ||
      e.slug === 'shattered-pixel-dungeon',
  },
  {
    slug: 'lightweight-apps-under-50mb',
    title: 'Lightweight Apps Under 50 MB',
    seoTitle: 'Lightweight Android Apps APK Under 50 MB',
    description:
      'Fast, battery-light browsers, password managers, authenticators, file explorers, and media apps under 50 MB.',
    badge: '< 50 MB',
    filter: (e) =>
      e.kind === 'app' &&
      e.latestVersion.sizeBytes > 0 &&
      e.latestVersion.sizeBytes < 50 * 1024 * 1024,
  },
  {
    slug: 'essential-privacy-tools',
    title: 'Essential Privacy & Security Apps',
    seoTitle: 'Best Android Privacy, VPN & Password Manager APKs',
    description:
      'Mullvad VPN, DuckDuckGo, Fennec, Aegis 2FA, KeePassDX, LocalSend, and Organic Maps — ad-free and privacy-first.',
    badge: 'Privacy',
    filter: (e) =>
      e.kind === 'app' &&
      (e.tags.includes('privacy') || e.tags.includes('security') || e.tags.includes('vpn')),
  },
  {
    slug: 'top-rated-releases',
    title: 'Highest Rated on APK-X',
    seoTitle: 'Top Rated Android Games & Apps APK (4.6+ Stars)',
    description:
      'Community favorites scoring 4.6 stars and higher across both open-source APKs and official store releases.',
    badge: '4.6+ Stars',
    filter: (e) => e.rating.value >= 4.6,
  },
];
