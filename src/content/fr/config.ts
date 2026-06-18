import type { LocaleConfig } from '../index';

const config: LocaleConfig = {
  site: {
    title: 'Axel Roche - CV Professionnel',
    description:
      'Curriculum vitae professionnel et portfolio presentant experience, competences et projets.',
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
      "Consultez mon curriculum vitae complet avec l'experience detaillee, la formation, les competences et tous les projets.",
    professionalSummary: 'Resume professionnel',
    downloadPdf: 'Telecharger le PDF',
    downloadPdfDescription: 'Telecharger ce CV en PDF pour une consultation hors-ligne',
    pageNotFound: 'Page non trouvee',
    pageNotFoundDescription: "La page que vous recherchez n'existe pas ou a ete deplacee.",
    goHome: "Retour a l'accueil",
    allRightsReserved: 'Tous droits reserves.',
    cvTitle: 'Curriculum Vitae',
  },
};

export default config;
