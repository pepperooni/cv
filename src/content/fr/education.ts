import type { Education } from '../../data/types';

const education: Education[] = [
  {
    degree: "Diplome d'ingenieur (Apprentissage)",
    institution: "Ecole d'ingenieurs", // TODO: Add your engineering school name
    location: 'France',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      "Programme d'apprentissage de 3 ans en systemes embarques et genie logiciel chez STMicroelectronics.",
  },
];

export default education;
