import { siteConfig } from '../data/config';

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  noindex?: boolean;
  nofollow?: boolean;
}

export function generateSEOTags(props: SEOProps) {
  const {
    title = siteConfig.title,
    description = siteConfig.description,
    canonical,
    ogImage = siteConfig.ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    noindex = false,
    nofollow = false,
  } = props;

  const fullTitle = title === siteConfig.title ? title : `${title} | ${siteConfig.author}`;

  return {
    title: fullTitle,
    description,
    canonical,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage,
    ogType,
    ogLocale: siteConfig.locale,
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
