export const SITE_CONFIG = {
  name: 'APK-X',
  tagline: 'Verified Open-Source APKs & Official Android Apps',
  description:
    'Browse real Android games and apps with direct open-source F-Droid APK downloads, previous version histories, official Google Play links, and install guides.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://apk-x-store.cloud.run'
  ).replace(/\/$/, ''),
  locale: 'en_US',
  email: 'dmca@apk-x.example.com',
  twitterHandle: '@apkx_official',
  foundedYear: 2027,
} as const;
