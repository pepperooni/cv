import type { SkillCategory } from '../../data/types';

const skills: SkillCategory[] = [
  {
    category: 'Architecture & Design',
    skills: [
      'Domain-Driven Design',
      'Clean Architecture',
      'API-First / GraphQL Federation',
      'Hybrid Cloud Architecture',
      'Microservices',
      'ADR',
      'PoC Engineering',
    ],
  },
  {
    category: 'Cloud & Observability',
    skills: ['AWS', 'OpenTelemetry', 'LGTM Stack', 'Distributed Tracing', 'CI/CD'],
  },
  {
    category: 'Data & Analytics',
    skills: ['Data Mesh', 'Apache Parquet', 'DuckDB', 'PostgreSQL', 'Workflow Orchestration'],
  },
  {
    category: 'Development',
    skills: ['Java / Quarkus', 'Rust', 'C/C++', 'Python', 'Kotlin', 'SQL'],
  },
  {
    category: 'Methods & Delivery',
    skills: ['Agile / Scrum', 'Product-Oriented Development', 'DevOps', 'MVP/POC Management'],
  },
  {
    category: 'Transport & ITS Domain',
    skills: [
      'Ticketing Systems',
      'Calypso / Intercode Technology',
      'Mifare',
      'Embedded Android / Linux',
    ],
  },
];

export default skills;
