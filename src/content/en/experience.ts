import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Solutions Architect',
    company: 'RATP Smart Systems',
    location: 'Paris (Hybrid)',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      'Led the technical architecture of the "Vente-en-mobilité" ITS platform, launched during the Paris 2024 Olympic Games and rolled out across a fleet of 2,000 devices. Hybrid cloud architecture (AWS + on-premise), PoC engineering, and strategic planning in a product-oriented Agile environment.',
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
      'Data architecture: designed a Data Mesh pipeline (Apache Parquet, DuckDB, Python) for transactional analytics and sales reporting — significantly reducing report generation time vs. previous approach.',
      'Ticketing architecture: defined clean architecture and API contracts (AIDL) for Intercode/Calypso integration (Sale, Validation, Control), ensuring strict decoupling between application layers.',
      'Observability: deployed OpenTelemetry (LGTM stack) for real-time monitoring and distributed tracing across the ~2,000-device fleet, reducing MTTR on production incidents.',
      'Product strategy: co-built the platform evolution roadmap with Product Managers and BU Directors (C-suite members) — technical reference in strategic arbitrations and investment decisions.',
      'Architecture governance: authored ADRs and facilitated architecture decisions in product committees; responsible for technical coherence across the full platform.',
      'Generative AI & governance: coaching development teams on GenAI adoption in their engineering workflows (agentic development). Designed an organizational AI governance framework and a multi-agent development framework (context engineering, AI harness) to standardize and secure AI practices across the engineering organization.',
    ],
  },
  {
    title: 'Software Engineer — Embedded Systems Specialist',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand, Île-de-France',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      'Developed embedded software components for ticketing systems deployed in 3 international urban transit networks (Dakar, Guayaquil, Mexico City). Team technical reference for smartcard ticketing, covering sale, validation, and control terminals across Android, Linux, and Windows platforms.',
    technologies: [
      'C/C++',
      'Rust',
      'Kotlin',
      'Java',
      'Android',
      'SQLite',
      'GraphQL Federation',
      'PostgreSQL',
    ],
    highlights: [
      'Smartcard ticketing reference: implemented Calypso and Mifare standards across 3 international projects, ensuring system compliance for sale and validation.',
      'Cross-platform development (Android, Linux, Windows) in C/C++, Rust, and Kotlin for embedded sale, validation, and control terminals.',
      'Backoffice architecture contribution: GraphQL Federation over PostgreSQL, ensuring data consistency between field devices and central systems.',
      'Progressive rise to Solutions Architect: recognized as technical reference by product teams, leading to architecture mission.',
    ],
  },
  {
    title: 'Software Developer — Set-Top Box (Consultant)',
    company: 'SFR — via Altim France',
    location: 'Île-de-France',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description:
      'Developed microservices for SFR Set-Top Boxes (installed base >10M subscribers) in a fast-paced Agile delivery environment.',
    technologies: ['Microservices', 'Java', 'Agile'],
    highlights: [
      'Built distributed microservices for Set-Top Boxes at scale.',
      'Continuous delivery in Agile/Scrum under high-pressure client constraints.',
    ],
  },
  {
    title: 'Application Engineer — SoC Validation (Apprentice)',
    company: 'STMicroelectronics',
    location: 'Grenoble — International assignment: Noida, India',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      '3-year apprenticeship in system development and functional validation of System-on-Chip at one of the world\'s leading semiconductor companies. 3-month international assignment in India to reinforce the validation team.',
    technologies: ['C/C++', 'Embedded Systems', 'SoC Validation', 'Debug Tools'],
    highlights: [
      'Developed system applications and debug tools in C/C++ for SoC functional validation.',
      'International assignment (3 months, Noida, India): direct support of the validation team — first experience working in a multicultural, high-constraint environment.',
    ],
  },
];

export default experience;
