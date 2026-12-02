import type { SkillCategory } from '../../data/types';

const skills: SkillCategory[] = [
  {
    category: 'Architecture & design',
    skills: [
      'Domain-Driven Design (DDD)',
      'Clean Architecture',
      'API Design & data contracts',
      'Distributed architecture and microservices',
      'Architecture Decision Records (ADR)',
      'GraphQL Federation',
    ],
  },
  {
    category: 'Software engineering',
    skills: [
      'Automated testing',
      'CI/CD & Continuous Delivery',
      'DevOps',
      'Observability',
      'Living documentation',
    ],
  },
  {
    category: 'Platforms & data',
    skills: [
      'AWS & hybrid cloud',
      'OpenTelemetry',
      'PostgreSQL',
      'Data Mesh & Data Lineage',
      'Python, Parquet, DuckDB',
    ],
  },
  {
    category: 'AI & augmented development',
    skills: [
      'Agentic development',
      'Context Engineering',
      'Harness Engineering',
      'RAG',
      'Generative AI governance',
    ],
  },
  {
    category: 'Languages',
    skills: ['French (native)', 'English (fluent)'],
  },
  {
    category: 'Outside work',
    skills: [
      'French Athletics Federation (FFA) coach training',
      'Club running and trail, 3:00 marathon',
    ],
  },
];

export default skills;
