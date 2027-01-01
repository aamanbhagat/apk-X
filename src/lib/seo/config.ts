export const SITE_CONFIG = {
  name: 'APK-X',
  tagline: 'Fast, Verified Android Games, MOD APKs & Essential Apps',
  description:
    'Download the latest verified Android games, MOD APKs, apps, and step-by-step XAPK/OBB install guides. Fast mirrors, transparent SHA-256 checksums, zero clutter.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://apk-x-583798397318.asia-south1.run.app'
  ).replace(/\/$/, ''),
  locale: 'en_US',
  email: 'dmca@apk-x.example.com',
  twitterHandle: '@apkx_official',
  foundedYear: 2027,
} as const;
