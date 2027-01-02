import type { AppEntry, AppFaq, EditorialPost } from '@/types/catalog';
import { SITE_CONFIG } from './config';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon.svg`,
    description: SITE_CONFIG.description,
    sameAs: [],
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function buildAppJsonLd(app: AppEntry, categoryName: string, developerName: string) {
  const isGame = app.kind === 'game';
  const isPc = app.kind === 'pc';
  const url = `${SITE_CONFIG.url}/${app.kind}/${app.slug}`;
  const osLabel = isPc
    ? app.platforms?.join(', ') || 'Windows, macOS, Linux'
    : `Android ${app.latestVersion.minAndroid}+`;
  const appCat = isGame
    ? 'GameApplication'
    : isPc
      ? app.categorySlug === 'pc-dev'
        ? 'DeveloperApplication'
        : app.categorySlug === 'pc-media'
          ? 'MultimediaApplication'
          : app.categorySlug === 'pc-graphics'
            ? 'DesignApplication'
            : app.categorySlug === 'pc-browsers'
              ? 'BrowserApplication'
              : 'UtilitiesApplication'
      : 'UtilitiesApplication';

  return {
    '@context': 'https://schema.org',
    '@type': isGame ? ['VideoGame', 'MobileApplication'] : 'SoftwareApplication',
    name: app.title,
    url,
    description: app.seo.description || app.shortDescription,
    image: `${SITE_CONFIG.url}${app.iconUrl}`,
    operatingSystem: osLabel,
    applicationCategory: appCat,
    applicationSubCategory: categoryName,
    softwareVersion: app.latestVersion.version,
    fileSize: app.latestVersion.sizeLabel,
    datePublished: app.createdAt,
    dateModified: app.updatedAt,
    license: app.license,
    keywords: app.seo.keywords.join(', '),
    downloadUrl: app.officialStoreUrl || app.latestVersion.mirrorUrls[0]?.url || `${SITE_CONFIG.url}/download/${app.slug}`,
    author: {
      '@type': 'Organization',
      name: developerName,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: app.rating.value.toFixed(1),
      ratingCount: app.rating.count,
      bestRating: '5',
      worstRating: '1',
    },
    ...(app.modFeatures && app.modFeatures.length > 0 ? { featureList: app.modFeatures } : {}),
    ...(app.screenshots.length > 0
      ? { screenshot: app.screenshots.map((shot) => `${SITE_CONFIG.url}${shot.url}`) }
      : {}),
  };
}

export function buildFaqJsonLd(faqs: AppFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListJsonLd(name: string, apps: AppEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: apps.length,
    itemListElement: apps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: app.modLabel ? `${app.title} (${app.modLabel})` : app.title,
      url: `${SITE_CONFIG.url}/${app.kind}/${app.slug}`,
    })),
  };
}

export function buildArticleJsonLd(post: EditorialPost) {
  const path = post.kind === 'guide' ? `/guides/${post.slug}` : `/news/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': post.kind === 'guide' ? 'TechArticle' : 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_CONFIG.url}${post.coverUrl}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/icon.svg`,
      },
    },
    mainEntityOfPage: `${SITE_CONFIG.url}${path}`,
  };
}

export function buildHowToJsonLd(post: EditorialPost) {
  if (!post.steps || post.steps.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: post.title,
    description: post.excerpt,
    image: `${SITE_CONFIG.url}${post.coverUrl}`,
    step: post.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
  };
}
