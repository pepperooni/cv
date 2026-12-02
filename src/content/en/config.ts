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
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/axel-roche', icon: 'linkedin' },
    { name: 'GitHub', url: 'https://github.com/pepperooni', icon: 'github' },
    { name: 'Email', url: 'mailto:axel.roche.pro@gmail.com', icon: 'email' },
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
    aboutMe: 'About Me',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    featuredProjects: 'Featured Projects',
    present: 'Present',
  },
};

export default config;
