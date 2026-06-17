/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, TrendingUp, DollarSign, Target, Award } from 'lucide-react';
import { Route } from '../../types';

interface HeroProps {
  onNavigate: (route: Route) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#1C0609] via-preto to-preto">
      
      {/* Decorative ambient glowing backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-vinho/20 blur-[100px] -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-10 w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-coral/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column - Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
          
          {/* Label with micro-interactions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/40 border border-vinho text-xs font-mono text-coral uppercase tracking-wider w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-coral animate-ping" />
            Desenvolvedor & Designer Sênior de Estratégias Comerciais
          </motion.div>

          {/* Main Cinematic Headings */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-branco tracking-tight leading-[1.1]"
          >
            Marketing sem promessas mágicas. <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral via-coral to-branco">
              Resultados de verdade.
            </span>
          </motion.h1>

          {/* Value proposition subhead */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-cinza-texto leading-relaxed max-w-xl"
          >
            Traduzo marketing complexo em decisões financeiras claras. Ajudo empresários das regiões RJ, SP, MG, RS e PR a escalarem faturamento usando dados mensuráveis, processos auditados e foco absoluto no retorno do investimento.
          </motion.p>

          {/* Two primary CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2"
          >
            <a
              href="https://calendly.com/robertomoreira/30min"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-sm px-8 py-4 rounded-full hover:bg-coral/90 transition-all shadow-lg hover:shadow-coral/25 active:scale-98 group"
            >
              Agendar Reunião de 30 Minutos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto,%20vim%20pelo%20seu%20site%20e%20quero%20conversar%20sobre%20o%20marketing%20da%20minha%20empresa."
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-sm px-8 py-4 rounded-full hover:bg-vinho/20 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-coral" />
              Falar pelo WhatsApp
            </a>
          </motion.div>

          {/* Trust anchors */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 border-t border-vinho/30 pt-8 mt-4"
          >
            <div>
              <p className="text-2xl md:text-3xl font-display font-extrabold text-branco leading-none">R$ 5M+</p>
              <p className="text-[11px] font-mono uppercase text-cinza-texto/65 tracking-wider mt-1.5">Geridos em Mídia</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-display font-extrabold text-branco leading-none">+324%</p>
              <p className="text-[11px] font-mono uppercase text-cinza-texto/65 tracking-wider mt-1.5">ROI Máximo Obtido</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-display font-extrabold text-branco leading-none">100%</p>
              <p className="text-[11px] font-mono uppercase text-cinza-texto/65 tracking-wider mt-1.5">Transparência nos Dados</p>
            </div>
          </motion.div>

        </div>

        {/* Right column - Stylized Visual Placeholder simulating a highly premium dashboard / editorial artwork */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-bordo via-[#3A0F13] to-[#150406] rounded-3xl p-6 border border-vinho flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            {/* Gloss overlay lines */}
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-branco/5 via-transparent to-transparent rotate-12 pointer-events-none" />

            <div className="flex items-center justify-between border-b border-vinho/40 pb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-coral/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-vinho" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#18181B]" />
              </div>
              <span className="text-xs font-mono text-coral/80 uppercase tracking-widest">
                PERFORMANCE REPORT
              </span>
            </div>

            {/* Stylized Avatar Frame simulating portrait photo */}
            <div className="my-auto py-6 flex flex-col items-center justify-center gap-4 relative">
              <div className="w-36 h-36 rounded-full border-2 border-coral bg-[#150406] p-1.5 relative overflow-hidden group">
                {/* Beautiful custom vector shape representing a professional executive pose */}
                <div className="w-full h-full rounded-full bg-gradient-to-b from-vinho via-bordo to-preto flex items-center justify-center">
                  <span className="font-display font-bold text-[#EFEFEF] text-4xl">RM</span>
                </div>
                {/* Visual Camera/Reticle Frame effect */}
                <div className="absolute inset-0 border-4 border-transparent hover:border-coral/20 transition-all rounded-full" />
              </div>
              <div className="text-center">
                <h3 className="font-display font-bold text-branco text-base tracking-wide uppercase">Roberto Moreira</h3>
                <p className="text-xs text-coral font-mono tracking-widest uppercase mt-1">Estrategista Comercial Chefia</p>
              </div>
            </div>

            {/* Floating Live Stat Card */}
            <div className="bg-preto/70 backdrop-blur-md rounded-2xl p-4 border border-vinho/30 flex items-center gap-4 mt-auto">
              <div className="w-9 h-9 rounded-full bg-coral/10 border border-coral/30 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-coral" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono text-cinza-texto/60 tracking-wider">Custo de Aquisição (CAC)</span>
                <span className="font-display font-extrabold text-branco text-sm uppercase tracking-wide">Reduzido em até 42%</span>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
