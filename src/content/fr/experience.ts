import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Architecte Solutions',
    company: 'RATP Smart Systems',
    location: 'Paris et peripherie (Hybride)',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      'Plateforme ITS, coeur du projet "Vente-en-mobilite" RATP, deployee en experimentation pour la Coupe du Monde de Rugby et les Jeux Olympiques de Paris afin de reduire la pression sur les guichets et automates de vente. Conception d\'architecture, developpement de PoC et planification strategique, contribuant a la strategie technique et produit aux cotes des equipes metier selon une approche agile orientee produit. La plateforme a ete concue pour etre compatible avec les environnements cloud AWS et les deploiements on-premise, assurant une flexibilite cloud hybride.',
    technologies: [
      'PostgreSQL',
      'Java Quarkus',
      'GraphQL Federation',
      'Rust',
      'Python',
      'C++',
      'Kotlin',
      'SQLite',
      'Apache Parquet',
      'DuckDB',
      'OpenTelemetry',
      'AWS',
    ],
    highlights: [
      "Strategie architecture et donnees : conception d'une solution d'export et de reporting de donnees, basee sur l'approche Data Mesh, utilisant Python et des moteurs d'orchestration de workflows. Apache Parquet (stockage colonnaire) et DuckDB (traitement analytique in-process) pour l'optimisation des performances et la gestion efficace des donnees.",
      "Conception de la solution billettique : architecture de la solution de billettique carte a puce basee sur le standard Intercode et la technologie Calypso (Vente, Validation, Controle). Definition d'une architecture propre et de contrats API (AIDL) pour garantir un decouplage strict des produits et l'isolation de la logique applicative billettique.",
      "Telemetrie & Observabilite : mise en oeuvre d'une solution de telemetrie pour la supervision des equipements utilisant le standard OpenTelemetry et la stack LGTM pour le tracing distribue, le monitoring et la centralisation des logs.",
      'Architecture : Domain-driven design, Clean Architecture, conception federee API-First, ADR.',
    ],
  },
  {
    title: 'Developpeur logiciel',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand, Ile-de-France, France',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      "Developpement de logiciels embarques pour les systemes de billettique des projets Dakar, Guayaquil et Mexico. Domaines d'intervention : appareils de vente, validation et controle. Implementation de solutions utilisant les standards billettiques Mifare et Calypso sur les plateformes Android, Linux et Windows. Specialiste de l'equipe de developpement embarque pour le produit Plateforme Billettique. Focus : appareils de vente, validation et controle/verbalisation (code-barres, billettique carte a puce Calypso).",
    technologies: [
      'C/C++',
      'Java',
      'Rust',
      'Kotlin',
      'Android',
      'SQLite',
      'GraphQL Federation',
      'PostgreSQL',
      'Linux',
      'Windows',
    ],
    highlights: [
      'Langages principaux de developpement : C/C++ et Java pour les systemes de billettique embarques',
      'Stack embarque : Rust, C++, Kotlin, Android, SQLite',
      'Backoffice : GraphQL Federation sur PostgreSQL',
      'Implementation des standards billettiques Mifare et Calypso sur de multiples plateformes',
    ],
  },
  {
    title: 'Developpeur logiciel STB (Consultant)',
    company: 'SFR (consultant Altim France)',
    location: 'Region parisienne, France',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description:
      'Consultant Altim France travaillant sur le developpement logiciel de STB (Set-Top Box).',
    technologies: ['Microservices', 'Methodes agiles'],
    highlights: [
      'Consultant externe pour SFR',
      "Application de l'architecture Microservices et des methodologies Agiles",
    ],
  },
  {
    title: "Ingenieur d'application (apprenti)",
    company: 'STMicroelectronics',
    location: 'Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      "Developpement d'applications systeme et d'outils de debug pour la validation fonctionnelle de System-on-chip",
    technologies: ['C/C++', 'Systemes embarques', 'Validation SoC', 'Outils de debug'],
    highlights: [
      "Developpement d'applications systeme et d'outils de debug pour la validation fonctionnelle de SoC",
      "Programme d'apprentissage de 3 ans",
    ],
  },
  {
    title: 'Ingenieur validation SOC',
    company: 'STMicroelectronics',
    location: 'Region de Noida, Inde',
    startDate: new Date('2017-04-01'),
    endDate: new Date('2017-06-30'),
    description:
      "Renfort de l'equipe indienne de validation fonctionnelle en tant que membre supplementaire.",
    technologies: ['Validation SoC', 'Tests fonctionnels'],
    highlights: [
      "Mission internationale en soutien a l'equipe de validation indienne",
      'Mission de 3 mois a Noida, Inde',
    ],
  },
];

export default experience;
