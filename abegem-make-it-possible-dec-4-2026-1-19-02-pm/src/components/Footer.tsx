import { SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#services', label: 'Nos services' },
  { href: '#pourquoi-abegem', label: 'Pourquoi choisir ABEGEM ?' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  const socialEntries = [
    { label: 'Facebook', url: SITE_CONFIG.channels.facebook.url },
    { label: 'Instagram', url: SITE_CONFIG.channels.instagram.url },
    { label: 'TikTok', url: SITE_CONFIG.channels.tiktok.url },
    { label: 'Autres réseaux', url: SITE_CONFIG.channels.other.url },
  ];

  return (
    <footer className="bg-[#03060E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold tracking-[0.14em] text-white">
              {SITE_CONFIG.companyName}
            </p>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">
              {SITE_CONFIG.slogan}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md pt-1">
              Créée le {SITE_CONFIG.foundedDate} par Abed-Négo Kinzi et Gemima Tenda, ABEGEM
              contribue à la digitalisation de l’Afrique à travers l’innovation technologique,
              les arts numériques et la communication digitale.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates Column */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Coordonnées
            </h3>
            <p className="text-slate-300 font-mono tabular-nums">
              WhatsApp : {SITE_CONFIG.whatsappNumberDisplay}
            </p>
            <p className="text-xs text-slate-400">
              Gmail :{' '}
              {SITE_CONFIG.channels.gmail.address ? (
                <a
                  href={`mailto:${SITE_CONFIG.channels.gmail.address}`}
                  className="text-[#E5C158] hover:underline"
                >
                  {SITE_CONFIG.channels.gmail.address}
                </a>
              ) : (
                <span>Emplacement à compléter</span>
              )}
            </p>

            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-1.5">Réseaux sociaux :</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                {socialEntries.map((item) =>
                  item.url ? (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5C158] hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span key={item.label} className="text-slate-500">
                      {item.label} (à compléter)
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {SITE_CONFIG.companyName} — {SITE_CONFIG.slogan}. Tous droits réservés.
          </p>
          <p>Abed-Négo Kinzi &amp; Gemima Tenda</p>
        </div>
      </div>
    </footer>
  );
}
