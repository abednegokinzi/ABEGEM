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
      address: '', // Exemple : 'abegem.officiel@gmail.com'
      label: 'Adresse Gmail professionnelle',
      placeholderNote: 'Emplacement prêt à configurer dans src/config/siteConfig.ts',
    },
    facebook: {
      url: '', // Exemple : 'https://facebook.com/abegem'
      label: 'Facebook',
      placeholderNote: 'Lien Page Facebook à compléter',
    },
    instagram: {
      url: '', // Exemple : 'https://instagram.com/abegem'
      label: 'Instagram',
      placeholderNote: 'Lien Compte Instagram à compléter',
    },
    tiktok: {
      url: '', // Exemple : 'https://tiktok.com/@abegem'
      label: 'TikTok',
      placeholderNote: 'Lien Compte TikTok à compléter',
    },
    other: {
      label: 'Autres réseaux (LinkedIn / YouTube)',
      url: '', // Exemple : 'https://linkedin.com/company/abegem'
      placeholderNote: 'Lien réseau complémentaire à compléter',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberRaw}?text=${encoded}`;
}
