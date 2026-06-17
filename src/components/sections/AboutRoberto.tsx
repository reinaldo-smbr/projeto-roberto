/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Sparkles, BookOpen, Clock, Heart } from 'lucide-react';
import { Route } from '../../types';

interface AboutRobertoProps {
  onNavigate: (route: Route) => void;
}

export default function AboutRoberto({ onNavigate }: AboutRobertoProps) {
  return (
    <section className="bg-gradient-to-b from-[#0A0A0A] via-[#100305] to-[#0A0A0A] py-24 md:py-32 border-t border-vinho/20 relative overflow-hidden">
      
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-vinho/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Big editorial label & Portrait structure */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[360px] aspect-[3/4] rounded-3xl p-1 bg-gradient-to-b from-coral/40 via-vinho to-[#0A0A0A] relative overflow-hidden group shadow-2xl"
          >
            {/* Visual inner card layout simulating photographic slot */}
            <div className="w-full h-full rounded-[20px] bg-bordo/80 p-6 flex flex-col justify-between items-center relative overflow-hidden">
              <div className="absolute top-4 left-4 text-xs font-mono text-coral/80">STRATEGIST PORTRAIT</div>
              
              {/* Artistic vector avatar representing professional consultant */}
              <div className="w-32 h-32 rounded-full border border-coral/30 bg-[#0A0A0A] flex items-center justify-center mt-12 mb-8 relative">
                <span className="font-display font-black text-branco text-3xl tracking-widest">RM</span>
                {/* Floating focus ring */}
                <div className="absolute -inset-1 border border-dashed border-coral/40 animate-spin-slow rounded-full" />
              </div>

              <div className="w-full border-t border-vinho/40 pt-4 text-center mt-auto">
                <span className="text-xs font-mono text-cinza-texto/70 block uppercase tracking-wider">Roberto Moreira</span>
                <span className="text-[10px] text-coral font-mono uppercase tracking-widest block mt-1">Fundador, Mais Resultado</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Text editorial and value statement */}
        <div className="lg:col-span-7 flex flex-col gap-6 md:gap-7">
          
          <div className="inline-flex items-center gap-2 px-3  py-1.5 rounded-full bg-vinho/40 border border-vinho/60 text-xs font-mono text-coral uppercase tracking-wider w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            Quem Sou Eu
          </div>

          <h2 className="font-display font-medium text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
            Menos jargão acadêmico. <br />
            <span className="font-extrabold text-[#E2E2E2] italic border-b-2 border-coral">
              Mais engenharia de crescimento.
            </span>
          </h2>

          <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
            Eu sou o Roberto Moreira. Ao longo da minha carreira, percebi que empresários de pequeno e médio porte são sistematicamente enganados por promessas infantis de 'enriqueça dormindo' ou 'fature 6 dígitos em 7 dias'. Esse oba-oba afasta quem gerencia uma operação real com custos, funcionários e prazos.
          </p>

          <p className="font-sans text-sm md:text-base text-cinza-texto/85 leading-relaxed">
            Eu atuo analisando o coração das suas métricas na planilha: se o seu Custo de Aquisição (CAC) é saudável comparado ao Lifetime Value (LTV) e se os anúncios online estão gerando lucratividade direta. Minha reputação está ancorada na transparência, na governança e na simplicidade.
          </p>

          {/* Bullet achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-coral mt-0.5 shrink-0" />
              <div>
                <h4 className="font-display font-bold text-branco text-xs uppercase tracking-wide">Atuação Pragmática</h4>
                <p className="text-xs text-cinza-texto/70 mt-0.5">Sem teorias cansativas. Apenas o que funciona hoje.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-coral mt-0.5 shrink-0" />
              <div>
                <h4 className="font-display font-bold text-branco text-xs uppercase tracking-wide">Professor Sênior</h4>
                <p className="text-xs text-cinza-texto/70 mt-0.5">Ensino seus líderes a lerem métricas reais de caixa.</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                onNavigate('quem-eu-sou');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-vinho hover:bg-vinho/80 text-branco font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full border border-coral/30 cursor-pointer hover:border-coral transition-colors"
            >
              Conheça Minha Trajetória Completa
              <ArrowRight className="w-4 h-4 text-coral" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
