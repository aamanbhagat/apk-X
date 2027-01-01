import type { Metadata } from 'next';
import { SITE_CONFIG } from './config';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
  image,
  keywords,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_CONFIG.url}${image}`
    : `${SITE_CONFIG.url}/opengraph-image`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      title,
      description,
      url: canonicalUrl,
      images: [{ url: ogImage, alt: title }],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.twitterHandle,
      title,
      description,
      images: [ogImage],
    },
  };
}
