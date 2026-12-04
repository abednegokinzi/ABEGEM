import { WHY_ABEGEM_PILLARS } from '../data/abegemData';

export function WhyAbegemSection() {
  return (
    <section id="pourquoi-abegem" className="bg-[#060D1E] text-white py-16 lg:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">
              POURQUOI CHOISIR ABEGEM ?
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Une exécution rigoureuse, portée par une vision claire.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              De la conception technique à la mise en marché, nous réduisons le nombre
              d’intermédiaires pour vous garantir cohérence, qualité et rapidité d’exécution.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_ABEGEM_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="p-6 rounded-2xl bg-[#0B1633]/70 border border-white/10"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#E5C158]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
