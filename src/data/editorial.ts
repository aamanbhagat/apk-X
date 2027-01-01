import type { AppFaq, EditorialPost } from '@/types/catalog';

export const EDITORIAL_POSTS: EditorialPost[] = [
  {
    id: 'p-01',
    slug: 'how-to-install-apk-xapk-obb',
    kind: 'guide',
    category: 'Installation',
    title: 'How to Install APK, XAPK & OBB Files Safely on Android',
    excerpt:
      'A complete step-by-step walkthrough for installing standard APKs, split APKS bundles, and large games with OBB data without losing saves.',
    coverUrl: '/images/banners/hero-apps.jpg',
    coverAlt: 'Android app installation guide cover illustration',
    author: 'APK-X Editorial Team',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-30',
    readTimeMinutes: 4,
    tags: ['apk', 'xapk', 'obb', 'guide', 'android'],
    steps: [
      {
        name: 'Verify file size and SHA-256 checksum',
        text: 'Confirm the downloaded file size matches the catalog spec sheet and optionally verify the SHA-256 checksum using a file manager like Fossify File Manager.',
      },
      {
        name: 'Enable Install Unknown Apps for your browser or file manager',
        text: 'Open Android Settings → Apps → Special app access → Install unknown apps, then toggle Allow for the app opening the APK.',
      },
      {
        name: 'Install standard APK or unpack XAPK/OBB',
        text: 'For .apk files, tap the file and choose Install. For .xapk or .apks bundles, open them with an XAPK-capable installer such as Fossify File Manager so split APKs and Android/obb folders copy automatically.',
      },
      {
        name: 'Launch and verify offline data',
        text: 'Open the installed game or app, grant only the permissions you are comfortable with, and verify your assets load properly.',
      },
    ],
    sections: [
      {
        heading: 'Standard APK vs. XAPK vs. Split APKS',
        paragraphs: [
          'Modern Android apps often split resources by screen density and CPU architecture (arm64-v8a vs armeabi-v7a) to keep downloads lean. While a standalone .apk installs natively with a single tap, .xapk and .apks archives bundle the base APK, language splits, and optional OBB assets together.',
        ],
        bullets: [
          'APK: Single self-contained package — tap directly to install.',
          'XAPK: ZIP archive combining base APK + OBB game cache folder.',
          'APKS: Split App Bundle archive used by modern multi-ABI games.',
        ],
      },
      {
        heading: 'How to Update Without Losing Progress',
        paragraphs: [
          'When updating an app or game you already installed from APK-X, never uninstall the older version first. Download the newer build signed with the same certificate and install it directly over the existing app so local save files stay intact.',
        ],
        tip: 'Always check whether the newer version matches your device architecture (most phones from 2020+ use arm64-v8a).',
      },
    ],
  },
  {
    id: 'p-02',
    slug: 'arm64-v8a-vs-armeabi-v7a-explained',
    kind: 'guide',
    category: 'Useful Tips',
    title: 'arm64-v8a vs armeabi-v7a: Which Android APK Should You Download?',
    excerpt:
      'Learn how to pick the right CPU architecture build for your phone, tablet, or Android emulator to prevent "App not installed" errors.',
    coverUrl: '/images/banners/hero-games.jpg',
    coverAlt: 'Android CPU architecture comparison artwork',
    author: 'Rohan Mehta',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-26',
    readTimeMinutes: 3,
    tags: ['architecture', 'arm64', 'troubleshooting', 'guide'],
    sections: [
      {
        heading: 'Why Architecture Matters',
        paragraphs: [
          'Android devices run compiled native libraries built for a specific processor instruction set. Nearly every smartphone released in the last six years uses a 64-bit ARM processor (arm64-v8a), which is faster and supports larger memory pools required by modern 3D games.',
        ],
        bullets: [
          'arm64-v8a: Recommended for virtually all modern Android phones (Android 9+).',
          'armeabi-v7a: Legacy 32-bit compatibility for older phones or budget tablets.',
          'universal: Bundles both architectures inside one slightly larger APK.',
        ],
      },
    ],
  },
  {
    id: 'p-03',
    slug: 'android-16-security-changes-sideloading',
    kind: 'news',
    category: 'Android',
    title: 'What Android 16 Changes for Power Users & Verified APK Installs',
    excerpt:
      'New predictive back transitions, clearer runtime permission prompts, and improved SHA-256 package transparency make sideloading smoother and safer.',
    coverUrl: '/images/banners/hero-apps.jpg',
    coverAlt: 'Android 16 news editorial banner',
    author: 'APK-X Newsroom',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    readTimeMinutes: 3,
    tags: ['android-16', 'security', 'news'],
    sections: [
      {
        heading: 'Stronger Visibility Before You Tap Install',
        paragraphs: [
          'Android 16 refines the system installer sheet by highlighting requested sensitive permissions upfront and tightening background task limits for newly installed utilities. Power users who verify checksums and stick to reputable archives benefit from cleaner update warnings whenever a package signature mismatches.',
        ],
      },
    ],
  },
  {
    id: 'p-04',
    slug: 'best-offline-android-games-2027',
    kind: 'news',
    category: 'Novelty',
    title: 'Top 8 Offline Android Games to Play Without Wi-Fi in 2027',
    excerpt:
      'From crisp samurai parry duels to cozy farming valleys and 120Hz drift sims, these standout picks run smoothly on flights and daily commutes.',
    coverUrl: '/images/banners/hero-games.jpg',
    coverAlt: 'Best offline Android games editorial illustration',
    author: 'Elena Lindqvist',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    readTimeMinutes: 5,
    tags: ['offline', 'roundup', 'games', '2027'],
    sections: [
      {
        heading: 'Why Offline Games Still Matter',
        paragraphs: [
          'Reliable offline play saves mobile data, eliminates ping spikes on trains, and guarantees a game stays playable years from now. Picks like SuperTuxKart, Shattered Pixel Dungeon, OpenTTD, and Mindustry deliver full campaigns with zero mandatory internet checks.',
        ],
      },
    ],
  },
];

export const GLOBAL_FAQS: AppFaq[] = [
  {
    question: 'Do I need ROOT access to install games or apps from APK-X?',
    answer:
      'No. Every APK, XAPK, and APKS package listed in our catalog is designed for standard, non-rooted Android devices. Simply enable "Install unknown apps" for your browser or file manager when prompted.',
  },
  {
    question: 'How do I verify that a downloaded file has not been tampered with?',
    answer:
      'Every download page displays the exact SHA-256 checksum and file size. Copy the hash and compare it with your file manager (such as Fossify File Manager) or any checksum checker before installing.',
  },
  {
    question: 'How do I update a game or app without losing my saved progress?',
    answer:
      'Download the latest release and install it directly on top of your existing version—do not uninstall first. As long as the package name and signing key match, Android preserves your app data automatically.',
  },
  {
    question: 'How do I install a game that includes OBB data or uses XAPK format?',
    answer:
      'Use an XAPK-capable installer like Fossify File Manager to unpack split APKs and place the OBB directory inside Android/obb automatically. See our complete step-by-step guide under Guides.',
  },
  {
    question: 'Why might cloud sign-in (Google / Facebook) fail on modified apps?',
    answer:
      'Android checks the original developer signing signature for OAuth logins. Modified builds use a custom signature, so third-party social logins are typically unavailable; local offline saves work normally.',
  },
  {
    question: 'How do copyright holders submit a removal request?',
    answer:
      'Rights holders can use our dedicated DMCA Policy page (/dmca) to submit verified ownership details and target URLs for prompt review and takedown.',
  },
];
