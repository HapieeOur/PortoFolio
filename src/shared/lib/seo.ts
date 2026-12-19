import type { Metadata } from 'next';
import { portfolioData } from '@/data/portfolio';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.vyeedev.my.id';
export const SITE_NAME = 'Vyee';
const SITE_HANDLE = '@Vyee';

interface PageMetadataInput {
  title?: string;
  description: string;
  path: string;
}

/**
 * Per-page metadata with canonical + EN/ID hreflang. Language is selected
 * with ?lang=en / ?lang=id, which LanguageProvider reads on load.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${url}?lang=en`,
        id: `${url}?lang=id`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: 'en_US',
      alternateLocale: ['id_ID'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: portfolioData.identity.fullName,
  alternateName: portfolioData.identity.handle,
  jobTitle: portfolioData.identity.role.en,
  url: SITE_URL,
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'East Java',
    addressCountry: 'ID',
  },
  sameAs: portfolioData.socials
    .filter((social) => social.href.startsWith('http'))
    .map((social) => social.href),
  knowsAbout: portfolioData.marqueeStack,
};

export const siteTitle = `${portfolioData.identity.fullName} (${SITE_HANDLE})`;
