/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, ArrowRight, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import { Route } from '../../types';

interface RoiTeaserProps {
  onNavigate: (route: Route) => void;
}

export default function RoiTeaser({ onNavigate }: RoiTeaserProps) {
  const [investment, setInvestment] = useState<number>(5000);
  const [ticket, setTicket] = useState<number>(300);
  const [conversion, setConversion] = useState<number>(1.2);

  // Math simulation formulas
  const leadsGenerated = Math.floor(investment / 6); // R$6.00 average cost per lead
  const estimatedSales = Math.floor(leadsGenerated * (conversion / 100));
  const estimatedRevenue = estimatedSales * ticket;
  const simulatedRoi = estimatedRevenue > 0 ? ((estimatedRevenue - investment) / investment) * 100 : 0;
  
  // Optimization projection under Roberto's oversight (e.g. 1.5x better lead cost and double conversion)
  const optimizedLeads = Math.floor(investment / 4.5); // reduced cost per lead
  const optimizedConversion = conversion * 1.5;
  const optimizedSales = Math.floor(optimizedLeads * (optimizedConversion / 100));
  const optimizedRevenue = optimizedSales * ticket;
  const optimizedGain = optimizedRevenue - estimatedRevenue;

  const handleFullCalculator = () => {
    onNavigate('calculadora-roi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-b from-[#0A0A0A] via-[#1A0609] to-preto py-24 md:py-32 border-t border-vinho/20 relative overflow-hidden">
      
      {/* Decorative ambient glowing backdrops */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-vinho/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Explain & Context */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-7">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/40 border border-vinho/60 text-xs font-mono text-coral uppercase tracking-wider w-fit">
              <Calculator className="w-3.5 h-3.5" />
              Simulação de Retorno
            </div>

            <h2 className="font-display font-medium text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
              O marketing traduzido em <br />
              <span className="font-bold text-coral border-b-2 border-coral">
                planilha e retorno líquido
              </span>
            </h2>

            <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
              Diga-me quanto você investe hoje e qual o valor médio da sua venda (ticket médio). Nosso simulador matemático básico mostra uma projeção conservadora de como melhorar as taxas do seu funil comercial gera crescimento real.
            </p>

            <p className="font-sans text-xs md:text-sm text-cinza-texto/70 leading-relaxed italic">
              "Menos misticismo, mais aritmética pura. A única métrica de vaidade que respeito é a margem de contribuição aumentando semana após semana."
            </p>

            <div className="pt-2">
              <button
                onClick={handleFullCalculator}
                className="group inline-flex items-center gap-2 bg-coral text-branco font-semibold text-xs uppercase tracking-widest px-6 py-4 rounded-full shadow-lg hover:bg-coral/90 transition-all cursor-pointer"
              >
                Acessar Calculadora de ROI Completa
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Right Column - Beautiful Interactive Mini Calculator Frame */}
          <div className="lg:col-span-7">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#0A0A0A]/90 p-6 md:p-8 rounded-3xl border border-vinho/50 shadow-2xl relative"
            >
              
              <div className="flex items-center justify-between border-b border-vinho/30 pb-4 mb-6">
                <span className="text-xs font-mono text-coral/80 uppercase tracking-widest">
                  Simulador de Cenários (Avançado)
                </span>
                <span className="text-[10px] font-mono text-cinza-texto/50">Custo médio por Lead: R$ 6.00</span>
              </div>

              {/* Slider 1: Investment */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-bold text-branco uppercase tracking-wide">Investimento Estimado Mensal</span>
                  <span className="font-mono text-coral font-bold text-sm">
                    {investment.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="2000" 
                  max="50000" 
                  step="1000"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className="w-full h-1 bg-vinho/50 rounded-lg appearance-none cursor-pointer accent-coral"
                />
              </div>

              {/* Slider 2: Ticket */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-bold text-branco uppercase tracking-wide">Valor Médio da sua Venda (Ticket)</span>
                  <span className="font-mono text-coral font-bold text-sm">
                    {ticket.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="5000" 
                  step="50"
                  value={ticket}
                  onChange={(e) => setTicket(Number(e.target.value))}
                  className="w-full h-1 bg-vinho/50 rounded-lg appearance-none cursor-pointer accent-coral"
                />
              </div>

              {/* Slider 3: Conversion Rate */}
              <div className="flex flex-col gap-2 mb-8">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-bold text-branco uppercase tracking-wide">Sua Taxa de Conversão Atual</span>
                  <span className="font-mono text-coral font-bold text-sm">
                    {conversion}%
                  </span>
                </div>
                <input 
                  type="range" 
                  min="0.2" 
                  max="8" 
                  step="0.1"
                  value={conversion}
                  onChange={(e) => setConversion(Number(e.target.value))}
                  className="w-full h-1 bg-vinho/50 rounded-lg appearance-none cursor-pointer accent-coral"
                />
              </div>

              {/* Display Result Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-vinho/30 relative">
                
                {/* Simulated Revenue (Standard) */}
                <div className="bg-vinho/10 rounded-2xl p-4 border border-vinho/20 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-cinza-texto/50 uppercase">Projeção de Caixa Atual</span>
                  <div>
                    <span className="text-xl font-display font-black text-branco mt-2 block">
                      {estimatedRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                    <span className="text-[10px] font-mono text-coral tracking-wide block mt-1">
                      ROI: {simulatedRoi.toFixed(0)}% • Estimado: {estimatedSales} Vendas
                    </span>
                  </div>
                </div>

                {/* Simulated Revenue (Optimized under Roberto) */}
                <div className="bg-coral/5 rounded-2xl p-4 border-2 border-coral/40 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-1 right-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-coral" />
                    <span className="text-[8px] font-mono text-coral text-right uppercase">Auditado</span>
                  </div>
                  
                  <span className="text-[10px] font-mono text-coral font-semibold uppercase">Com Nossa Otimização</span>
                  <div>
                    <span className="text-xl font-display font-black text-branco mt-2 block">
                      {optimizedRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 tracking-wide block mt-1">
                      Lucro Adicional: +{(optimizedGain).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                </div>

              </div>
              
              <div className="mt-4 text-center">
                <span className="text-[9px] font-mono text-cinza-texto/40">
                  *A simulação é um modelo matemático estimativo fundamentado em parâmetros históricos de tráfego brasileiro.
                </span>
              </div>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
