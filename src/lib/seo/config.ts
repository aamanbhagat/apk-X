export const SITE_CONFIG = {
  name: 'APK-X',
  tagline: 'Verified Android APKs, Official Apps & PC Software',
  description:
    'Browse real Android games, open-source F-Droid APKs, official Google Play apps, and free Windows/macOS/Linux PC software with previous version histories.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://apk-x-store.cloud.run'
  ).replace(/\/$/, ''),
  locale: 'en_US',
  email: '',
  twitterHandle: '@apkx_official',
  foundedYear: 2027,
} as const;
