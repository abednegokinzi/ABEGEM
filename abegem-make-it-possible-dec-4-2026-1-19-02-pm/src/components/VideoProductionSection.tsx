import { ArrowUpRight, Camera, Clapperboard, Film, MonitorPlay, Scissors, Video } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/siteConfig';

const VIDEO_SERVICES = [
  { icon: Camera, title: 'Prise de vue & tournage', description: 'Captation vidéo, interviews, événements, contenus promotionnels et séquences créatives.', number: '01' },
  { icon: Scissors, title: 'Montage vidéo', description: 'Montage professionnel, rythme, transitions, habillage, sous-titres et finition.', number: '02' },
  { icon: Video, title: 'Clips musicaux & vidéos', description: 'Conception et réalisation de clips musicaux, vidéos de marque et contenus publicitaires.', number: '03' },
  { icon: MonitorPlay, title: 'Visualizers & contenus courts', description: 'Visualizers musicaux, Reels, TikTok, YouTube Shorts et formats verticaux percutants.', number: '04' },
  { icon: Film, title: 'Courts-métrages', description: 'Écriture créative, réalisation et montage de films courts et récits audiovisuels.', number: '05' },
  { icon: Clapperboard, title: 'Production audiovisuelle', description: 'Accompagnement de votre idée, de la préparation du tournage jusqu’au rendu final.', number: '06' },
];

export function VideoProductionSection() {
  const message = 'Bonjour ABEGEM, je souhaite discuter d’un projet de prise de vue, montage ou production vidéo (clip, visualizer, short film ou contenu court).';

  return (
    <section id="production-video" className="relative overflow-hidden bg-[#03060E] py-16 text-white lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">IMAGE • MOUVEMENT • CRÉATIVITÉ</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Production vidéo & création audiovisuelle</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">Donnez vie à vos idées en images. ABEGEM vous accompagne dans la prise de vue, le montage et la réalisation de contenus vidéo qui racontent votre histoire, valorisent votre marque ou font rayonner votre musique. L’accompagnement et les contenus peuvent être proposés en français ou en anglais.</p>
          <p className="mt-3 text-sm font-medium text-[#E5C158]">Production &amp; accompagnement en français et en anglais.</p>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4, delay: index * 0.05 }} className="group rounded-2xl border border-white/10 bg-[#0B1633]/75 p-6 transition-colors duration-200 hover:border-[#D4AF37]/50 hover:bg-[#0B1633]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#E5C158]">{service.number}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#E5C158] transition-transform duration-200 group-hover:scale-105"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-r from-[#D4AF37]/10 via-[#0B1633]/90 to-[#0B1633]/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="font-display text-xl font-semibold text-white sm:text-2xl">Vous avez une idée à mettre en images ?</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Parlons de votre projet et construisons ensemble une réalisation à votre image.</p>
          </div>
          <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#03060E] transition-colors hover:bg-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Discuter de mon projet<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
