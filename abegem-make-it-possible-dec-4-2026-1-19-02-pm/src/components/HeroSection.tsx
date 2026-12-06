import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { HERO_IMAGE, SECTORS } from '../data/abegemData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Bonjour ABEGEM, je souhaite échanger avec votre équipe à propos de vos services.'
  );

  return (
    <section
      id="accueil"
      className="relative bg-gradient-to-b from-[#03060E] via-[#060D1E] to-[#0B1633] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#E5C158] mb-4">
              {SITE_CONFIG.companyName} · {SITE_CONFIG.slogan}
            </p>
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2 text-xs sm:text-sm font-semibold text-[#F1D98A]">
              <span aria-hidden="true">🌍</span>
              Services disponibles en français et en anglais · Services available in French and English
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
              L’innovation technologique, l’art et la communication digitale au service de l’Afrique.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Créée le <strong className="font-semibold text-white">9 octobre 2026</strong> par{' '}
              <strong className="font-semibold text-white">Abed-Négo Kinzi</strong> et{' '}
              <strong className="font-semibold text-white">Gemima Tenda</strong>, ABEGEM développe
              des solutions créatives, technologiques et stratégiques pour accélérer la
              digitalisation du continent.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Discuter sur WhatsApp
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-lg border border-white/20 hover:border-[#D4AF37]/70 text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Découvrir nos services
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span>Digitalisation de l’Afrique</span>
              <span aria-hidden="true">·</span>
              <span>3 pôles de services actifs</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-200">
                {SITE_CONFIG.whatsappNumberDisplay}
              </span>
            </div>
          </motion.div>

          {/* Right 16:9 Architectural Hero Media */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-[#060D1E] aspect-[16/9] lg:aspect-auto lg:h-full min-h-[260px]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Studio d’innovation technologique et créative ABEGEM"
                fallbackTitle="ABEGEM — MAKE IT POSSIBLE"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#03060E]/85 via-[#03060E]/20 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#E5C158] font-medium">Vision ABEGEM</p>
                  <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                    Des solutions créatives et technologiques conçues pour un impact durable.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Sector Summary Row Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SECTORS.map((sector) => (
            <a
              key={sector.id}
              href={`#secteur-${sector.id}`}
              className="group block p-5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#D4AF37]/50 transition-colors duration-150"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono tabular-nums text-[#E5C158]">{sector.index}</span>
                <ArrowRight
                  className="w-4 h-4 text-slate-500 group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-3 font-display text-base font-semibold text-white tracking-tight">
                {sector.name}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{sector.subtitle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
