import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Megaphone, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { PORTRAIT_FORMATS, SECTORS, type PortraitFormat, type SectorId } from '../data/abegemData';
import { ResilientImage } from './ResilientImage';

const SECTOR_ICONS: Record<SectorId, typeof Code2> = {
  digital: Code2,
  arts: Palette,
  boostage: Megaphone,
};

export function ServicesSection() {
  const [selectedFormat, setSelectedFormat] = useState<PortraitFormat>(PORTRAIT_FORMATS[2]); // Default A3

  return (
    <section id="services" className="bg-[#060D1E] text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">
            NOS SECTEURS DE SERVICES
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Des pôles spécialisés, pensés pour répondre à chaque besoin concret.
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Chaque pôle ABEGEM dispose de son propre savoir-faire métier et d’un contact WhatsApp
            direct pour démarrer rapidement votre projet ou votre commande. Nos prestations peuvent
            être réalisées en français ou en anglais, selon vos besoins.
          </p>
          <p className="mt-3 text-sm font-medium text-[#E5C158]">
            Français &amp; English — Nous accompagnons nos clients dans les deux langues.
          </p>
        </div>

        {/* 3 Active Sector Blocks */}
        <div className="mt-14 space-y-12">
          {SECTORS.map((sector, idx) => {
            const Icon = SECTOR_ICONS[sector.id];
            const isArts = sector.id === 'arts';
            const reversed = idx % 2 === 1;

            const sectorWhatsAppUrl = isArts
              ? buildWhatsAppUrl(
                  `Bonjour ABEGEM ARTS, je souhaite commander un portrait numérique professionnel réalisé à la main au format ${selectedFormat.code} (${selectedFormat.dimensions}).`
                )
              : buildWhatsAppUrl(sector.whatsappMessage);

            return (
              <motion.article
                key={sector.id}
                id={`secteur-${sector.id}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#0B1633]/75 border border-white/10 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 relative min-h-[260px] ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ResilientImage
                      src={sector.image}
                      alt={sector.imageAlt}
                      fallbackTitle={sector.name}
                      className={`w-full h-full object-cover ${
                        isArts ? 'aspect-[3/4] lg:aspect-auto' : 'aspect-[4/3] lg:aspect-auto'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#03060E]/70 via-transparent to-transparent lg:bg-none"
                    />
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                        <span className="font-mono tabular-nums text-[#E5C158] font-medium">
                          {sector.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5 text-slate-300">
                          <Icon className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                          {sector.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {sector.name}
                      </h3>

                      <p className="mt-4 text-slate-300 text-base leading-relaxed">
                        {sector.summary}
                      </p>

                      {/* Offerings List */}
                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {sector.offerings.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug"
                          >
                            <Check
                              className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive Portrait Format Selector specifically for ABEGEM ARTS */}
                      {isArts && (
                        <div className="mt-7 pt-6 border-t border-white/10">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <p className="text-xs font-semibold tracking-wide text-[#E5C158]">
                              Choisissez votre format de portrait (A5 à A1)
                            </p>
                            <span className="text-xs font-mono tabular-nums text-slate-300">
                              {selectedFormat.dimensions}
                            </span>
                          </div>

                          <div
                            role="group"
                            aria-label="Formats de portraits disponibles"
                            className="flex flex-wrap gap-2"
                          >
                            {PORTRAIT_FORMATS.map((fmt) => {
                              const active = selectedFormat.code === fmt.code;
                              return (
                                <button
                                  key={fmt.code}
                                  type="button"
                                  onClick={() => setSelectedFormat(fmt)}
                                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold font-mono tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                                    active
                                      ? 'bg-[#D4AF37] text-[#03060E]'
                                      : 'bg-[#03060E]/60 text-slate-200 border border-white/15 hover:border-[#D4AF37]/60'
                                  }`}
                                >
                                  {fmt.code}
                                </button>
                              );
                            })}
                          </div>

                          <p className="mt-2.5 text-xs text-slate-400">
                            Format {selectedFormat.code} ({selectedFormat.dimensions}) —{' '}
                            {selectedFormat.usage}.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Sector Action Row */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                      <a
                        href={sectorWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {isArts
                          ? `Commander en format ${selectedFormat.code}`
                          : sector.ctaLabel}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
