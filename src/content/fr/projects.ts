import type { Project } from '../../data/types';

const projects: Project[] = [
  {
    name: 'Plateforme ITS Vente-en-mobilité — JO Paris 2024',
    description:
      'Architecture de la plateforme de vente en mobilité RATP Smart Systems, déployée sur ~2 000 équipements terrain lors des Jeux Olympiques de Paris 2024 et de la Coupe du Monde de Rugby. Objectif : absorber les pics d\'affluence et réduire la pression sur les guichets physiques.',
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
      'Architecture cloud hybride (AWS + on-premise) pour maximiser la résilience et la flexibilité de déploiement',
      'Pipeline Data Mesh (Apache Parquet, DuckDB) pour le reporting analytique des transactions',
      'Observabilité end-to-end : stack LGTM + OpenTelemetry sur la flotte complète',
      'Contrats API stricts (AIDL) et Clean Architecture pour l\'évolutivité long terme',
    ],
  },
  {
    name: 'Systèmes billettiques internationaux — Dakar, Guayaquil, Mexico City',
    description:
      'Développement des composants embarqués pour les systèmes de billettique de 3 réseaux de transport urbain sur 3 continents. Couverture complète vente, validation et contrôle en standards Calypso et Mifare.',
    technologies: ['C/C++', 'Rust', 'Kotlin', 'Java', 'Android', 'SQLite', 'GraphQL Federation'],
    highlights: [
      'Implémentation des standards billettiques Calypso et Mifare sur terminaux multi-plateformes (Android, Linux, Windows)',
      'Architecture backoffice GraphQL Federation pour la cohérence des données terrain/central',
      'Déploiement opérationnel sur 3 continents — adaptation aux contraintes locales de chaque réseau',
    ],
  },
  {
    name: 'Application SaaS — Gestion de plans d\'entraînement (Projet personnel)',
    description:
      'Développement d\'une application SaaS multi-tenant de gestion de plans d\'entraînement pour clubs d\'athlétisme, avec partage en temps réel entre Coaches et Athlètes.',
    technologies: ['TypeScript', 'React', 'Architecture multi-tenant', 'PostgreSQL managé'],
    highlights: [
      'Architecture multi-tenant avec gestion fine des permissions Coaches / Athlètes',
      'Interface de planification et de suivi de la charge d\'entraînement',
      'Backend serverless — déploiement cloud natif',
    ],
  },
];

export default projects;
