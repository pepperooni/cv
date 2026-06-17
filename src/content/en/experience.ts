import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Solution Architect',
    company: 'RATP Smart Systems',
    location: 'Paris area (Hybrid)',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      'ITS platform, core of "Vente-en-mobilite" RATP project, deployed as an experiment for Rugby World Cup and Paris Olympic Games to reduce pressure on ticket counters and vending machines. Architecture design, PoC development, and strategic planning, contributing to technical and product strategy alongside business teams using product-oriented, agile approach. The platform was architected for compatibility with both AWS cloud environments and on-premise deployments, ensuring hybrid cloud flexibility.',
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
      'Architecture and data strategy: designed data export and reporting solution, based on Data Mesh approach, using Python and workflow orchestration engines. Apache Parquet (columnar storage) and DuckDB (in-process analytic processing) for performance optimization and efficient data handling.',
      'Ticketing Solution Design: Architected the smartcard ticketing solution based on the Intercode Standard and Calypso technology (Sale, Validation, Control). Defined a clean architecture and API contracts (AIDL) to enforce strict product decoupling and isolation of the ticketing application logic.',
      'Telemetry & Observability: Implemented a Telemetry Solution for equipment supervision using the OpenTelemetry standard and the LGTM stack for distributed tracing, monitoring, and centralized logging.',
      'Architecture: Domain-driven design, Clean Architecture, API-First federated design, ADR.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand, Ile-de-France, France',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      'Developed embedded software for ticketing systems in Dakar, Guayaquil, and Mexico projects. Focus areas included sale, validation, and control devices. Implemented solutions utilizing Mifare and Calypso ticketing standards on Android, Linux, and Windows platforms. Embedded device development team specialist for Ticketing Platform Product. Focus: Sale, validation, and control/verbalization devices (Barcode, Calypso smartcard ticketing).',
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
      'Core development languages used were C/C++ and Java for embedded ticketing systems',
      'Embedded stack: Rust, C++, Kotlin, Android, SQLite',
      'Backoffice: GraphQL Federation over PostgreSQL',
      'Implemented Mifare and Calypso ticketing standards across multiple platforms',
    ],
  },
  {
    title: 'STB Software Developer Consultant',
    company: 'SFR (Altim France consultant)',
    location: 'Paris area, France',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description: 'Altim France consultant working on STB (Set-Top Box) software development.',
    technologies: ['Microservices', 'Agile methods'],
    highlights: [
      'Worked as external consultant for SFR',
      'Applied Microservices architecture and Agile methodologies',
    ],
  },
  {
    title: 'Application Engineer (apprentice)',
    company: 'STMicroelectronics',
    location: 'Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      'I developed system applications and debug tools for System-on-chip functional validation',
    technologies: ['C/C++', 'Embedded Systems', 'SoC Validation', 'Debug Tools'],
    highlights: [
      'Developed system applications and debug tools for SoC functional validation',
      '3-year apprenticeship program',
    ],
  },
  {
    title: 'SOC Validation Engineer',
    company: 'STMicroelectronics',
    location: 'Noida area, India',
    startDate: new Date('2017-04-01'),
    endDate: new Date('2017-06-30'),
    description: 'I supported the Indian functional validation team as an additional staff member.',
    technologies: ['SoC Validation', 'Functional Testing'],
    highlights: [
      'International assignment supporting the Indian validation team',
      '3-month mission in Noida, India',
    ],
  },
];

export default experience;
