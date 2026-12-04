/**
 * Configuration centralisée du site officiel ABEGEM.
 * Modifiez ce fichier pour renseigner votre adresse Gmail professionnelle
 * et vos liens vers les réseaux sociaux sans toucher au reste du code.
 */

export interface SocialChannel {
  id: 'gmail' | 'facebook' | 'instagram' | 'tiktok' | 'linkedin';
  label: string;
  value: string;
  placeholderNote: string;
}

export const SITE_CONFIG = {
  companyName: 'ABEGEM',
  slogan: 'MAKE IT POSSIBLE',
  foundedDate: '9 octobre 2026',
  founders: ['Abed-Négo Kinzi', 'Gemima Tenda'] as const,
  whatsappNumberDisplay: '+243 823 107 935',
  whatsappNumberRaw: '243823107935',

  /**
   * Emplacements modifiables pour vos coordonnées et réseaux sociaux.
   * Laissez une chaîne vide ('') tant que le lien officiel n'est pas encore défini :
   * le site affichera proprement que le canal est prêt à être configuré.
   * Exemple Gmail : 'mailto:votre.adresse@gmail.com' (ou juste l'adresse dans displayValue)
   * Exemple Facebook : 'https://www.facebook.com/votre-page'
   */
  channels: {
    gmail: {
      address: 'abegem.sarl@gmail.com',
      label: 'Adresse Gmail professionnelle',
      placeholderNote: 'Emplacement prêt à configurer dans src/config/siteConfig.ts',
    },
    facebook: {
      url: 'https://www.facebook.com/share/1EnERXGQcC/?mibextid=wwXIfr',
      label: 'Facebook',
      placeholderNote: 'Bientôt disponible',
    },
    instagram: {
      url: '', // Exemple : 'https://instagram.com/abegem'
      label: 'Instagram',
      placeholderNote: 'Bientôt disponible',
    },
    tiktok: {
      url: '', // Exemple : 'https://tiktok.com/@abegem'
      label: 'TikTok',
      placeholderNote: 'Bientôt disponible',
    },
    other: {
      label: 'Autres réseaux (LinkedIn / YouTube)',
      url: '', // Exemple : 'https://linkedin.com/company/abegem'
      placeholderNote: 'Bientôt disponible',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberRaw}?text=${encoded}`;
}
