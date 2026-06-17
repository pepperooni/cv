import type { SkillCategory } from '../../data/types';

const skills: SkillCategory[] = [
  {
    category: 'Langages',
    skills: ['Rust', 'C/C++', 'Java', 'Kotlin', 'Python', 'SQL'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Java Quarkus', 'GraphQL Federation', 'APIs RESTful', 'Microservices', 'AIDL'],
  },
  {
    category: 'Systemes embarques',
    skills: ['Android', 'Linux', 'Windows', 'Kotlin Multiplatform', 'SQLite', 'Logiciel embarque'],
  },
  {
    category: 'Donnees & Analytique',
    skills: ['PostgreSQL', 'Apache Parquet', 'DuckDB', 'Data Mesh', 'Orchestration de workflows'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Cloud hybride', 'OpenTelemetry', 'Stack LGTM', 'Tracing distribue', 'CI/CD'],
  },
  {
    category: 'Architecture & Pratiques',
    skills: [
      'Domain-Driven Design',
      'Clean Architecture',
      'Conception API-First',
      'Agile/Scrum',
      'Developpement oriente produit',
      'ADR',
    ],
  },
  {
    category: 'Systemes de Transport Intelligents',
    skills: [
      'Technologie Calypso',
      'Standard Intercode',
      'Mifare',
      'Systemes billettiques',
      'Solutions code-barres',
    ],
  },
];

export default skills;
