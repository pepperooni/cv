import type { SkillCategory } from '../../data/types';

const skills: SkillCategory[] = [
  {
    category: 'Architecture & conception',
    skills: [
      'Domain-Driven Design (DDD)',
      'Clean Architecture',
      'API Design & contrats de données',
      'Architecture distribuée et microservices',
      'Architecture Decision Records (ADR)',
      'GraphQL Federation',
    ],
  },
  {
    category: 'Software engineering',
    skills: [
      'Tests automatisés',
      'CI/CD & Continuous Delivery',
      'DevOps',
      'Observabilité',
      'Documentation vivante',
    ],
  },
  {
    category: 'Plateformes & data',
    skills: [
      'AWS & cloud hybride',
      'OpenTelemetry',
      'PostgreSQL',
      'Data Mesh & Data Lineage',
      'Python, Parquet, DuckDB',
    ],
  },
  {
    category: 'IA & développement augmenté',
    skills: [
      'Développement agentique',
      'Context Engineering',
      'Harness Engineering',
      'RAG',
      "Gouvernance de l'IA générative",
    ],
  },
  {
    category: 'Langues',
    skills: ['Français (natif)', 'Anglais (courant)'],
  },
  {
    category: 'Hors travail',
    skills: ['Formation entraîneur fédéral FFA', 'Course et trail en club, marathon en 3h00'],
  },
];

export default skills;
