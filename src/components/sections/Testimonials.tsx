/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { TESTIMONIALS } from '../../data';
import { Quote, MessageSquare, Briefcase, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="bg-[#0A0A0A] py-24 md:py-32 border-t border-vinho/20 relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-[200px] h-[400px] rounded-full bg-vinho/5 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full w-fit">
            SAUDE DO CLIENTE
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
            Quem sentou na mesa conosco de <br />
            <span className="font-bold text-coral">marketing entende os números</span>
          </h2>
          <p className="font-sans text-sm text-cinza-texto leading-relaxed">
            Nada melhor que o depoimento de quem já investiu seu próprio caixa e obteve governança, clareza operacional e retorno mensurável sobre o investimento.
          </p>
        </div>

        {/* Testimonials Grid representation with beautiful layout styles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gradient-to-tr from-[#1C0609]/40 to-[#0A0A0A] border border-vinho/35 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-coral/25 transition-all relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6 border-b border-vinho/30 pb-4">
                  <div className="flex gap-1 text-coral">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-coral text-coral" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-coral/10 group-hover:text-coral/25 transition-colors shrink-0" />
                </div>

                <p className="text-xs md:text-sm text-cinza-texto/90 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="border-t border-vinho/30 pt-6 mt-8 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-branco text-sm uppercase tracking-wide">
                    {t.author}
                  </h4>
                  <p className="text-[10px] font-mono text-cinza-texto/50 mt-1 uppercase tracking-wider">
                    {t.role} • {t.company}
                  </p>
                </div>

                {t.metricResult && (
                  <div className="bg-coral/15 border border-coral/30 px-3 py-1.5 rounded-xl font-mono text-[10px] text-coral font-bold uppercase tracking-wider">
                    {t.metricResult}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
