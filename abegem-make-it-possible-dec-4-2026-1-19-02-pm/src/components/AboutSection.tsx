import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';

export function AboutSection() {
  return (
    <section id="a-propos" className="bg-white text-[#060D1E] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left Heading, Founding Date & Slogan */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9A741B]">
              À PROPOS D’ABEGEM
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#060D1E] text-balance">
              Contribuer activement à la digitalisation de l’Afrique.
            </h2>

            <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Histoire officielle</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#060D1E]">
                  ABEGEM a été créée le {SITE_CONFIG.foundedDate}.
                </p>
              </div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9A741B]">
                Slogan · {SITE_CONFIG.slogan}
              </p>
            </div>
          </div>

          {/* Right Narrative & Founders */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 text-base leading-relaxed">
            <p>
              <strong className="font-semibold text-[#060D1E]">
                ABEGEM a été créée le {SITE_CONFIG.foundedDate}
              </strong>{' '}
              avec une ambition claire : bâtir une entreprise d’innovation moderne capable de
              répondre aux défis numériques et créatifs de notre époque tout en respectant les plus
              hauts standards de qualité.
            </p>
            <p>
              ABEGEM est née de la volonté de ses fondateurs,{' '}
              <strong className="font-semibold text-[#060D1E]">Abed-Négo Kinzi</strong> et{' '}
              <strong className="font-semibold text-[#060D1E]">Gemima Tenda</strong>, de contribuer
              à la digitalisation de l’Afrique à travers l’innovation technologique, la créativité
              artistique, la communication digitale et le commerce.
            </p>
            <p>
              Portée par sa devise <strong className="font-semibold text-[#060D1E]">MAKE IT POSSIBLE</strong>,
              notre équipe accompagne les particuliers, les marques et les organisations dans la
              concrétisation de leurs projets digitaux, artistiques et promotionnels.
            </p>

            {/* Founders Strip */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">Co-fondateur</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#060D1E]">
                  Abed-Négo Kinzi
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Vision technologique, architecture digitale et structuration des solutions
                  innovantes.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Co-fondatrice</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#060D1E]">
                  Gemima Tenda
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Direction créative, stratégie de développement et rayonnement de la marque.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
