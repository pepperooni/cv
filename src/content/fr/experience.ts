import type { Experience } from '../../data/types';

const experience: Experience[] = [
  {
    title: 'Architecte Solutions',
    company: 'RATP Smart Systems',
    location: 'Paris (Hybride)',
    startDate: new Date('2024-04-01'),
    endDate: null,
    description:
      'Pilotage de l\'architecture technique de la plateforme ITS "Vente-en-mobilité" RATP, déployée sur une flotte de ~2 000 équipements lors de la Coupe du Monde de Rugby 2023 et des Jeux Olympiques de Paris 2024 pour fluidifier la vente de titres de transport en conditions d\'affluence exceptionnelle. Architecture cloud hybride (AWS + on-premise), conception de PoC et planification stratégique en mode Agile orienté produit.',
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
      "Architecture data & reporting : conception d'un pipeline d'export basé sur une approche Data Mesh (Apache Parquet, DuckDB, Python) permettant l'analyse des transactions de vente en mobilité — réduction significative du temps de génération des rapports vs. l'approche précédente.",
      "Architecture billettique : définition de l'architecture clean et des contrats API (AIDL) pour l'intégration du standard Intercode/Calypso (Vente, Validation, Contrôle), garantissant un découplage strict entre couches applicatives et facilitant l'évolution indépendante des composants.",
      "Observabilité : déploiement d'une solution OpenTelemetry (stack LGTM) pour le monitoring temps réel et le tracing distribué de la flotte de ~2 000 équipements terrain, réduisant le MTTR lors des incidents en production.",
      "Stratégie produit & gouvernance : co-construction de la roadmap d'évolution de la plateforme avec les Product Managers et les directeurs de BU (membres du Comex) — rôle de référent technique dans les arbitrages stratégiques et les décisions d'investissement.",
      "Gouvernance architecture : production des ADR et animation des décisions d'architecture en comité produit ; garant de la cohérence technique sur l'ensemble de la plateforme.",
      "IA générative & gouvernance : accompagnement des équipes de développement dans l'adoption de l'IA générative (pair programming, revue de code assistée, génération de tests). Élaboration d'une gouvernance d'usage et conception d'un framework de développement multi-agents (context engineering, AI harness) pour standardiser et sécuriser les pratiques IA au sein de l'organisation.",
    ],
  },
  {
    title: 'Ingénieur logiciel — Spécialiste systèmes embarqués',
    company: 'RATP Smart Systems',
    location: 'Noisy-le-Grand, Île-de-France',
    startDate: new Date('2020-05-01'),
    endDate: new Date('2024-03-31'),
    description:
      "Développement des composants logiciels embarqués pour les systèmes de billettique de 3 réseaux de transport urbain international (Dakar, Guayaquil, Mexico City). Référent technique de l'équipe pour la billettique carte à puce, couvrant les terminaux de vente, validation et contrôle sur plateformes Android, Linux et Windows.",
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
      "Référent billettique carte à puce : implémentation des standards Calypso et Mifare sur 3 projets internationaux, garantissant la conformité des systèmes de vente et validation.",
      "Développement multi-plateforme (Android, Linux, Windows) en C/C++, Rust et Kotlin pour les terminaux embarqués de vente, validation et contrôle/verbalisation.",
      "Contribution à l'architecture backoffice : GraphQL Federation sur PostgreSQL, assurant la cohérence des données entre équipements terrain et systèmes centraux.",
      "Montée en responsabilité progressive vers le rôle d'Architecte Solutions : référence technique auprès des équipes produit et participation aux choix d'architecture.",
    ],
  },
  {
    title: 'Développeur logiciel — Set-Top Box (Consultant)',
    company: 'SFR — via Altim France',
    location: 'Île-de-France',
    startDate: new Date('2018-10-01'),
    endDate: new Date('2020-05-31'),
    description:
      "Développement de microservices pour les Set-Top Boxes SFR (base installée >10M d'abonnés) dans un contexte de delivery Agile soutenu.",
    technologies: ['Microservices', 'Java', 'Agile'],
    highlights: [
      "Développement de microservices pour les Set-Top Boxes dans une architecture distribuée à grande échelle.",
      "Livraison continue en mode Agile/Scrum dans un contexte client exigeant.",
    ],
  },
  {
    title: "Ingénieur Application — Validation SoC (Apprenti)",
    company: 'STMicroelectronics',
    location: 'Grenoble — Mission internationale : Noida, Inde',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2018-08-31'),
    description:
      "Apprentissage de 3 ans en développement système et validation fonctionnelle de System-on-Chip pour l'un des leaders mondiaux des semi-conducteurs. Mission internationale de 3 mois en Inde pour renforcer l'équipe de validation.",
    technologies: ['C/C++', 'Systèmes embarqués', 'Validation SoC', 'Outils de debug'],
    highlights: [
      "Développement d'applications système et d'outils de debug en C/C++ pour la validation fonctionnelle de SoC.",
      "Mission internationale (3 mois, Noida, Inde) : renfort direct de l'équipe de validation — première expérience de travail en contexte multiculturel et sous contrainte.",
    ],
  },
];

export default experience;
