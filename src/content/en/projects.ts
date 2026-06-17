import type { Project } from '../../data/types';

const projects: Project[] = [
  {
    name: 'Vente-en-mobilite ITS Platform',
    description:
      'Core ITS platform for RATP Smart Systems, deployed for Rugby World Cup and Paris Olympic Games. Hybrid cloud architecture compatible with AWS and on-premise deployments.',
    technologies: [
      'Java Quarkus',
      'GraphQL Federation',
      'PostgreSQL',
      'Rust',
      'Python',
      'AWS',
      'OpenTelemetry',
    ],
    highlights: [
      'Deployed for major international sporting events',
      'Data Mesh architecture with Apache Parquet and DuckDB',
      'LGTM stack for distributed tracing and monitoring',
      'Clean architecture with strict API contracts (AIDL)',
    ],
  },
  {
    name: 'Global Ticketing Systems',
    description:
      'Embedded ticketing solutions deployed in Dakar, Guayaquil, and Mexico. Comprehensive sale, validation, and control systems using smartcard technology.',
    technologies: ['C/C++', 'Rust', 'Kotlin', 'Java', 'Android', 'SQLite', 'GraphQL Federation'],
    highlights: [
      'Calypso and Mifare ticketing standards implementation',
      'Multi-platform support: Android, Linux, Windows',
      'Barcode and smartcard ticketing solutions',
      'International deployment across 3 continents',
    ],
  },
  {
    name: 'SoC Validation Tools',
    description:
      'System applications and debug tools for System-on-chip functional validation at STMicroelectronics.',
    technologies: ['C/C++', 'Embedded Systems', 'Debug Tools', 'SoC Validation'],
    highlights: [
      'Developed during 3-year apprenticeship',
      'International collaboration with Indian validation team',
    ],
  },
];

export default projects;
