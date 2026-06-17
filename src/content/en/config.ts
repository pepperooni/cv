import type { LocaleConfig } from '../index';

const config: LocaleConfig = {
  site: {
    title: 'Axel Roche - Professional CV',
    description:
      'Professional curriculum vitae and portfolio showcasing experience, skills, and projects.',
    author: 'Axel Roche',
    locale: 'en',
  },
  navigation: [
    { name: 'Home', href: '/en' },
    { name: 'CV', href: '/en/cv' },
  ],
  socialLinks: [
    { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile', icon: 'linkedin' },
    { name: 'GitHub', url: 'https://github.com/yourusername', icon: 'github' },
    { name: 'Twitter', url: 'https://twitter.com/yourhandle', icon: 'twitter' },
    { name: 'Email', url: 'mailto:your.email@example.com', icon: 'email' },
  ],
  ui: {
    viewFullCv: 'View Full CV',
    getInTouch: 'Get in Touch',
    wantToLearnMore: 'Want to Learn More?',
    wantToLearnMoreDescription:
      'View my complete curriculum vitae with detailed experience, education, skills, and all projects.',
    professionalSummary: 'Professional Summary',
    downloadPdf: 'Download PDF',
    downloadPdfDescription: 'Download this CV as a PDF for offline viewing',
    pageNotFound: 'Page Not Found',
    pageNotFoundDescription: "The page you're looking for doesn't exist or has been moved.",
    goHome: 'Go Home',
    allRightsReserved: 'All rights reserved.',
    cvTitle: 'Curriculum Vitae',
  },
};

export default config;
