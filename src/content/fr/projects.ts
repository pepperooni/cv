import type { Project } from '../../data/types';

const projects: Project[] = [
  {
    name: 'Plateforme ITS Vente-en-mobilite',
    description:
      'Plateforme ITS centrale de RATP Smart Systems, deployee pour la Coupe du Monde de Rugby et les Jeux Olympiques de Paris. Architecture cloud hybride compatible avec AWS et les deploiements on-premise.',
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
      'Deployee pour des evenements sportifs internationaux majeurs',
      'Architecture Data Mesh avec Apache Parquet et DuckDB',
      'Stack LGTM pour le tracing distribue et le monitoring',
      'Architecture propre avec des contrats API stricts (AIDL)',
    ],
  },
  {
    name: 'Systemes billettiques internationaux',
    description:
      'Solutions de billettique embarquee deployees a Dakar, Guayaquil et Mexico. Systemes complets de vente, validation et controle utilisant la technologie carte a puce.',
    technologies: ['C/C++', 'Rust', 'Kotlin', 'Java', 'Android', 'SQLite', 'GraphQL Federation'],
    highlights: [
      'Implementation des standards billettiques Calypso et Mifare',
      'Support multi-plateformes : Android, Linux, Windows',
      'Solutions billettiques code-barres et carte a puce',
      'Deploiement international sur 3 continents',
    ],
  },
  {
    name: 'Outils de validation SoC',
    description:
      'Applications systeme et outils de debug pour la validation fonctionnelle de System-on-chip chez STMicroelectronics.',
    technologies: ['C/C++', 'Systemes embarques', 'Outils de debug', 'Validation SoC'],
    highlights: [
      'Developpes durant un apprentissage de 3 ans',
      "Collaboration internationale avec l'equipe de validation indienne",
    ],
  },
];

export default projects;
