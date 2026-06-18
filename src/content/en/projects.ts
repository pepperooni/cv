import type { Project } from '../../data/types';

const projects: Project[] = [
  {
    name: 'ITS Platform "Vente-en-mobilité" — Paris 2024 Olympic Games',
    description:
      'Architecture of the RATP Smart Systems mobile ticketing platform, deployed across ~2,000 field devices during the Paris 2024 Olympic Games and the Rugby World Cup. Objective: absorb peak demand and reduce pressure on physical ticket counters.',
    technologies: [
      'Java Quarkus',
      'GraphQL Federation',
      'PostgreSQL',
      'Rust',
      'Python',
      'AWS',
      'OpenTelemetry',
      'Apache Parquet',
      'DuckDB',
    ],
    highlights: [
      'Hybrid cloud architecture (AWS + on-premise) for resilience and deployment flexibility',
      'Data Mesh pipeline (Apache Parquet, DuckDB) for transactional analytics and sales reporting',
      'End-to-end observability: LGTM stack + OpenTelemetry across the full device fleet',
      'Strict API contracts (AIDL) and Clean Architecture for long-term scalability',
    ],
  },
  {
    name: 'International Ticketing Systems — Dakar, Guayaquil, Mexico City',
    description:
      'Embedded software for ticketing systems deployed in 3 urban transit networks across 3 continents. Full coverage of sale, validation, and control in Calypso and Mifare standards.',
    technologies: ['C/C++', 'Rust', 'Kotlin', 'Java', 'Android', 'SQLite', 'GraphQL Federation'],
    highlights: [
      'Calypso and Mifare ticketing standards on multi-platform terminals (Android, Linux, Windows)',
      'GraphQL Federation backoffice for data consistency between field devices and central systems',
      'Live deployment across 3 continents — adapted to local network constraints',
    ],
  },
  {
    name: 'SaaS App — Athletics Training Plan Manager (Personal Project)',
    description:
      'Building a multi-tenant SaaS application for athletics clubs to manage and share training plans between Coaches and Athletes in real time.',
    technologies: ['TypeScript', 'React', 'Multi-tenant architecture', 'Managed PostgreSQL'],
    highlights: [
      'Multi-tenant architecture with fine-grained permissions for Coaches and Athletes',
      'Training load planning and tracking interface',
      'Serverless backend — cloud-native deployment',
    ],
  },
];

export default projects;
