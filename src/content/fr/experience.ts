import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Architecte Solutions',
    company: 'RATP Smart Systems',
    location: 'Paris',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      "Plateforme billettique « Vente-en-mobilité » : vente et contrôle des titres sur le terrain. Lancée pour la Coupe du monde de rugby et les JO 2024, en cours de généralisation sur 2 000 terminaux. Déployée sur AWS, conçue pour l'on-premise ; démarche produit.",
    technologies: [
      'ADR',
      'Clean Architecture',
      'Contrats de données',
      'Data Mesh',
      'AWS',
      'OpenTelemetry',
      'RGPD',
      'PCI DSS',
      'IAM',
      'EMV',
      'MCP',
      'Développement agentique',
      'Context engineering',
    ],
    highlights: [
      "Architecture et gouvernance : contribue à concevoir l'architecture de la plateforme puis en pilote l'évolution avec PM et directeurs de BU ; formalise les décisions structurantes en ADR ; participe aux schémas directeurs",
      'Modernisation legacy : conçoit le remplacement de connecteurs monolithiques par des contrats de données versionnés et traçables (lineage complet) pour réduire le couplage entre systèmes ; démontre la cible par POC et la porte auprès des décideurs pour validation',
      "Ticketing : architecture, conception et développement d'un composant de ticketing (lecture/écriture de titres de transports), promotion en asset produit ; contrats d'API isolant les règles billettiques (Calypso / Intercode) des terminaux ; modulaire et testable (Clean Architecture)",
      "Open Payment : conçoit l'architecture cible du contrôle par carte bancaire sans contact en contexte multi-fournisseurs : lecteur EMV embarqué, fédération des back-offices ; PCI DSS",
      'Data et fiabilité : export Data Mesh (Python, Parquet, DuckDB) ; traces, métriques et logs corrélés de bout en bout (OpenTelemetry, LGTM)',
      "RGPD : construit un catalogue de données qualifiant leur nature et leur sensibilité ; conseille le responsable de traitement en tant qu'éditeur sous-traitant",
      "Sécurité : conduit l'analyse d'impact et la remédiation d'un audit de sécurité cloud (IAM, secrets)",
      "IA générative : porte l'offre Hub IA (catalogue de services exposé aux agents via MCP, context engineering) ; accompagne l'adoption du développement agentique ; contribue à la gouvernance des usages de l'IA",
    ],
  },
  {
    title: 'Ingénieur logiciel, systèmes embarqués',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      'Référent technique équipements embarqués : systèmes billettiques de Dakar, Guayaquil et Mexico.',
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
      'Terminaux de vente, validation et contrôle en C/C++, Rust, Kotlin (Android, Linux, Windows)',
      'Back-office GraphQL Federation sur PostgreSQL, cohérence données terrain / systèmes centraux',
    ],
  },
  {
    title: 'Développeur logiciel, Set-Top Box',
    company: 'SFR (via Altim)',
    location: 'Région parisienne',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description: 'Décodeur TV nouvelle génération (STB 8) de SFR.',
    technologies: ['C++', 'JavaScript', 'Linux embarqué', 'Scrum'],
    highlights: [
      "Middleware embarqué : développement du middleware C++ sous Linux embarqué ; implémentation de la couche de wrapping JavaScript / C++ exposant à l'UI les API du middleware",
      "Intégration matérielle : drivers hardware pour le décodage vidéo, l'audio et les périphériques",
      'Applications tierces : intégration de Netflix, YouTube et Amazon Alexa (commande vocale intégrée au décodeur)',
      "Qualité : debug sur cible, analyse de performances et de mémoire, tests d'intégration",
    ],
  },
  {
    title: 'Ingénieur validation SoC, apprenti',
    company: 'STMicroelectronics',
    location: 'Grenoble',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      'Applications système et outils de debug C/C++ ; mission de 3 mois à Noida (Inde).',
    technologies: ['C/C++'],
    highlights: [],
  },
];

export default experience;
