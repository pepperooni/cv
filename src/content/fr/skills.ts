import type { SkillCategory } from '../../data/types';

const skills: SkillCategory[] = [
  {
    category: 'Architecture & Conception',
    skills: [
      'Domain-Driven Design',
      'Clean Architecture',
      'API-First / GraphQL Federation',
      'Architecture cloud hybride',
      'Microservices',
      'ADR',
      'PoC Engineering',
    ],
  },
  {
    category: 'Cloud & Observabilité',
    skills: ['AWS', 'OpenTelemetry', 'Stack LGTM', 'Tracing distribué', 'CI/CD'],
  },
  {
    category: 'Données & Analytique',
    skills: ['Data Mesh', 'Apache Parquet', 'DuckDB', 'PostgreSQL', 'Orchestration de workflows'],
  },
  {
    category: 'Développement',
    skills: ['Java / Quarkus', 'Rust', 'C/C++', 'Python', 'Kotlin', 'SQL'],
  },
  {
    category: 'Méthodes & Delivery',
    skills: ['Agile / Scrum', 'Développement orienté produit', 'DevOps', 'Management de MVP/POC'],
  },
  {
    category: 'Domaine Transport & ITS',
    skills: [
      'Systèmes billettiques',
      'Technologie Calypso / Intercode',
      'Mifare',
      'Embarqué Android / Linux',
    ],
  },
];

export default skills;
