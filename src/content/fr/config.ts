import type { LocaleConfig } from '../index';

const config: LocaleConfig = {
  site: {
    title: 'Axel Roche - CV Professionnel',
    description:
      'Curriculum vitae professionnel et portfolio présentant expérience, compétences et projets.',
    author: 'Axel Roche',
    locale: 'fr',
  },
  navigation: [
    { name: 'Accueil', href: '/fr' },
    { name: 'CV', href: '/fr/cv' },
  ],
  socialLinks: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/axel-roche', icon: 'linkedin' },
    { name: 'GitHub', url: 'https://github.com/pepperooni', icon: 'github' },
    { name: 'Email', url: 'mailto:axel.roche.pro@gmail.com', icon: 'email' },
  ],
  ui: {
    viewFullCv: 'Voir le CV complet',
    getInTouch: 'Me contacter',
    wantToLearnMore: 'En savoir plus ?',
    wantToLearnMoreDescription:
      "Consultez mon curriculum vitae complet avec l'expérience détaillée, la formation, les compétences et tous les projets.",
    professionalSummary: 'Résumé professionnel',
    downloadPdf: 'Télécharger le PDF',
    downloadPdfDescription: 'Télécharger ce CV en PDF pour une consultation hors ligne',
    pageNotFound: 'Page non trouvée',
    pageNotFoundDescription: "La page que vous recherchez n'existe pas ou a été déplacée.",
    goHome: "Retour à l'accueil",
    allRightsReserved: 'Tous droits réservés.',
    cvTitle: 'Curriculum Vitae',
    aboutMe: 'À propos',
    experience: 'Expériences professionnelles',
    education: 'Formation',
    skills: 'Compétences',
    featuredProjects: 'Projets',
    present: "aujourd'hui",
  },
};

export default config;
