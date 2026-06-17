/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CASE_HIGHLIGHTS } from '../../data';
import { ArrowRight, BadgeCheck, ExternalLink, LineChart } from 'lucide-react';
import { Route } from '../../types';

interface CaseHighlightsProps {
  onNavigate: (route: Route) => void;
}

export default function CaseHighlights({ onNavigate }: CaseHighlightsProps) {
  
  const handleViewAll = () => {
    onNavigate('cases');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#0A0A0A] py-24 md:py-32 border-t border-vinho/20 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-vinho/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="max-w-xl flex flex-col gap-4">
            <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full w-fit">
              DADOS E METRICAS REAIS
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
              A ciência por trás do nosso <br />
              <span className="font-bold text-coral">foco absoluto em resultado</span>
            </h2>
            <p className="font-sans text-sm text-cinza-texto leading-relaxed">
              Não mostramos capturas de tela aleatórias de visualizações. Analisamos quanto de faturamento e economia de custos operacionais geramos nos cofres de nossos clientes parceiros.
            </p>
          </div>
          
          <button
            onClick={handleViewAll}
            className="group inline-flex items-center gap-2 font-mono text-xs text-branco hover:text-coral transition-colors uppercase tracking-widest border-b border-coral pb-1 shrink-0 cursor-pointer"
          >
            Ver todos os cases completos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_HIGHLIGHTS.map((c, index) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gradient-to-b from-[#150406] to-preto border border-vinho/30 rounded-3xl p-6 md:p-8 hover:border-coral/30 hover:scale-[1.01] transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-mono text-coral/80 bg-coral/5 border border-coral/30 px-3 py-1 rounded-full uppercase tracking-wider">
                    {c.segment}
                  </span>
                  <LineChart className="w-5 h-5 text-cinza-texto/50 group-hover:text-coral transition-colors" />
                </div>

                <div className="mb-6">
                  <h3 className="font-display font-black text-3xl sm:text-4xl text-branco leading-none tracking-tight">
                    {c.metricValue}
                  </h3>
                  <p className="text-xs text-coral font-mono uppercase tracking-widest mt-2">
                    {c.metricLabel}
                  </p>
                </div>

                <div className="border-t border-vinho/30 pt-4 mb-4">
                  <span className="font-display font-bold text-branco text-sm block tracking-wide uppercase">
                    Cliente: {c.client}
                  </span>
                  <h4 className="font-sans font-medium text-xs text-cinza-texto/70 uppercase tracking-widest mt-1">
                    {c.title}
                  </h4>
                </div>

                <p className="text-xs md:text-sm text-cinza-texto/90 leading-relaxed">
                  {c.brief}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-vinho/30 flex items-center justify-between">
                <span className="text-xs font-mono text-cinza-texto/50">Auditado sob governança</span>
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
