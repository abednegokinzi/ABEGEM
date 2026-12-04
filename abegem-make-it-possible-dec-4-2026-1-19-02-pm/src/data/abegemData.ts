export type SectorId = 'digital' | 'arts' | 'boostage';

export interface SectorInfo {
  id: SectorId;
  index: string;
  name: string;
  subtitle: string;
  summary: string;
  offerings: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export interface PortraitFormat {
  code: 'A5' | 'A4' | 'A3' | 'A2' | 'A1';
  dimensions: string;
  usage: string;
}

export const HERO_IMAGE = '/src/assets/images/abegem_hero_innovation_1796385711398.jpg';

export const SECTORS: SectorInfo[] = [
  {
    id: 'digital',
    index: '01',
    name: 'ABEGEM DIGITAL',
    subtitle: 'Ingénierie web, mobile & jeux vidéo',
    summary:
      'Nous concevons des plateformes numériques rapides, sécurisées et orientées résultats pour propulser les entreprises et institutions africaines vers les standards internationaux.',
    offerings: [
      'Création de sites web professionnels et vitrines institutionnelles',
      'Développement d’applications web et mobiles sur mesure',
      'Conception et développement de jeux vidéo interactifs',
      'Solutions numériques et accompagnement stratégique digital',
    ],
    image: '/src/assets/images/abegem_digital_showcase_1796385711798.jpg',
    imageAlt: 'Poste de conception logicielle et développement web ABEGEM Digital',
    whatsappMessage:
      'Bonjour ABEGEM, je souhaite discuter d’un projet avec ABEGEM DIGITAL (site web, application ou jeu vidéo).',
    ctaLabel: 'Lancer un projet Digital',
  },
  {
    id: 'arts',
    index: '02',
    name: 'ABEGEM ARTS',
    subtitle: 'Portraits numériques réalisés à la main',
    summary:
      'Chaque portrait est dessiné à la main par un artiste professionnel avec un souci absolu du détail, de l’expression et des finitions, prêt pour l’impression grand format ou l’encadrement.',
    offerings: [
      'Portraits numériques professionnels sur mesure',
      'Réalisation artisanale à la main par un artiste qualifié',
      'Formats disponibles : A5, A4, A3, A2 et A1',
      'Commandes personnalisées individuelles, familiales ou d’entreprise',
    ],
    image: '/src/assets/images/abegem_arts_portrait_1796385712197.jpg',
    imageAlt: 'Portrait numérique encadré réalisé à la main par ABEGEM Arts',
    whatsappMessage:
      'Bonjour ABEGEM, je souhaite commander un portrait numérique personnalisé auprès d’ABEGEM ARTS.',
    ctaLabel: 'Commander un portrait',
  },
  {
    id: 'boostage',
    index: '03',
    name: 'ABEGEM BOOSTAGE',
    subtitle: 'Acquisition & visibilité multi-plateformes',
    summary:
      'Transformez votre audience en clientèle active grâce à des campagnes publicitaires structurées, ciblées et suivies avec rigueur sur les réseaux sociaux les plus performants.',
    offerings: [
      'Publicité Facebook Ads ciblée et optimisée',
      'Publicité Instagram Ads pour marques et créateurs',
      'Publicité TikTok Ads à fort potentiel viral',
      'Stratégie de visibilité et accompagnement marketing digital',
    ],
    image: '/src/assets/images/abegem_boostage_studio_1796385712083.jpg',
    imageAlt: 'Studio d’analyse marketing et production média ABEGEM Boostage',
    whatsappMessage:
      'Bonjour ABEGEM, je souhaite booster la visibilité de mon activité avec ABEGEM BOOSTAGE (Facebook, Instagram ou TikTok Ads).',
    ctaLabel: 'Booster ma visibilité',
  },
];

export const PORTRAIT_FORMATS: PortraitFormat[] = [
  { code: 'A5', dimensions: '14,8 × 21 cm', usage: 'Format compact bureau ou cadeau discret' },
  { code: 'A4', dimensions: '21 × 29,7 cm', usage: 'Format classique encadré pour intérieur' },
  { code: 'A3', dimensions: '29,7 × 42 cm', usage: 'Format galerie idéal pour portraits doubles' },
  { code: 'A2', dimensions: '42 × 59,4 cm', usage: 'Grand format mural haute présence' },
  { code: 'A1', dimensions: '59,4 × 84,1 cm', usage: 'Format exposition prestige et salon' },
];

export const WHY_ABEGEM_PILLARS = [
  {
    index: '01',
    title: 'Synergie de trois pôles d’expertise complémentaires',
    description:
      'Un seul partenaire capable de concevoir votre plateforme digitale, créer des portraits d’art sur mesure et piloter vos campagnes publicitaires sur les réseaux sociaux.',
  },
  {
    index: '02',
    title: 'Exigence technique et esthétique internationale',
    description:
      'Chaque livrable — site web, application, portrait dessiné à la main ou campagne Ads — répond à des standards stricts de qualité, de clarté et de durabilité.',
  },
  {
    index: '03',
    title: 'Ancrage africain et vision tournée vers l’avenir',
    description:
      'Créée le 9 octobre 2026 par Abed-Négo Kinzi et Gemima Tenda, ABEGEM conçoit des solutions réalistes, rapides sur mobile et adaptées aux dynamiques économiques du continent.',
  },
  {
    index: '04',
    title: 'Accompagnement direct et réactif sur WhatsApp',
    description:
      'Échanges fluides, devis clairs, suivi transparent de l’avancement et conseils personnalisés à chaque étape de votre projet.',
  },
];
