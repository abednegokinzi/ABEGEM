import { ArrowUpRight, Bot, Check, MessageCircle, Workflow, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/siteConfig';

const examples = [
  { icon: MessageCircle, title: 'Réponses aux messages', description: 'Un agent IA peut accueillir vos clients, répondre aux questions fréquentes et transmettre les demandes qui nécessitent une intervention humaine.' },
  { icon: Workflow, title: 'Tâches automatisées', description: 'Faites circuler les informations entre vos outils : formulaires, notifications, tableaux de suivi et applications.' },
  { icon: Bot, title: 'Agents IA sur mesure', description: 'Des assistants conçus selon vos besoins pour organiser, traiter et exécuter certaines tâches de votre activité.' },
];

const services = [
  'Agents IA pour répondre aux messages et questions fréquentes',
  'Automatisation du traitement des demandes et du suivi client',
  'Exécution de tâches répétitives et de processus métier',
  'Connexion de vos applications, formulaires et bases de données',
  'Workflows personnalisés pour gagner du temps et réduire les erreurs',
];

export function AutomationSection() {
  const whatsappUrl = buildWhatsAppUrl('Bonjour ABEGEM, je souhaite automatiser certaines tâches de mon activité et découvrir vos solutions d’automatisation et d’agents IA avec Make.com et n8n.');

  return (
    <section id="automatisation" className="relative overflow-hidden bg-[#03060E] text-white py-16 lg:py-24">
      <div aria-hidden="true" className="absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#101D3B] via-[#0B1633] to-[#080F20] p-6 sm:p-9 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">AUTOMATISATION & INTELLIGENCE ARTIFICIELLE</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">Faites travailler vos outils et vos agents IA à votre place.</h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">ABEGEM conçoit des automatisations et des agents IA adaptés à votre activité. Automatisez les tâches répétitives, améliorez le suivi de vos clients et libérez du temps pour ce qui compte vraiment. Nos solutions peuvent être configurées pour accompagner des échanges en français et en anglais.</p>
            <p className="mt-3 text-sm font-medium text-[#E5C158]">Solutions pensées pour des échanges en français et en anglais.</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {examples.map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-xl border border-white/10 bg-[#03060E]/45 p-5">
                <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#D4AF37]/15 text-[#E5C158]"><Icon className="w-5 h-5" aria-hidden="true" /></div>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </article>;
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h3 className="text-lg font-semibold text-white">Ce que nous pouvons automatiser</h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug"><Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#03060E]/50 p-5">
              <div className="flex items-center gap-2 text-[#E5C158]"><Zap className="w-5 h-5" aria-hidden="true" /><p className="text-sm font-semibold tracking-wide">NOS OUTILS</p></div>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white">Make.com</span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white">n8n</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">Nous utilisons Make.com et n8n pour connecter vos outils et construire des scénarios d’automatisation adaptés à vos objectifs et à votre budget.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="max-w-xl text-sm text-slate-300">Vos tâches répétitives vous prennent trop de temps ? Parlons d’une solution adaptée.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] font-semibold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Automatiser mon activité<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
