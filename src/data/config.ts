export interface SiteConfig {
  title: string;
  description: string;
  author: string;
  siteUrl: string;
  ogImage: string;
  locale: string;
  themeColor: string;
}

export const siteConfig: SiteConfig = {
  title: 'Your Name - Professional CV',
  description:
    'Professional curriculum vitae and portfolio showcasing experience, skills, and projects.',
  author: 'Your Name',
  siteUrl: 'https://your-domain.com',
  ogImage: '/og-image.jpg',
  locale: 'en-US',
  themeColor: '#2563eb',
};

export interface NavigationItem {
  name: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  { name: 'Home', href: '/' },
  { name: 'CV', href: '/cv' },
];

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourprofile',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: 'github',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/yourhandle',
    icon: 'twitter',
  },
  {
    name: 'Email',
    url: 'mailto:your.email@example.com',
    icon: 'email',
  },
];
