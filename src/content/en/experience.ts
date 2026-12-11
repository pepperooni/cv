import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Solution Architect',
    company: 'RATP Smart Systems',
    location: 'Paris',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      'Ticketing platform "Vente-en-mobilité" (mobile sales): sale and inspection of transit tickets in the field. Launched for the Rugby World Cup and the 2024 Olympic Games, being rolled out to 2,000 terminals. Deployed on AWS, designed for on-premise; product-driven approach.',
    technologies: [
      'ADR',
      'Clean Architecture',
      'Data contracts',
      'Data Mesh',
      'AWS',
      'OpenTelemetry',
      'GDPR',
      'PCI DSS',
      'IAM',
      'EMV',
      'MCP',
      'Agentic development',
      'Context engineering',
    ],
    highlights: [
      'Architecture and governance: helped design the platform architecture, then steer its evolution with PMs and business unit directors; formalise structuring decisions as ADRs; contribute to master plans',
      'Legacy modernisation: design the replacement of monolithic connectors with versioned, traceable data contracts (full lineage) to reduce coupling between systems; demonstrate the target with a POC and champion it with decision-makers for approval',
      'Ticketing: architecture, design and development of a ticketing component (reading/writing transit tickets), promoted to a product asset; API contracts isolating ticketing rules (Calypso / Intercode) from terminal specifics; modular and testable (Clean Architecture)',
      'Open Payment: design the target architecture for contactless bank card inspection in a multi-provider context: embedded EMV reader, federation of provider back-offices; PCI DSS',
      'Data and reliability: Data Mesh export (Python, Parquet, DuckDB); end-to-end correlated traces, metrics and logs (OpenTelemetry, LGTM)',
      'GDPR: build a data catalogue qualifying data nature and sensitivity; advise the data controller as software vendor and processor',
      'Security: lead the impact analysis and remediation following a cloud security audit (IAM, secrets)',
      'Generative AI: own the Hub IA offering (service catalogue exposed to agents via MCP, context engineering); support the adoption of agentic development; contribute to the governance of AI usage',
    ],
  },
  {
    title: 'Software Engineer, Embedded Systems',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      'Technical lead for embedded devices: ticketing systems for Dakar, Guayaquil and Mexico City.',
    technologies: [
      'C/C++',
      'Rust',
      'Kotlin',
      'Android',
      'Linux',
      'Windows',
      'GraphQL Federation',
      'PostgreSQL',
    ],
    highlights: [
      'Sales, validation and inspection terminals in C/C++, Rust, Kotlin (Android, Linux, Windows)',
      'GraphQL Federation back-office on PostgreSQL, consistency between field data and central systems',
    ],
  },
  {
    title: 'Software Developer, Set-Top Box',
    company: 'SFR (via Altim)',
    location: 'Paris region',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description: 'Next-generation TV set-top box (STB 8) for SFR.',
    technologies: ['C++', 'JavaScript', 'Embedded Linux', 'Scrum'],
    highlights: [
      'Embedded middleware: development of the C++ middleware on embedded Linux; implementation of the JavaScript / C++ wrapping layer exposing the middleware APIs to the UI',
      'Hardware integration: hardware drivers for video decoding, audio and peripherals',
      'Third-party apps: integration of Netflix, YouTube and Amazon Alexa (voice control built into the set-top box)',
      'Quality: on-target debugging, performance and memory analysis, integration tests',
    ],
  },
  {
    title: 'SoC Validation Engineer, Apprentice',
    company: 'STMicroelectronics',
    location: 'Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description: 'System applications and C/C++ debug tools; 3-month assignment in Noida (India).',
    technologies: ['C/C++'],
    highlights: [],
  },
];

export default experience;
