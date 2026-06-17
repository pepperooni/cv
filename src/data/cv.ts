import type { CVData } from './types';

export const cvData: CVData = {
  contact: {
    name: 'Axel Roche',
    title: 'Solution Architect & Technical Lead, Intelligent Transport Systems (ITS)',
    email: 'your.email@example.com', // TODO: Update with your email
    phone: '+33 X XX XX XX XX', // TODO: Update with your phone
    location: 'Paris et périphérie',
    website: 'https://yourwebsite.com', // TODO: Update with your website
    linkedin: 'https://linkedin.com/in/yourprofile', // TODO: Update with your LinkedIn
    github: 'https://github.com/yourusername', // TODO: Update with your GitHub
    twitter: 'https://twitter.com/yourhandle', // TODO: Update with your Twitter
  },

  summary:
    'Product-centric Solution Architect driving the technical design and scalability of ITS platforms. Agile and Craftmanship adept. Grounding innovation on modern tools while applying proven architecture concepts.',

  experience: [
    {
      title: 'Solution Architect',
      company: 'RATP Smart Systems',
      location: 'Paris et périphérie (Hybride)',
      startDate: new Date('2024-04-01'),
      endDate: null,
      description:
        'ITS platform, core of "Vente-en-mobilité" RATP project, deployed as an experiment for Rugby World Cup and Paris Olympic Games to reduce pressure on ticket counters and vending machines. Architecture design, PoC development, and strategic planning, contributing to technical and product strategy alongside business teams using product-oriented, agile approach. The platform was architected for compatibility with both AWS cloud environments and on-premise deployments, ensuring hybrid cloud flexibility.',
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
      location: 'Noisy-le-Grand, Île-de-France, France',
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
      location: 'Région de Paris, France',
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
      location: 'Région de Noida, Inde',
      startDate: new Date('2017-04-01'),
      endDate: new Date('2017-06-30'),
      description:
        'I supported the Indian functional validation team as an additional staff member.',
      technologies: ['SoC Validation', 'Functional Testing'],
      highlights: [
        'International assignment supporting the Indian validation team',
        '3-month mission in Noida, India',
      ],
    },
  ],

  education: [
    {
      degree: 'Engineering Degree (Apprenticeship)',
      institution: 'Engineering School', // TODO: Add your engineering school name
      location: 'France',
      startDate: new Date('2015-09-01'),
      endDate: new Date('2018-08-31'),
      description:
        '3-year apprenticeship program in embedded systems and software engineering at STMicroelectronics.',
    },
  ],

  skills: [
    {
      category: 'Languages',
      skills: ['Rust', 'C/C++', 'Java', 'Kotlin', 'Python', 'SQL'],
    },
    {
      category: 'Backend & APIs',
      skills: ['Java Quarkus', 'GraphQL Federation', 'RESTful APIs', 'Microservices', 'AIDL'],
    },
    {
      category: 'Embedded Systems',
      skills: [
        'Android',
        'Linux',
        'Windows',
        'Kotlin Multiplatform',
        'SQLite',
        'Embedded Software',
      ],
    },
    {
      category: 'Data & Analytics',
      skills: ['PostgreSQL', 'Apache Parquet', 'DuckDB', 'Data Mesh', 'Workflow Orchestration'],
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        'AWS',
        'Hybrid Cloud',
        'OpenTelemetry',
        'LGTM Stack',
        'Distributed Tracing',
        'CI/CD',
      ],
    },
    {
      category: 'Architecture & Practices',
      skills: [
        'Domain-Driven Design',
        'Clean Architecture',
        'API-First Design',
        'Agile/Scrum',
        'Product-Oriented Development',
        'ADR',
      ],
    },
    {
      category: 'Intelligent Transport Systems',
      skills: [
        'Calypso Technology',
        'Intercode Standard',
        'Mifare',
        'Ticketing Systems',
        'Barcode Solutions',
      ],
    },
  ],

  projects: [
    {
      name: 'Vente-en-mobilité ITS Platform',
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
  ],
};
