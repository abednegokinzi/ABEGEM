import { ArrowUpRight, BookOpenText, FileText, Megaphone, Search, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/siteConfig';

const WRITING_SERVICES = [
  { icon: FileText, title: 'Rédaction web & articles', description: 'Des textes clairs, utiles et structurés pour présenter votre activité, vos services ou vos idées.' },
  { icon: Megaphone, title: 'Copywriting & textes publicitaires', description: 'Des messages accrocheurs conçus pour capter l’attention et encourager le passage à l’action.' },
  { icon: Search, title: 'Rédaction SEO', description: 'Des contenus organisés autour des bons mots-clés pour améliorer la visibilité de vos pages.' },
  { icon: Share2, title: 'Contenus pour réseaux sociaux', description: 'Publications, légendes et textes adaptés à votre marque et à votre communauté.' },
  { icon: BookOpenText, title: 'Storytelling & rédaction professionnelle', description: 'Présentez votre histoire, vos projets et vos activités avec des mots justes et convaincants.' },
];

export function WritingCommunicationSection() {
  const message = 'Bonjour ABEGEM, je souhaite bénéficier de vos services de rédaction et communication. Parlons de mon besoin.';

  return (
    <section id="redaction-communication" className="relative overflow-hidden bg-[#060D1E] py-16 text-white lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">LES MOTS QUI DONNENT DE LA PORTÉE À VOS IDÉES</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Rédaction & communication</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">ABEGEM vous accompagne dans la création de contenus écrits pertinents et professionnels. Pour votre site, vos campagnes ou vos réseaux sociaux, nous donnons à vos idées des mots qui informent, valorisent et convainquent. Tous nos services de rédaction et de communication peuvent être réalisés en français ou en anglais, selon vos besoins et le public que vous souhaitez atteindre.</p>
          <p className="mt-3 text-sm font-medium text-[#E5C158]">Français ou anglais : nous adaptons chaque contenu à votre besoin.</p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WRITING_SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4, delay: index * 0.05 }} className="group rounded-2xl border border-white/10 bg-[#0B1633]/75 p-6 transition-colors duration-200 hover:border-[#D4AF37]/50 hover:bg-[#0B1633]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#E5C158] transition-transform duration-200 group-hover:scale-105"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-r from-[#D4AF37]/10 via-[#0B1633]/90 to-[#0B1633]/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="font-display text-xl font-semibold text-white sm:text-2xl">Besoin de trouver les bons mots ?</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Présentez-nous votre besoin : nous construirons un contenu adapté à votre message et à votre public.</p>
          </div>
          <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#03060E] transition-colors hover:bg-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Parler de mon contenu<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
