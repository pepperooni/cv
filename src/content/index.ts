import type { CVData } from '../data/types';

export type Locale = 'en' | 'fr';
export const locales: Locale[] = ['en', 'fr'];
export const defaultLocale: Locale = 'fr';

export interface NavigationItem {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface LocaleConfig {
  site: {
    title: string;
    description: string;
    author: string;
    locale: string;
  };
  navigation: NavigationItem[];
  socialLinks: SocialLink[];
  ui: {
    viewFullCv: string;
    getInTouch: string;
    wantToLearnMore: string;
    wantToLearnMoreDescription: string;
    professionalSummary: string;
    downloadPdf: string;
    downloadPdfDescription: string;
    pageNotFound: string;
    pageNotFoundDescription: string;
    goHome: string;
    allRightsReserved: string;
    cvTitle: string;
    aboutMe: string;
    experience: string;
    education: string;
    skills: string;
    featuredProjects: string;
    present: string;
  };
}

export async function getContent(locale: Locale): Promise<CVData> {
  const [contact, summary, experience, education, skills, projects] = await Promise.all([
    import(`./${locale}/contact.ts`),
    import(`./${locale}/summary.ts`),
    import(`./${locale}/experience.ts`),
    import(`./${locale}/education.ts`),
    import(`./${locale}/skills.ts`),
    import(`./${locale}/projects.ts`),
  ]);
  // The phone number stays out of the public site: scrapers read the HTML, including
  // the hidden print markup. Build with CV_SHOW_PHONE=true to get it in a private PDF.
  const showPhone = import.meta.env.CV_SHOW_PHONE === 'true';
  return {
    contact: showPhone ? contact.default : { ...contact.default, phone: undefined },
    summary: summary.default,
    experience: experience.default,
    education: education.default,
    skills: skills.default,
    projects: projects.default,
  };
}

export async function getConfig(locale: Locale): Promise<LocaleConfig> {
  const mod = await import(`./${locale}/config.ts`);
  return mod.default;
}

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
