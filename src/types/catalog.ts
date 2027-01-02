export type AppKind = 'game' | 'app' | 'pc';

export type SourceType = 'opensource-apk' | 'official-store' | 'opensource-pc' | 'official-pc';

export interface MirrorLink {
  id: string;
  label: string;
  region: string;
  speed: 'fast' | 'standard';
  url: string;
  note?: string;
  kind?: 'direct-apk' | 'direct-installer' | 'google-drive' | 'official-store' | 'official-download' | 'source';
}

export interface AppVersion {
  version: string;
  versionCode: number;
  sizeLabel: string;
  sizeBytes: number;
  minAndroid: string;
  architecture: 'universal' | 'arm64-v8a' | 'armeabi-v7a' | 'x64' | 'x86' | 'arm64' | 'win-mac-linux';
  format: 'APK' | 'XAPK' | 'APKS' | 'PLAY' | 'EXE' | 'MSI' | 'ZIP' | 'DMG' | 'APPIMAGE' | 'WEB';
  hasObb: boolean;
  releasedAt: string;
  changelog: string;
  sha256?: string;
  driveMirrorUrl?: string;
  mirrorUrls: MirrorLink[];
}

export interface AppScreenshot {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface AppFaq {
  question: string;
  answer: string;
}

export interface AppSeoMeta {
  title: string;
  description: string;
  keywords: string[];
  highlights?: string[];
}

export interface AppEntry {
  id: string;
  slug: string;
  kind: AppKind;
  sourceType: SourceType;
  platforms?: ('Windows' | 'macOS' | 'Linux')[];
  title: string;
  packageName: string;
  tagline: string;
  shortDescription: string;
  descriptionParagraphs: string[];
  categorySlug: string;
  developerSlug: string;
  license: string;
  websiteUrl?: string;
  sourceCodeUrl?: string;
  officialStoreUrl?: string;
  fdroidUrl?: string;
  isMod: boolean;
  modFeatures?: string[];
  modLabel?: string;
  isOffline: boolean;
  isFeatured: boolean;
  iconUrl: string;
  bannerUrl?: string;
  screenshots: AppScreenshot[];
  rating: {
    value: number;
    count: number;
  };
  installsLabel: string;
  ageRating: string;
  priceLabel: string;
  permissions: string[];
  tags: string[];
  seo: AppSeoMeta;
  latestVersion: AppVersion;
  previousVersions: AppVersion[];
  securityScan: {
    status: 'verified';
    sourceLabel: string;
    engineCount: number;
    detections: number;
    scannedAt: string;
  };
  faqs: AppFaq[];
  updatedAt: string;
  createdAt: string;
  downloadsCount: number;
}

export interface Category {
  slug: string;
  name: string;
  kind: AppKind;
  description: string;
  seoTitle: string;
  iconName: string;
  baseCatalogCount: number;
}

export interface CategoryWithCount extends Category {
  count: number;
}

export interface Developer {
  slug: string;
  name: string;
  country: string;
  website: string;
  bio: string;
}

export type PostKind = 'news' | 'guide';

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface EditorialPost {
  id: string;
  slug: string;
  kind: PostKind;
  category: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  coverAlt: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  tags: string[];
  sections: EditorialSection[];
  steps?: { name: string; text: string }[];
}

export interface AppQueryParams {
  kind?: AppKind;
  categorySlug?: string;
  developerSlug?: string;
  isMod?: boolean;
  isOffline?: boolean;
  isFeatured?: boolean;
  hasOwnIcon?: boolean;
  sourceType?: SourceType;
  q?: string;
  sort?: 'updated' | 'rating' | 'popular' | 'new';
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}
