import type { Education } from '../../data/types';

const education: Education[] = [
  {
    degree:
      'Executive Certificate in IT / OT Architecture (RNCP 42164 "Information Systems Architect", block 3), in progress',
    institution: 'CentraleSupélec Exed',
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-12-31'),
    description:
      "Application and integration architecture, data, cybersecurity; final defence: redesign of a sports equipment manufacturer's information system.",
  },
  {
    degree: 'Specialised Master in Smart Mobility (RNCP 37264, CGE accredited)',
    institution: 'Télécom Paris / École des Ponts',
    startDate: new Date('2023-09-01'),
    endDate: new Date('2024-12-31'),
    description:
      'Mobility information systems architecture, data and ML, cybersecurity, MaaS and open ticketing; professional thesis.',
  },
  {
    degree: 'Engineering degree in Embedded Systems & Software Engineering, apprenticeship',
    institution: 'Polytech Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
  },
];

export default education;
