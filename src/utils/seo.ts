import { siteConfig } from '../data/config';
import type { LocaleConfig } from '../content/index';

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  noindex?: boolean;
  nofollow?: boolean;
  localeConfig?: LocaleConfig;
}

export function generateSEOTags(props: SEOProps) {
  const config = props.localeConfig;
  const defaultTitle = config?.site.title ?? '';
  const defaultDescription = config?.site.description ?? '';
  const defaultAuthor = config?.site.author ?? '';

  const {
    title = defaultTitle,
    description = defaultDescription,
    canonical,
    ogImage = siteConfig.ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    noindex = false,
    nofollow = false,
  } = props;

  const fullTitle = title === defaultTitle ? title : `${title} | ${defaultAuthor}`;

  return {
    title: fullTitle,
    description,
    canonical,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage,
    ogType,
    ogLocale: config?.site.locale ?? 'en',
    twitterCard,
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: ogImage,
    robots: `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`,
  };
}

export function generateStructuredData(
  type: 'Person' | 'Organization',
  data: Record<string, unknown>
) {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return JSON.stringify(baseData);
}

export function generatePersonSchema(person: {
  name: string;
  jobTitle: string;
  email: string;
  url?: string;
  image?: string;
  sameAs?: string[];
}) {
  return generateStructuredData('Person', {
    name: person.name,
    jobTitle: person.jobTitle,
    email: person.email,
    url: person.url || siteConfig.siteUrl,
    image: person.image,
    sameAs: person.sameAs || [],
  });
}
