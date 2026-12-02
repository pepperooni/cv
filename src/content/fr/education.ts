import type { Education } from '../../data/types';

const education: Education[] = [
  {
    degree:
      'Executive Certificate Architecte IT / OT (RNCP 42164 « Architecte des SI », bloc n° 3), en cours',
    institution: 'CentraleSupélec Exed',
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-12-31'),
    description:
      "Architecture applicative et d'intégration, données, cybersécurité ; soutenance : refonte du SI d'un équipementier sportif.",
  },
  {
    degree: 'Mastère Spécialisé Smart Mobility (RNCP 37264, accrédité CGE)',
    institution: 'Télécom Paris / École des Ponts',
    startDate: new Date('2023-09-01'),
    endDate: new Date('2024-12-31'),
    description:
      'Architecture des SI de mobilité, data et ML, cybersécurité, MaaS et billettique ouverte ; thèse professionnelle.',
  },
  {
    degree: 'Ingénieur systèmes embarqués & informatique logiciel, apprentissage',
    institution: 'Polytech Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
  },
];

export default education;
