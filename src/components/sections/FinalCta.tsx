/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';

export default function FinalCta() {
  return (
    <section className="relative bg-gradient-to-b from-preto via-[#2B0A0E] to-[#050203] py-24 md:py-32 border-t border-vinho/30 overflow-hidden">
      
      {/* Dynamic ambient glowing backdrops representing cinema lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] rounded-full bg-coral/10 blur-[130px]" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6 md:gap-8">
        
        {/* Editorial Sub label */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/60 border border-coral/30 text-xs font-mono text-coral uppercase tracking-widest w-fit"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Vagas Limitadas para Consultoria Mensal
        </motion.div>

        {/* Big conversion headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-branco tracking-tight leading-[1.15]"
        >
          Chega de perder caixa. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral via-coral to-branco">
            Bora estruturar sua escala de lucro?
          </span>
        </motion.h2>

        {/* Narrative bulleted context */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed max-w-2xl"
        >
          Não cobramos taxa de adesão exorbitante e não prendemos sua empresa em contratos longos. Agende agora uma conversa de diagnóstico médico de marketing de 30 minutos para avaliar como podemos blindar suas taxas comerciais.
        </motion.p>

        {/* Dual Actions with cinematic animation triggers */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full justify-center max-w-md"
        >
          <a
            href="https://calendly.com/robertomoreira/30min"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-sm px-8 py-4.5 rounded-full hover:bg-coral/90 transition-all shadow-xl hover:shadow-coral/20 active:scale-98 group"
          >
            Reservar pelo Calendly (30min)
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto,%20vim%20pelo%20seu%20site%20e%20quero%20conversar%20sobre%20o%20marketing%20da%20minha%20empresa."
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-sm px-8 py-4.5 rounded-full hover:bg-vinho/30 transition-all"
          >
            <MessageSquare className="w-4 h-4 text-coral" />
            Clique p/ Chamar WhatsApp
          </a>
        </motion.div>

        {/* Trust bullet footer inside CTA box */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8 text-xs font-mono text-cinza-texto/50 tracking-wide border-t border-vinho/30 pt-6 w-full"
        >
          <span>• Sem letrinhas miúdas</span>
          <span>• Auditoria com dados reais do seu negócio</span>
          <span>• Foco total em CAC/LTV corporativos</span>
        </motion.div>

      </div>
    </section>
  );
}
